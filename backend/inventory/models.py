from django.db import models
from django.db.models import Sum, F
from django.conf import settings
from django.core.validators import MinValueValidator, MaxValueValidator
import uuid

# New Category model
class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True)

    class Meta:
        verbose_name_plural = "Categories"

    def __str__(self):
        return self.name

class Product(models.Model):
    sku = models.CharField(max_length=100, unique=True)
    name = models.CharField(max_length=200)
    # Changed from CharField to ForeignKey
    category = models.ForeignKey(Category, related_name='products', on_delete=models.SET_NULL, null=True, blank=True)
    description = models.TextField(blank=True)
    # Renamed from 'price' to 'unit_price' for clarity
    unit_price = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(0)], default=0)
    reorder_level = models.PositiveIntegerField(default=10)
    # Supplier is now linked here for easier purchasing context
    supplier = models.ForeignKey('Supplier', related_name='products', on_delete=models.SET_NULL, null=True, blank=True)

    def __str__(self):
        return self.name

class Warehouse(models.Model):
    name = models.CharField(max_length=200)
    location_code = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.name

    @property
    def total_inventory_value(self):
        total_value = self.stockitem_set.aggregate(
            total_value=Sum(F('quantity') * F('product__unit_price'))
        )['total_value']
        return total_value or 0

class StockItem(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='stock_items')
    warehouse = models.ForeignKey(Warehouse, on_delete=models.CASCADE, related_name='stock_items')
    quantity = models.PositiveIntegerField(default=0)
    # New fields based on frontend analysis
    batch = models.CharField(max_length=100, blank=True, null=True)
    expiry_date = models.DateField(blank=True, null=True)
    last_scan = models.DateTimeField(blank=True, null=True)

    class Meta:
        unique_together = ('product', 'warehouse', 'batch') # Batch can differentiate stock

    def __str__(self):
        return f'{self.quantity} of {self.product.name} (Batch: {self.batch or "N/A"}) at {self.warehouse.name}'

class Supplier(models.Model):
    name = models.CharField(max_length=200, unique=True)
    # Added fields from frontend analysis
    contact_person = models.CharField(max_length=200, blank=True)
    contact_email = models.EmailField(blank=True)
    phone = models.CharField(max_length=20, blank=True)
    address = models.TextField(blank=True)
    rating = models.FloatField(default=0, validators=[MinValueValidator(0), MaxValueValidator(5)])
    lead_time_days = models.PositiveIntegerField(default=1)

    def __str__(self):
        return self.name

class StockTransaction(models.Model):
    # Updated choices to match frontend
    TRANSACTION_TYPES = [
        ('INBOUND', 'Inbound'),
        ('OUTBOUND', 'Outbound'),
        ('ADJUSTMENT', 'Adjustment'),
        ('AUTOMATED', 'Automated'),
    ]
    # Using UUID for a more robust transaction ID
    transaction_id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    warehouse = models.ForeignKey(Warehouse, on_delete=models.CASCADE)
    change_amount = models.IntegerField(default=0)
    transaction_type = models.CharField(max_length=20, choices=TRANSACTION_TYPES)
    timestamp = models.DateTimeField(auto_now_add=True)
    # Added fields from frontend analysis
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True)
    reason = models.CharField(max_length=255, blank=True)
    is_iot = models.BooleanField(default=False)
    purchase_order = models.ForeignKey('PurchaseOrder', on_delete=models.SET_NULL, null=True, blank=True)

    def __str__(self):
        return f'{self.get_transaction_type_display()} {self.change_amount} of {self.product.name}'

class PurchaseOrder(models.Model):
    # Updated choices to include 'DRAFT'
    STATUS_CHOICES = [
        ('DRAFT', 'Draft'),
        ('PENDING', 'Pending'),
        ('RECEIVED', 'Received'),
        ('CANCELLED', 'Cancelled'),
    ]
    # Using a custom order number for user-facing ID
    order_number = models.CharField(max_length=20, unique=True, default='')
    supplier = models.ForeignKey(Supplier, on_delete=models.CASCADE, related_name='purchase_orders')
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='DRAFT')
    created_at = models.DateTimeField(auto_now_add=True)
    expected_delivery_date = models.DateField(null=True, blank=True)
    total_cost = models.DecimalField(max_digits=10, decimal_places=2, default=0, validators=[MinValueValidator(0)])
    
    def __str__(self):
        return self.order_number

    def save(self, *args, **kwargs):
        if not self.order_number:
            # Generate a unique order number, e.g., PO-2026-0001
            last_order = PurchaseOrder.objects.order_by('id').last()
            new_id = (last_order.id + 1) if last_order else 1
            self.order_number = f'PO-{self.created_at.year}-{new_id:04d}'
        super().save(*args, **kwargs)

class PurchaseOrderItem(models.Model):
    purchase_order = models.ForeignKey(PurchaseOrder, related_name='items', on_delete=models.CASCADE)
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField(validators=[MinValueValidator(1)], default=1)
    unit_price = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(0)], default=0)

    def __str__(self):
        return f'{self.quantity} of {self.product.name} in {self.purchase_order.order_number}'