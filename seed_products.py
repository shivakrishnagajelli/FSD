import os
import django
import sys

# Setup Django
sys.path.append(os.getcwd())
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'ecommerce.settings')
django.setup()

from api.models import Product, User
from decimal import Decimal

def seed_products():
    # Using an approximate conversion rate of 1 USD = 83 INR
    products = [
        {
            "name": "Chronos Gold Edition",
            "description": "Luxury gold-plated timepiece with sapphire glass.",
            "price": Decimal("74999.00"),
            "category": "WATCHES",
            "image_url": "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=800",
            "stock": 10
        },
        {
            "name": "Midnight Leather Tote",
            "description": "Premium black grain leather bag for everyday luxury.",
            "price": Decimal("37500.00"),
            "category": "BAGS",
            "image_url": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800",
            "stock": 15
        },
        {
            "name": "Artisanal Stone Vase",
            "description": "Hand-carved stone vase with natural textures.",
            "price": Decimal("10499.00"),
            "category": "HOME",
            "image_url": "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&q=80&w=800",
            "stock": 8
        },
        {
            "name": "Silver Link Bracelet",
            "description": "Minimalist sterling silver link bracelet.",
            "price": Decimal("17499.00"),
            "category": "ACCESSORIES",
            "image_url": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800",
            "stock": 20
        },
        {
            "name": "Obsidian Headphones",
            "description": "Matte black noise-canceling studio headphones.",
            "price": Decimal("26500.00"),
            "category": "ACCESSORIES",
            "image_url": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800",
            "stock": 12
        },
        {
            "name": "Wool Throw Blanket",
            "description": "Ultra-soft merino wool throw in charcoal gray.",
            "price": Decimal("14999.00"),
            "category": "HOME",
            "image_url": "https://images.unsplash.com/photo-1580302200322-2244aa2b2433?auto=format&fit=crop&q=80&w=800",
            "stock": 25
        }
    ]

    for p in products:
        Product.objects.update_or_create(name=p['name'], defaults=p)
    
    print(f"Successfully seeded {len(products)} products with INR prices.")

if __name__ == "__main__":
    seed_products()
