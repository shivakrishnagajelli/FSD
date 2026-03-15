from rest_framework import viewsets, permissions, filters, status
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from .models import Product, Cart, CartItem, Order
from .serializers import (
    ProductSerializer, CartSerializer, CartItemSerializer, OrderSerializer,
    RegisterSerializer, UserSerializer
)
from rest_framework.views import APIView
from rest_framework.generics import CreateAPIView, RetrieveAPIView
from .permissions import IsOwner
from typing import Any


class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for viewing products with search and filtering.
    """
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['name', 'category'] # Added category filter
    search_fields = ['name', 'description']
    ordering_fields = ['price', 'name']


class CartViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing the user's cart.
    Users can only see and modify their own cart.
    """
    serializer_class = CartSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwner]

    def get_queryset(self):
        return Cart.objects.filter(user=self.request.user).prefetch_related('items__product')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class CartItemViewSet(viewsets.ModelViewSet):
    """
    ViewSet for dynamic cart item management (add/remove/update quantity).
    """
    serializer_class = CartItemSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return CartItem.objects.filter(cart__user=self.request.user)

    def perform_create(self, serializer):
        # Automatically associate item with the user's cart
        cart, _ = Cart.objects.get_or_create(user=self.request.user)
        serializer.save(cart=cart)


class OrderViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing orders.
    Create action triggers the atomic checkout logic in OrderSerializer.
    """
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwner]

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user).prefetch_related('items__product')

    def create(self, request: Any, *args: Any, **kwargs: Any) -> Response:
        """
        Custom create to trigger checkout logic.
        """
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        order = serializer.save()
        
        headers = self.get_success_headers(serializer.data)
        return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)


class RegisterView(CreateAPIView):
    """
    View for user registration.
    """
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]


class UserProfileView(RetrieveAPIView):
    """
    View for retrieving the current user's profile.
    """
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user
