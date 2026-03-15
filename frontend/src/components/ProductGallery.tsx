'use client';

import React from 'react';
import { Plus, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface Product {
    id: number;
    name: string;
    price: string;
    description: string;
    image_url?: string;
}

interface ProductGalleryProps {
    products: Product[];
}

export default function ProductGallery({ products }: ProductGalleryProps) {
    const { addToCart } = useCart();

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4 max-w-7xl mx-auto py-12">
            {products.map((product) => (
                <div key={product.id} className="group relative flex flex-col bg-white overflow-hidden">
                    {/* Product Image Wrapper */}
                    <div className="relative aspect-[3/4] bg-gray-50 overflow-hidden cursor-pointer">
                        {/* Placeholder Image or Real Source */}
                        <div className="w-full h-full bg-neutral-100 flex items-center justify-center text-neutral-300 group-hover:scale-105 transition-transform duration-700 ease-out">
                            <img
                                src={product.image_url || 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=800'}
                                alt={product.name}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Favorite Button Overlay */}
                        <button className="absolute top-4 right-4 bg-white/80 p-2 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 hover:bg-white transition-all duration-300 shadow-sm border border-black/5">
                            <Heart className="w-4 h-4 stroke-[1.5] text-black" />
                        </button>

                        {/* Quick Add Overlay */}
                        <button
                            onClick={() => addToCart(product, 1)}
                            className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[85%] bg-black text-white py-3 rounded-none text-xs font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-neutral-800"
                        >
                            Quick Add
                        </button>
                    </div>

                    {/* Product Info */}
                    <div className="mt-5 space-y-1">
                        <h3 className="text-sm font-medium text-black group-hover:text-black/70 transition-colors uppercase tracking-tight">
                            {product.name}
                        </h3>
                        <p className="text-xs text-gray-500 line-clamp-1">{product.description}</p>
                        <p className="text-sm font-bold text-black pt-1">₹{parseFloat(product.price).toLocaleString('en-IN')}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
