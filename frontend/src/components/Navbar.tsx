'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, User, Menu, X, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const { cartCount } = useCart();
    const { user, logout } = useAuth();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 h-16 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
                {/* LOGO */}
                <Link href="/" className="text-xl font-bold tracking-tight text-black hover:opacity-70 transition-opacity">
                    MODERN<span className="font-light">SHOP</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600">
                    <Link href="/shop" className="hover:text-black transition-colors">Shop All</Link>
                    <Link href="/collections" className="hover:text-black transition-colors">Collections</Link>
                    <Link href="/about" className="hover:text-black transition-colors">About</Link>
                </div>

                {/* Action Icons */}
                <div className="flex items-center space-x-5">
                    <button className="text-gray-600 hover:text-black transition-colors relative">
                        <Search className="w-5 h-5 stroke-[1.5]" />
                    </button>

                    {/* User Auth Menu */}
                    <div className="relative">
                        <button
                            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                            className="text-gray-600 hover:text-black transition-colors relative"
                        >
                            <User className="w-5 h-5 stroke-[1.5]" />
                        </button>

                        {isUserMenuOpen && (
                            <>
                                <div
                                    className="fixed inset-0 z-10"
                                    onClick={() => setIsUserMenuOpen(false)}
                                ></div>
                                <div className="absolute right-0 mt-4 w-48 bg-white border border-gray-100 shadow-xl z-20 animate-in fade-in zoom-in-95 duration-200">
                                    <div className="py-2">
                                        {user ? (
                                            <>
                                                <div className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-black border-b border-gray-50 mb-2">
                                                    Hi, {user.first_name || user.username}
                                                </div>
                                                <button
                                                    onClick={() => {
                                                        logout();
                                                        setIsUserMenuOpen(false);
                                                    }}
                                                    className="w-full text-left block px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-red-500 hover:bg-neutral-50 transition-all font-medium"
                                                >
                                                    Logout
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <Link
                                                    href="/login"
                                                    className="block px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black hover:bg-neutral-50 transition-all"
                                                    onClick={() => setIsUserMenuOpen(false)}
                                                >
                                                    Login
                                                </Link>
                                                <Link
                                                    href="/signup"
                                                    className="block px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black hover:bg-neutral-50 transition-all"
                                                    onClick={() => setIsUserMenuOpen(false)}
                                                >
                                                    Sign Up
                                                </Link>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </>
                        )}
                    </div>

                    <Link href="/cart" className="text-gray-600 hover:text-black transition-colors relative p-1">
                        <ShoppingCart className="w-5 h-5 stroke-[1.5]" />
                        {cartCount > 0 && (
                            <span className="absolute top-0 right-0 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                    <button className="md:hidden text-gray-600 p-1" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-gray-100 p-6 flex flex-col space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
                    <Link href="/shop" className="text-lg font-medium">Shop All</Link>
                    <Link href="/collections" className="text-lg font-medium">Collections</Link>
                    <Link href="/about" className="text-lg font-medium">About</Link>
                </div>
            )}
        </nav>
    );
}
