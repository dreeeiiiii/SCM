from django.db.models.signals import post_save
from django.dispatch import receiver
from .models import StockItem, StockTransaction, PurchaseOrder, Warehouse


@receiver(post_save, sender=StockItem)
def create_stock_transaction_on_stock_item_change(sender, instance, created, **kwargs):
    """
    Creates a StockTransaction when a StockItem is created or its quantity changes.
    This is a simplified audit trail. A more robust solution would capture the user
    who initiated the change, which is harder with just a model signal.
    """
    if created:
        StockTransaction.objects.create(
            product=instance.product,
            warehouse=instance.warehouse,
            change_amount=instance.quantity,
            transaction_type='ADJUSTMENT',  # Or 'INBOUND' if you can determine it
            reason=f'Initial stock for {instance.product.name}',
            # user=  # This is tricky, needs to be passed from the view
        )
    else:
        # This part is tricky because the signal doesn't know the previous quantity.
        # A more advanced approach using a custom save method or a pre_save signal is needed
        # to track the difference. For now, this is a placeholder.
        pass


@receiver(post_save, sender=PurchaseOrder)
def create_stock_transaction_on_po_received(sender, instance, created, **kwargs):
    """
    When a PurchaseOrder status is changed to 'RECEIVED', create StockTransaction
    records for each item in the PO and update the corresponding StockItem quantity.
    """
    if not created and instance.status == 'RECEIVED':
        # To prevent this from running multiple times if the order is saved again
        # while in 'RECEIVED' status, we check if transactions already exist.
        if StockTransaction.objects.filter(purchase_order=instance).exists():
            return

        for item in instance.items.all():
            # For simplicity, we assume one warehouse per PO reception.
            # A real-world app would need to specify the receiving warehouse.
            warehouse = Warehouse.objects.first()  # <-- Simplified!
            if not warehouse:
                # Handle case where no warehouse exists
                continue

            # Update or create the StockItem
            stock_item, created = StockItem.objects.get_or_create(
                product=item.product,
                warehouse=warehouse,
                defaults={'quantity': item.quantity}
            )
            if not created:
                stock_item.quantity += item.quantity
                stock_item.save()

            # Create the audit log / stock transaction
            StockTransaction.objects.create(
                product=item.product,
                warehouse=warehouse,
                change_amount=item.quantity,
                transaction_type='INBOUND',
                purchase_order=instance,
                reason=f'From {instance.order_number}',
                # user=  # Needs context from the view
            )