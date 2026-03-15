'use client';

import { useState, useEffect } from 'react';
import ProductGallery from "@/components/ProductGallery";
import { Loader2 } from "lucide-react";

const CATEGORIES = [
    { label: 'All', value: 'ALL' },
    { label: 'Watches', value: 'WATCHES' },
    { label: 'Bags', value: 'BAGS' },
    { label: 'Accessories', value: 'ACCESSORIES' },
    { label: 'Home', value: 'HOME' },
];

export default function ShopPage() {
    const [products, setProducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('ALL');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            setIsLoading(true);
            try {
                let url = 'http://127.0.0.1:8000/api/products/';
                if (selectedCategory !== 'ALL') {
                    url += `?category=${selectedCategory}`;
                }
                const response = await fetch(url);
                if (response.ok) {
                    const data = await response.json();
                    setProducts(data.results || data);
                }
            } catch (error) {
                console.error("Failed to fetch products:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchProducts();
    }, [selectedCategory]);

    return (
        <div className="min-h-screen pt-32 pb-20 px-4 max-w-7xl mx-auto">
            <header className="text-center mb-20 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                <h1 className="text-4xl md:text-6xl font-light italic tracking-tighter mb-6 uppercase">Our Collection</h1>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400">Curated essentials for modern living</p>
            </header>

            {/* Filtering UI */}
            <div className="flex flex-wrap justify-center gap-8 mb-20">
                {CATEGORIES.map((cat) => (
                    <button
                        key={cat.value}
                        onClick={() => setSelectedCategory(cat.value)}
                        className={`text-[10px] font-bold uppercase tracking-widest pb-2 border-b-2 transition-all duration-300 ${selectedCategory === cat.value
                                ? 'border-black text-black'
                                : 'border-transparent text-gray-400 hover:text-black hover:border-gray-200'
                            }`}
                    >
                        {cat.label}
                    </button>
                ))}
            </div>

            {/* Product Display */}
            {isLoading ? (
                <div className="flex justify-center items-center h-64">
                    <Loader2 className="w-8 h-8 animate-spin text-gray-200" />
                </div>
            ) : products.length > 0 ? (
                <div className="animate-in fade-in duration-700">
                    <ProductGallery products={products} />
                </div>
            ) : (
                <div className="text-center py-40 border border-dashed border-gray-100 italic text-gray-400 font-light">
                    No items found in this category.
                </div>
            )}
        </div>
    );
}
