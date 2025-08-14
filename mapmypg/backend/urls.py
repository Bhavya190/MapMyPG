from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import PgViewSet, RegisterView, ProfileView, api_root

router = DefaultRouter()
router.register(r'pgs', PgViewSet, basename='pg')

urlpatterns = [
    path('', api_root),
    path('register/', RegisterView.as_view(), name='register'),
    path('profile/', ProfileView.as_view(), name='profile'),
    path('', include(router.urls)),
]
