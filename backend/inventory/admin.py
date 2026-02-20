from django.contrib import admin
from .models import (
    Category, Product, Warehouse, StockItem, Supplier, 
    StockTransaction, PurchaseOrder, PurchaseOrderItem
)

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'description')
    search_fields = ('name',)

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('sku', 'name', 'category', 'unit_price', 'reorder_level', 'supplier')
    search_fields = ('sku', 'name', 'category__name', 'supplier__name')
    list_filter = ('category', 'supplier')

@admin.register(Warehouse)
class WarehouseAdmin(admin.ModelAdmin):
    list_display = ('name', 'location_code', 'total_inventory_value')
    search_fields = ('name', 'location_code')

@admin.register(StockItem)
class StockItemAdmin(admin.ModelAdmin):
    list_display = ('product', 'warehouse', 'quantity', 'batch', 'expiry_date', 'last_scan')
    search_fields = ('product__name', 'warehouse__name', 'batch')
    list_filter = ('warehouse', 'expiry_date')

@admin.register(Supplier)
class SupplierAdmin(admin.ModelAdmin):
    list_display = ('name', 'contact_person', 'contact_email', 'phone', 'rating', 'lead_time_days')
    search_fields = ('name', 'contact_person', 'contact_email')
    list_filter = ('rating',)

@admin.register(StockTransaction)
class StockTransactionAdmin(admin.ModelAdmin):
    list_display = ('transaction_id', 'product', 'warehouse', 'change_amount', 'transaction_type', 'timestamp', 'user', 'reason', 'is_iot')
    search_fields = ('product__name', 'warehouse__name', 'user__username', 'reason')
    list_filter = ('transaction_type', 'timestamp', 'is_iot')

class PurchaseOrderItemInline(admin.TabularInline):
    model = PurchaseOrderItem
    extra = 1
    raw_id_fields = ['product']

@admin.register(PurchaseOrder)
class PurchaseOrderAdmin(admin.ModelAdmin):
    list_display = ('order_number', 'supplier', 'status', 'created_at', 'total_cost', 'expected_delivery_date')
    search_fields = ('order_number', 'supplier__name')
    list_filter = ('status', 'created_at', 'supplier')
    inlines = [PurchaseOrderItemInline]
    date_hierarchy = 'created_at'

@admin.register(PurchaseOrderItem)
class PurchaseOrderItemAdmin(admin.ModelAdmin):
    list_display = ('purchase_order', 'product', 'quantity', 'unit_price')
    search_fields = ('purchase_order__order_number', 'product__name')