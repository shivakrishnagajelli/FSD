'use client';

import ProductGallery from "@/components/ProductGallery";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

const DEMO_PRODUCTS = [
  {
    id: 1,
    name: "Minimalist Watch",
    price: "15999.00",
    description: "A sleek, timeless timepiece for the modern professional.",
  },
  {
    id: 2,
    name: "Leather Carryall",
    price: "28500.00",
    description: "Premium handcrafted leather bag for everyday essentials.",
  },
  {
    id: 3,
    name: "Ceramic Vase",
    price: "4500.00",
    description: "Artisanal ceramic vase with a matte finish.",
  },
  {
    id: 4,
    name: "Studio Headphones",
    price: "24999.00",
    description: "High-fidelity audio experience with noise-canceling technology.",
  }
];

export default function Home() {
  const { user } = useAuth();

  return (
    <main className="min-h-screen bg-white relative">
      {/* Personalized Welcome Message */}
      {user && (
        <div className="absolute top-16 left-8 z-30 animate-in fade-in slide-in-from-left-8 duration-1000 pointer-events-none">
          <h2 className="text-5xl md:text-8xl font-light italic tracking-tighter text-black opacity-10 uppercase select-none leading-none grayscale">
            Welcome, <br /> {user.first_name || user.username.split('@')[0]}
          </h2>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center bg-neutral-50 overflow-hidden">
        <div className="text-center z-10 px-4">
          <h1 className="text-5xl md:text-7xl font-light tracking-tighter text-black mb-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            ESENTIALS FOR <br /> <span className="font-medium italic">MODERN LIVING</span>
          </h1>
          <p className="text-sm md:text-base text-gray-500 tracking-widest uppercase mb-10 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
            Curated collections for the discerning individual.
          </p>
          <Link href="/shop">
            <button className="bg-black text-white px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-neutral-800 transition-all duration-300">
              Explore Collection
            </button>
          </Link>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 mb-12 flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-light tracking-tight text-black italic">New Arrivals</h2>
            <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest">Spring Summer 2026</p>
          </div>
          <button className="text-xs font-bold tracking-widest uppercase border-b border-black pb-1 hover:text-gray-500 hover:border-gray-500 transition-all">
            View All
          </button>
        </div>
        <ProductGallery products={DEMO_PRODUCTS} />
      </section>

      {/* Footer */}
      <footer className="bg-neutral-50 py-20 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
          <div className="col-span-1 md:col-span-1">
            <h4 className="text-lg font-bold tracking-tight mb-6">MODERN<span className="font-light">SHOP</span></h4>
            <p className="text-xs text-gray-500 leading-relaxed">Redefining luxury through minimalist design and artisanal craftsmanship.</p>
          </div>
          <div>
            <h5 className="text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-6">Shop</h5>
            <ul className="text-xs space-y-3 font-medium">
              <li><a href="#" className="hover:text-gray-500 transition-colors">All Products</a></li>
              <li><a href="#" className="hover:text-gray-500 transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-gray-500 transition-colors">New Arrivals</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-6">Support</h5>
            <ul className="text-xs space-y-3 font-medium">
              <li><a href="#" className="hover:text-gray-500 transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-gray-500 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-gray-500 transition-colors">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-6">Newsletter</h5>
            <div className="flex border-b border-black pb-2">
              <input type="email" placeholder="Email Address" className="bg-transparent text-xs w-full focus:outline-none" />
              <button className="text-[10px] font-bold uppercase tracking-widest">Join</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[10px] text-gray-400 uppercase tracking-widest font-medium">
          <p>© 2026 Modern Shop. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#">Instagram</a>
            <a href="#">Twitter</a>
            <a href="#">Facebook</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
