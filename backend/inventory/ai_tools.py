# inventory/ai_tools.py
from .models import StockItem, PurchaseOrder
from django.db.models import F

def get_low_stock_report() -> str:
    """
    Returns a string report of all products currently below their reorder level.
    Use this when the user asks about stock status or items running out.
    """
    # .all() ensures the query executes immediately to avoid lazy-loading hangs
    low_stock = StockItem.objects.select_related('product').filter(
        quantity__lt=F('product__reorder_level')
    ).all()
    
    if not low_stock.exists():
        return "All stock levels are currently healthy."
        
    report_lines = [
        f"- {item.product.name}: {item.quantity} available (Reorder level: {item.product.reorder_level})"
        for item in low_stock
    ]
    return "Low Stock Report:\n" + "\n".join(report_lines)

def get_order_status(order_number: str) -> str:
    """
    Retrieves the current status and expected delivery for a specific Purchase Order.
    
    Args:
        order_number: The PO number, e.g., 'PO-2026-0001'
    """
    try:
        po = PurchaseOrder.objects.get(order_number=order_number)
        return (f"Order {order_number} status: {po.get_status_display()}. "
                f"Expected delivery: {po.expected_delivery_date or 'Not set'}.")
    except PurchaseOrder.DoesNotExist:
        return f"Error: Purchase Order '{order_number}' was not found in the system."

# This list is passed to the genai.Client in views.py
tools = [get_low_stock_report, get_order_status]