'use client';

import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function SuccessPage() {
    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="text-center max-w-md w-full">
                <div className="flex justify-center mb-8 text-black">
                    <CheckCircle className="w-16 h-16 stroke-[1]" />
                </div>
                <h1 className="text-3xl font-light italic mb-4 uppercase tracking-tighter">Order Placed</h1>
                <p className="text-gray-500 uppercase tracking-widest text-[10px] font-medium mb-12 leading-relaxed">
                    Thank you for your purchase. <br /> Your order is being processed and will be shipped shortly.
                </p>
                <Link href="/">
                    <button className="bg-black text-white px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-neutral-800 transition-all duration-300 w-full">
                        Back to Home
                    </button>
                </Link>
            </div>
        </div>
    );
}
