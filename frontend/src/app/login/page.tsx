'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useEffect } from "react";

export default function LoginPage() {
    const { login, user, isLoaded } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    useEffect(() => {
        if (isLoaded && user) {
            router.push('/');
        }
    }, [user, isLoaded, router]);

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch('http://127.0.0.1:8000/api/token/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: data.email,
                    password: data.password,
                }),
            });

            if (response.ok) {
                const tokenData = await response.json();
                await login(tokenData.access);
                router.push('/');
            } else {
                const errorData = await response.json();
                setError(errorData.detail || 'Invalid email or password.');
            }
        } catch (err) {
            setError('Something went wrong. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-white px-4">
            <div className="max-w-sm w-full">
                <header className="text-center mb-12">
                    <h1 className="text-3xl font-light italic uppercase tracking-tighter mb-4">Welcome Back</h1>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Login to your account</p>
                </header>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 text-red-500 text-[10px] uppercase tracking-widest font-bold">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-6">
                    <input
                        required
                        name="email"
                        type="email"
                        placeholder="Email Address"
                        className="w-full border-b border-gray-200 py-3 text-xs focus:outline-none focus:border-black transition-colors bg-transparent text-black"
                    />
                    <input
                        required
                        name="password"
                        type="password"
                        placeholder="Password"
                        className="w-full border-b border-gray-200 py-3 text-xs focus:outline-none focus:border-black transition-colors bg-transparent text-black"
                    />
                    <button
                        disabled={isLoading}
                        type="submit"
                        className="w-full bg-black text-white py-4 text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-all mt-8 flex items-center justify-center space-x-2 disabled:bg-neutral-400"
                    >
                        {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Login"}
                    </button>
                </form>
                <p className="text-center mt-8 text-[10px] uppercase tracking-widest text-gray-400">
                    Don't have an account? <a href="/signup" className="text-black font-bold">Sign Up</a>
                </p>
            </div>
        </div>
    );
}
