from rest_framework import serializers
from django.contrib.auth.models import User
from django.db.models import Sum, Q
from .models import (
    Category, Product, Warehouse, StockItem, Supplier, 
    StockTransaction, PurchaseOrder, PurchaseOrderItem
)

# --- USER SERIALIZER (FIXED) ---
class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    # This declares the field for calculations
    role = serializers.SerializerMethodField()

    class Meta:
        model = User
        # Added 'id', 'is_staff', and 'role' to resolve the AssertionError
        fields = ('id', 'username', 'email', 'password', 'is_staff', 'role')

    def get_role(self, obj):
        # Logic to display proper label in Frontend
        if obj.is_superuser or obj.is_staff:
            return "Administrator"
        return "Operator"

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        return user

# --- CORE SCM SERIALIZERS ---

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ('id', 'name', 'description')

class SupplierSerializer(serializers.ModelSerializer):
    active_orders = serializers.SerializerMethodField()

    class Meta:
        model = Supplier
        fields = (
            'id', 'name', 'contact_person', 'contact_email', 'phone', 
            'address', 'rating', 'lead_time_days', 'active_orders'
        )
    
    def get_active_orders(self, obj):
        return obj.purchase_orders.filter(
            ~Q(status__in=['RECEIVED', 'CANCELLED'])
        ).count()

class StockItemSerializer(serializers.ModelSerializer):
    warehouse_name = serializers.CharField(source='warehouse.name', read_only=True)
    
    class Meta:
        model = StockItem
        fields = ('id', 'warehouse', 'warehouse_name', 'quantity', 'batch', 'expiry_date', 'last_scan')

class ProductSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    supplier = SupplierSerializer(read_only=True)
    quantity = serializers.SerializerMethodField()
    stock_items = StockItemSerializer(many=True, read_only=True)

    class Meta:
        model = Product
        fields = (
            'id', 'sku', 'name', 'description', 'category', 'supplier', 
            'unit_price', 'reorder_level', 'quantity', 'stock_items'
        )

    def get_quantity(self, obj):
        return obj.stock_items.aggregate(total_quantity=Sum('quantity'))['total_quantity'] or 0

class WarehouseSerializer(serializers.ModelSerializer):
    total_inventory_value = serializers.ReadOnlyField()

    class Meta:
        model = Warehouse
        fields = ('id', 'name', 'location_code', 'total_inventory_value')

# --- ORDER SERIALIZERS ---

class PurchaseOrderItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    product_id = serializers.PrimaryKeyRelatedField(
        queryset=Product.objects.all(), source='product', write_only=True
    )

    class Meta:
        model = PurchaseOrderItem
        fields = ('id', 'product', 'product_id', 'quantity', 'unit_price')

class PurchaseOrderSerializer(serializers.ModelSerializer):
    items = PurchaseOrderItemSerializer(many=True)
    supplier_name = serializers.CharField(source='supplier.name', read_only=True)

    class Meta:
        model = PurchaseOrder
        fields = (
            'id', 'order_number', 'supplier', 'supplier_name', 'status', 
            'created_at', 'expected_delivery_date', 'total_cost', 'items'
        )

    def create(self, validated_data):
        items_data = validated_data.pop('items')
        order = PurchaseOrder.objects.create(**validated_data)
        total_cost = 0
        for item_data in items_data:
            item = PurchaseOrderItem.objects.create(purchase_order=order, **item_data)
            total_cost += item.quantity * item.unit_price
        order.total_cost = total_cost
        order.save()
        return order

    def update(self, instance, validated_data):
        items_data = validated_data.pop('items', None)
        instance = super().update(instance, validated_data)

        if items_data is not None:
            instance.items.all().delete()
            total_cost = 0
            for item_data in items_data:
                item = PurchaseOrderItem.objects.create(purchase_order=instance, **item_data)
                total_cost += item.quantity * item.unit_price
            instance.total_cost = total_cost
            instance.save()
            
        return instance

# --- TRANSACTION SERIALIZER ---

class StockTransactionSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    warehouse = WarehouseSerializer(read_only=True)
    user = UserSerializer(read_only=True)

    class Meta:
        model = StockTransaction
        fields = (
            'transaction_id', 'product', 'warehouse', 'change_amount', 
            'transaction_type', 'timestamp', 'user', 'reason', 
            'is_iot', 'purchase_order'
        )