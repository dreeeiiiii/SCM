from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    DashboardSummaryView,
    CategoryViewSet, ProductViewSet, WarehouseViewSet, StockItemViewSet, SupplierViewSet, 
    StockTransactionViewSet, PurchaseOrderViewSet,
    RegisterView,       
    verify_email,
    ProfileView,
    SystemSettingsView,
    ai_assistant_view  # ADDED THIS: Import the AI view you just created
)

router = DefaultRouter()
router.register(r'categories', CategoryViewSet)
router.register(r'products', ProductViewSet)
router.register(r'warehouses', WarehouseViewSet)
router.register(r'stock-items', StockItemViewSet)
router.register(r'suppliers', SupplierViewSet)
router.register(r'stock-transactions', StockTransactionViewSet)
router.register(r'purchase-orders', PurchaseOrderViewSet)

urlpatterns = [
    path('', include(router.urls)),
    
    # User & Auth Endpoints
    path('register/', RegisterView.as_view(), name='register'),
    path('verify-email/', verify_email, name='verify-email'),

    # Dashboard Analytics
    path('dashboard/summary/', DashboardSummaryView.as_view(), name='dashboard-summary'),

    # Profile & Settings
    # Using 'me/' to match your React app's profile calls
    path('me/', ProfileView.as_view(), name='user-profile-detail'), 
    path('settings/', SystemSettingsView.as_view(), name='system-settings'),
    
    # AI Help Center Endpoint
    # Fixed: Removed 'views.' prefix because we imported it directly above
    path('ai-assistant/', ai_assistant_view, name='ai_assistant'),
]