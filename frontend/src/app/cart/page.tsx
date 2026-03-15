'use client';

import { useCart } from "@/context/CartContext";
import { Trash2, Loader2 } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CartPage() {
    const { cartItems, removeFromCart, clearCart } = useCart();
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const router = useRouter();

    const total = cartItems.reduce((acc, item) => acc + (parseFloat(item.product.price) * item.quantity), 0);

    const handleCheckout = async () => {
        setIsCheckingOut(true);
        // Simulate API call to /api/orders/
        await new Promise(resolve => setTimeout(resolve, 1500));

        clearCart();
        router.push('/checkout/success');
        setIsCheckingOut(false);
    };

    return (
        <div className="min-h-screen pt-32 px-4 max-w-3xl mx-auto">
            <h1 className="text-3xl font-light italic mb-12 text-center uppercase tracking-tighter">Your Shopping Bag</h1>

            {cartItems.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-gray-400 uppercase tracking-widest text-xs mb-8">Your bag is currently empty.</p>
                    <a href="/" className="bg-black text-white px-8 py-3 text-[10px] font-bold tracking-widest uppercase hover:bg-neutral-800 transition-all">Start Shopping</a>
                </div>
            ) : (
                <div className="space-y-8 animate-in fade-in duration-500">
                    {cartItems.map((item) => (
                        <div key={item.id} className="flex items-center justify-between border-b border-gray-100 pb-8">
                            <div className="flex items-center space-x-4">
                                <div className="w-20 h-24 bg-neutral-100 flex-shrink-0 overflow-hidden">
                                    <img
                                        src={item.product.image_url || 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=800'}
                                        alt={item.product.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <h3 className="text-sm font-medium uppercase tracking-tight">{item.product.name}</h3>
                                    <p className="text-xs text-gray-400 mt-1">Quantity: {item.quantity}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-6">
                                <p className="text-sm font-bold">₹{(parseFloat(item.product.price) * item.quantity).toLocaleString('en-IN')}</p>
                                <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-red-500 transition-colors">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ))}

                    <div className="pt-8 flex justify-between items-end">
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Subtotal</p>
                            <p className="text-2xl font-bold tracking-tighter">₹{total.toLocaleString('en-IN')}</p>
                        </div>
                        <button
                            onClick={handleCheckout}
                            disabled={isCheckingOut}
                            className="bg-black text-white px-12 py-4 text-xs font-bold tracking-widest uppercase hover:bg-neutral-800 transition-all flex items-center space-x-2 disabled:bg-neutral-400"
                        >
                            {isCheckingOut ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                "Checkout"
                            )}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
