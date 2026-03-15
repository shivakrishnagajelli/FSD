'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useEffect } from "react";

export default function SignUpPage() {
    const { login, user, isLoaded } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    useEffect(() => {
        if (isLoaded && user) {
            router.push('/');
        }
    }, [user, isLoaded, router]);

    const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());

        // Split name into first and last
        const nameParts = (data.name as string).split(' ');
        const firstName = nameParts[0] || '';
        const lastName = nameParts.slice(1).join(' ') || '';

        try {
            const regResponse = await fetch('http://127.0.0.1:8000/api/register/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: data.email, // Use email as username for simplicity
                    email: data.email,
                    password: data.password,
                    first_name: firstName,
                    last_name: lastName,
                }),
            });

            if (regResponse.ok) {
                // Now get the token
                const loginResponse = await fetch('http://127.0.0.1:8000/api/token/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        username: data.email,
                        password: data.password,
                    }),
                });

                if (loginResponse.ok) {
                    const tokenData = await loginResponse.json();
                    await login(tokenData.access);
                    router.push('/');
                } else {
                    setError('Account created, but failed to log in automatically.');
                }
            } else {
                const errorData = await regResponse.json();
                setError(errorData.detail || errorData.username?.[0] || errorData.email?.[0] || 'Registration failed.');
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
                    <h1 className="text-3xl font-light italic uppercase tracking-tighter mb-4">Create Account</h1>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Join the modern community</p>
                </header>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 text-red-500 text-[10px] uppercase tracking-widest font-bold">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSignUp} className="space-y-6">
                    <input
                        required
                        name="name"
                        type="text"
                        placeholder="Full Name"
                        className="w-full border-b border-gray-200 py-3 text-xs focus:outline-none focus:border-black transition-colors bg-transparent text-black"
                    />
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
                        {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Create Account"}
                    </button>
                </form>
                <p className="text-center mt-8 text-[10px] uppercase tracking-widest text-gray-400">
                    Already have an account? <a href="/login" className="text-black font-bold">Login</a>
                </p>
            </div>
        </div>
    );
}
