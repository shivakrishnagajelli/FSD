from django.contrib.auth.models import AbstractUser
from django.db import models, transaction
from django.core.validators import MinValueValidator
from typing import Any
from decimal import Decimal


class User(AbstractUser):
    """Custom User model for the e-commerce platform."""
    email = models.EmailField(unique=True)

    def __str__(self) -> str:
        return self.username


class Product(models.Model):
    """Product model representing items in the store."""
    CATEGORY_CHOICES = [
        ('WATCHES', 'Watches'),
        ('BAGS', 'Bags'),
        ('ACCESSORIES', 'Accessories'),
        ('HOME', 'Home'),
    ]

    name = models.CharField(max_length=255)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(Decimal('0.01'))])
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='ACCESSORIES')
    image_url = models.URLField(max_length=500, blank=True, null=True)
    stock = models.PositiveIntegerField(default=0)

    def __str__(self) -> str:
        return self.name


class Cart(models.Model):
    """Cart model associated with a User."""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='cart')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self) -> str:
        return f"Cart for {self.user.username}"


class CartItem(models.Model):
    """Individual items stored in the Cart."""
    cart = models.ForeignKey(Cart, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField(default=1, validators=[MinValueValidator(1)])

    class Meta:
        unique_together = ('cart', 'product')

    def __str__(self) -> str:
        return f"{self.quantity} x {self.product.name}"


class Order(models.Model):
    """Order model representing a finalized purchase."""
    STATUS_CHOICES = [
        ('PENDING', 'Pending'),
        ('PAID', 'Paid'),
        ('SHIPPED', 'Shipped'),
        ('DELIVERED', 'Delivered'),
        ('CANCELLED', 'Cancelled'),
    ]

    user = models.ForeignKey(User, on_delete=models.PROTECT, related_name='orders')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PENDING')
    total_price = models.DecimalField(max_digits=10, decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self) -> str:
        return f"Order #{self.id} - {self.user.username}"


class OrderItem(models.Model):
    """Individual items in an Order, preserving historical price."""
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey(Product, on_delete=models.PROTECT)
    quantity = models.PositiveIntegerField()
    # Price snapshot at the time of order
    price_at_purchase = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self) -> str:
        return f"{self.quantity} x {self.product.name} (snapshot: {self.price_at_purchase})"
