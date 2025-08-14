from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter
from rest_framework.views import APIView
from rest_framework.response import Response

from .models import PgData
from .serializers import PgSerializer, UserSerializer


class RegisterView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class PgViewSet(viewsets.ModelViewSet):
    queryset = PgData.objects.all().order_by('-created_at')
    serializer_class = PgSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    filter_backends = [SearchFilter, DjangoFilterBackend]
    search_fields = ['name', 'area', 'city']
    filterset_fields = {
        'gender': ['exact'],
        'state': ['exact'],
        'rent': ['gte', 'lte'],
    }

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def my_pgs(self, request):
        """
        List PGs owned by the logged-in user
        """
        user_pgs = PgData.objects.filter(owner=request.user).order_by('-created_at')
        page = self.paginate_queryset(user_pgs)
        if page is not None:
            serializer = self.get_serializer(page, many=True)
            return self.get_paginated_response(serializer.data)
        serializer = self.get_serializer(user_pgs, many=True)
        return Response(serializer.data)


class ProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        data = {
            'username': user.username,
            'email': user.email,
        }
        return Response(data)

from rest_framework.decorators import api_view

@api_view(['GET'])
def api_root(request, format=None):
    return Response({
        "message": "Welcome to MapMyPG API!",
        "login": "/api/token/",
        "register": "/api/register/",
        "my_pgs": "/api/pgs/my_pgs/",
        "profile": "/api/profile/",
        "pg_listings": "/api/pgs/"
    })


from django.http import HttpResponse

def home_html(request):
    return HttpResponse("""
        <h2>Welcome to MapMyPG Backend API</h2>
        <ul>
            <li><a href='/api/pgs/'>PG Listings</a></li>
            <li><a href='/admin/'>Admin Panel</a></li>
        </ul>
        <p>Built with Django + DRF + JWT</p>
    """)
