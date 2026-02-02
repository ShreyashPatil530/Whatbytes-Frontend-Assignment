"use client";

import Link from "next/link";
import { Search, ShoppingCart, User, Menu } from "lucide-react";
import { useCart } from "@/store/useCart";
import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const HeaderContent = () => {
    const { totalItems } = useCart();
    const router = useRouter();
    const searchParams = useSearchParams();
    const [mounted, setMounted] = useState(false);
    const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams(searchParams.toString());
        if (searchQuery) {
            params.set("search", searchQuery);
        } else {
            params.delete("search");
        }
        router.push(`/?${params.toString()}`);
    };

    return (
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
                <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <span className="text-white font-bold text-xl">W</span>
                </div>
                <span className="font-bold text-xl tracking-tight hidden sm:block">Whatbytes</span>
            </Link>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex-1 max-w-xl relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-black transition-colors">
                    <Search size={18} />
                </div>
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products, brands, categories..."
                    className="w-full bg-gray-100 border-none rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-black transition-all text-sm text-gray-900 placeholder:text-gray-400"
                />
            </form>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:gap-4">
                <Link
                    href="/cart"
                    className="relative p-2 text-gray-600 hover:text-black hover:bg-gray-50 rounded-full transition-all"
                >
                    <ShoppingCart size={22} />
                    {mounted && totalItems() > 0 && (
                        <span className="absolute -top-0.5 -right-0.5 bg-black text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white">
                            {totalItems()}
                        </span>
                    )}
                </Link>

                <button className="p-2 text-gray-600 hover:text-black hover:bg-gray-50 rounded-full transition-all">
                    <User size={22} />
                </button>

                <button className="sm:hidden p-2 text-gray-600 hover:text-black">
                    <Menu size={22} />
                </button>
            </div>
        </div>
    );
};

export const Header = () => {
    return (
        <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm">
            <Suspense fallback={
                <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4 animate-pulse">
                    <div className="w-32 h-8 bg-gray-50 rounded-lg" />
                    <div className="flex-1 max-w-xl h-10 bg-gray-50 rounded-full" />
                    <div className="w-24 h-8 bg-gray-50 rounded-lg" />
                </div>
            }>
                <HeaderContent />
            </Suspense>
        </header>
    );
};
