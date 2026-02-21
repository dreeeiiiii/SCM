# 1. Standard library imports MUST be at the very top
import os
import socket
import ssl

# 2. Third-party environment setups
from dotenv import load_dotenv  
load_dotenv()
import certifi

# --- START NUCLEAR NETWORK PATCH ---
# A. Kill all hidden Windows proxies (VPNs, custom DNS, Antivirus) that break httpx
os.environ['http_proxy'] = ''
os.environ['https_proxy'] = ''
os.environ['HTTP_PROXY'] = ''
os.environ['HTTPS_PROXY'] = ''
os.environ['all_proxy'] = ''
os.environ['ALL_PROXY'] = ''

# B. Force Python to use the certifi bundle for all SSL connections
os.environ['SSL_CERT_FILE'] = certifi.where()
os.environ['SSL_CERT_DIR'] = certifi.where()

# C. Force IPv4 instead of IPv6 to prevent socket timeouts
old_getaddrinfo = socket.getaddrinfo
def new_getaddrinfo(*args, **kwargs):
    responses = old_getaddrinfo(*args, **kwargs)
    return [response for response in responses if response[0] == socket.AF_INET]
socket.getaddrinfo = new_getaddrinfo
# --- END NUCLEAR NETWORK PATCH ---

# 3. Project-specific imports
from datetime import timedelta
from google import genai
import resend

from django.contrib.auth.models import User
from django.db.models import Sum, F
from django.utils import timezone
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import viewsets, generics, status, filters
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from .ai_tools import tools
from .models import (
    Category, Product, Warehouse, StockItem, Supplier,
    StockTransaction, PurchaseOrder
)
from .permissions import IsManager
from .serializers import (
    CategorySerializer, ProductSerializer, WarehouseSerializer, StockItemSerializer,
    SupplierSerializer, StockTransactionSerializer,
    PurchaseOrderSerializer,
    UserSerializer
)


# --- EXTERNAL API CONFIGURATION ---

# Verify Resend Key
RESEND_KEY = os.environ.get("RESEND_API_KEY")
if not RESEND_KEY:
    print("❌ ERROR: RESEND_API_KEY is not set!")
else:
    resend.api_key = RESEND_KEY

# 2026 SDK Pattern: Create a single Client object
GEMINI_KEY = os.environ.get("GEMINI_API_KEY")
ai_client = None

if not GEMINI_KEY:
    print("❌ ERROR: GEMINI_API_KEY is not set in .env!")
else:
    # Initialize the client (The Nuclear Patch above handles the SSL now)
    ai_client = genai.Client(api_key=GEMINI_KEY)


# --- AI HELP CENTER (CLEANED FOR 2026 SDK) ---

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def ai_assistant_view(request):
    """
    Unified AI Assistant for SCMS. 
    Automatic function calling is enabled by default in the Client.
    """
    user_message = request.data.get('message')
    if not user_message:
        return Response({"error": "Message is required"}, status=400)

    if not ai_client:
        return Response({"error": "AI Client not initialized. Check .env"}, status=500)

    # Use the 2026 stable model string
    model_id = 'gemini-1.5-flash-latest'

    try:
        print(f"🔗 SCMS Engine connecting to {model_id}...")

        # 2026 SDK Pattern: Simple, direct call
        response = ai_client.models.generate_content(
            model=model_id,
            contents=user_message,
            config={
                'tools': tools,  # Functions from ai_tools.py
                'system_instruction': (
                    "You are the SCM Engine Assistant. You have access to real-time inventory "
                    "and order data via tools. Always use your tools to verify stock levels "
                    "or order statuses before answering. Be concise and professional."
                ),
                'http_options': {'timeout': 30} 
            }
        )

        return Response({"reply": response.text}, status=200)

    except Exception as e:
        print(f"⚠️ AI Engine error: {str(e)}")
        return Response({
            "error": "AI Engine failure.",
            "details": str(e)
        }, status=500)
      
# --- AUTHENTICATION & PROFILE ---

@api_view(['POST'])
@permission_classes([AllowAny])
def verify_email(request):
    """
    Activates user and handles repeat clicks gracefully.
    """
    username = request.data.get('username')
    try:
        user = User.objects.get(username=username)
        if user.is_active:
            return Response({"message": "Account is already active."}, status=status.HTTP_200_OK)

        user.is_active = True
        user.save()
        return Response({"message": "Engine access granted! Account activated."}, status=status.HTTP_200_OK)
    except User.DoesNotExist:
        return Response({"error": "User record not found."}, status=status.HTTP_404_NOT_FOUND)


class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = [AllowAny]
    serializer_class = UserSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = serializer.save()

        # --- PERMANENT FIX FOR DEV/RENDER (NO DOMAIN NEEDED) ---
        user.is_active = True
        user.save()

        try:
            resend.Emails.send({
                "from": "SCM Engine <onboarding@resend.dev>",
                "to": [user.email],
                "subject": "Welcome to SCM Engine",
                "html": f"""
                    <h1>Welcome {user.username}!</h1>
                    <p>Your account is now active and ready to use.</p>
                    <p>Login here: <a href="http://localhost:5173/login">SCM Dashboard</a></p>
                """
            })
        except Exception as e:
            print(f"🔥 RESEND API ERROR: {str(e)}")

        return Response({
            "message": "Account created successfully! You can log in now."
        }, status=status.HTTP_201_CREATED)


# --- CORE SCM VIEWSETS ---

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [filters.SearchFilter]
    search_fields = ['name']


class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.prefetch_related('stock_items', 'category', 'supplier').all()
    serializer_class = ProductSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['category__name']
    search_fields = ['name', 'sku']
    ordering_fields = ['name', 'unit_price', 'quantity']


class WarehouseViewSet(viewsets.ModelViewSet):
    queryset = Warehouse.objects.all()
    serializer_class = WarehouseSerializer
    permission_classes = [IsAuthenticated]
    search_fields = ['name', 'location_code']


class StockItemViewSet(viewsets.ModelViewSet):
    queryset = StockItem.objects.all()
    serializer_class = StockItemSerializer
    permission_classes = [IsAuthenticated]
    filterset_fields = ['warehouse', 'product']


class SupplierViewSet(viewsets.ModelViewSet):
    queryset = Supplier.objects.all()
    serializer_class = SupplierSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'contact_person', 'contact_email']
    ordering_fields = ['name', 'rating']


class StockTransactionViewSet(viewsets.ModelViewSet):
    queryset = StockTransaction.objects.select_related('product', 'warehouse', 'user', 'purchase_order').all()
    serializer_class = StockTransactionSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = {
        'transaction_type': ['exact'],
        'timestamp': ['gte', 'lte', 'date'],
        'is_iot': ['exact'],
    }
    search_fields = ['product__name', 'user__username', 'reason', 'transaction_id']
    ordering_fields = ['timestamp', 'product__name']
    ordering = ['-timestamp']


class PurchaseOrderViewSet(viewsets.ModelViewSet):
    queryset = PurchaseOrder.objects.prefetch_related('items__product').select_related('supplier').all()
    serializer_class = PurchaseOrderSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['status', 'supplier']
    search_fields = ['order_number', 'supplier__name']
    ordering_fields = ['created_at', 'total_cost']
    ordering = ['-created_at']


# --- DASHBOARD ANALYTICS ---

class DashboardSummaryView(APIView):
    permission_classes = [IsAuthenticated]

    def get_inventory_value_trend(self):
        now = timezone.now()
        yesterday = now - timedelta(days=1)
        day_before = yesterday - timedelta(days=1)

        current_value = StockItem.objects.filter(last_scan__gte=yesterday).aggregate(
            total=Sum(F('quantity') * F('product__unit_price'))
        )['total'] or 0

        previous_value = StockItem.objects.filter(last_scan__gte=day_before, last_scan__lt=yesterday).aggregate(
            total=Sum(F('quantity') * F('product__unit_price'))
        )['total'] or 0

        if previous_value == 0:
            return 0 if current_value == 0 else 100

        return ((current_value - previous_value) / previous_value) * 100

    def get(self, request, format=None):
        now = timezone.now()
        thirty_days_ago = now - timedelta(days=30)

        completed_orders = PurchaseOrder.objects.filter(status='RECEIVED', created_at__gte=thirty_days_ago).count()
        total_orders = PurchaseOrder.objects.filter(created_at__gte=thirty_days_ago).exclude(status__in=['CANCELLED', 'DRAFT']).count()
        efficiency_velocity = (completed_orders / total_orders * 100) if total_orders > 0 else 0

        five_minutes_ago = now - timedelta(minutes=5)
        latest_scan_obj = StockItem.objects.filter(last_scan__isnull=False).order_by('-last_scan').first()
        latest_scan = latest_scan_obj.last_scan if latest_scan_obj else None
        system_status = "Active" if latest_scan and latest_scan > five_minutes_ago else "Sync Pending"

        inventory_value = StockItem.objects.aggregate(total=Sum(F('quantity') * F('product__unit_price')))['total'] or 0
        low_stock_items_query = Product.objects.annotate(total_quantity=Sum('stock_items__quantity')).filter(total_quantity__lt=F('reorder_level'))
        pending_approvals_query = PurchaseOrder.objects.filter(status='PENDING').order_by('-created_at')[:5]
        recent_transactions_query = StockTransaction.objects.select_related('product').order_by('-timestamp')[:5]

        data = {
            'inventory_value': inventory_value,
            'low_stock_items': [{'name': p.name, 'remaining': p.total_quantity} for p in low_stock_items_query],
            'pending_approvals': [
                {'id': po.order_number, 'supplier': po.supplier.name, 'total': po.total_cost, 'date': po.created_at.strftime('%Y-%m-%d')}
                for po in pending_approvals_query
            ],
            'active_warehouses': Warehouse.objects.count(),
            'recent_transactions': [{'product': t.product.name, 'change_amount': t.change_amount} for t in recent_transactions_query],
            'efficiency_metrics': {
                'velocity': round(efficiency_velocity, 2)
            },
            'trends': {
                'inventory_value_percent': round(self.get_inventory_value_trend(), 2)
            },
            'system_health': [
                {'label': 'System Status', 'value': system_status},
                {'label': 'IoT Sensors', 'value': StockItem.objects.filter(last_scan__isnull=False).count()},
                {'label': 'Total Warehouses', 'value': Warehouse.objects.count()}
            ]
        }
        return Response(data)


# --- PROFILE & SETTINGS ---

class ProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, format=None):
        serializer = UserSerializer(request.user)
        return Response(serializer.data)


class SystemSettingsView(APIView):
    permission_classes = [IsAuthenticated, IsManager]

    def get(self, request, format=None):
        return Response({
            "currency": "USD",
            "timezone": "UTC",
            "low_stock_alerts": True,
            "new_order_approvals": True
        })

    def post(self, request, format=None):
        return Response({"message": "Settings updated successfully."}, status=status.HTTP_200_OK)