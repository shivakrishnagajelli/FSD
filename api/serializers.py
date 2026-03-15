from rest_framework import serializers
from .models import User, Product, Cart, CartItem, Order, OrderItem
from django.db import transaction
from typing import Any, Dict


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name']


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'first_name', 'last_name']

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', '')
        )
        # Create a cart for the new user
        Cart.objects.create(user=user)
        return user


class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = ['id', 'name', 'description', 'price', 'category', 'image_url', 'stock']


class CartItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    product_id = serializers.PrimaryKeyRelatedField(
        queryset=Product.objects.all(), source='product', write_only=True
    )

    class Meta:
        model = CartItem
        fields = ['id', 'product', 'product_id', 'quantity']


class CartSerializer(serializers.ModelSerializer):
    items = CartItemSerializer(many=True, read_only=True)
    user = serializers.HiddenField(default=serializers.CurrentUserDefault())

    class Meta:
        model = Cart
        fields = ['id', 'user', 'items', 'created_at', 'updated_at']


class OrderItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)

    class Meta:
        model = OrderItem
        fields = ['id', 'product', 'quantity', 'price_at_purchase']


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    user = serializers.HiddenField(default=serializers.CurrentUserDefault())

    class Meta:
        model = Order
        fields = ['id', 'user', 'status', 'total_price', 'items', 'created_at']
        read_only_fields = ['total_price', 'status']

    @transaction.atomic
    def create(self, validated_data: Dict[str, Any]) -> Order:
        """
        Creates an Order from the user's current Cart.
        Implements atomic transaction and stock validation.
        """
        user = validated_data['user']
        # Use select_for_update to lock the cart rows for this user
        cart = Cart.objects.select_related('user').prefetch_related('items__product').get(user=user)
        cart_items = cart.items.select_for_update().all()

        if not cart_items.exists():
            raise serializers.ValidationError("Cart is empty.")

        total_price = sum(item.product.price * item.quantity for item in cart_items)
        
        # 1. Create Order
        order = Order.objects.create(
            user=user,
            total_price=total_price,
            status='PENDING'
        )

        # 2. Create OrderItems and Update Stock
        order_items_to_create = []
        for item in cart_items:
            product = item.product
            
            # Atomic stock check and reduction
            if product.stock < item.quantity:
                raise serializers.ValidationError(f"Insufficient stock for {product.name}.")
            
            product.stock -= item.quantity
            product.save()

            order_items_to_create.append(OrderItem(
                order=order,
                product=product,
                quantity=item.quantity,
                price_at_purchase=product.price  # Snapshot price
            ))

        OrderItem.objects.bulk_create(order_items_to_create)

        # 3. Clear Cart
        cart_items.delete()

        return order
