"use client";

import { categories } from "@/data/products";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

export const Sidebar = () => {
    const router = useRouter();
    const searchParams = useSearchParams();

    const currentCategory = searchParams.get("category") || "all";
    const minPrice = searchParams.get("minPrice") || "0";
    const maxPrice = searchParams.get("maxPrice") || "2000";

    const updateFilters = useCallback(
        (key: string, value: string) => {
            const params = new URLSearchParams(searchParams.toString());
            if (value === "all" || !value) {
                params.delete(key);
            } else {
                params.set(key, value);
            }
            router.push(`/?${params.toString()}`);
        },
        [router, searchParams]
    );

    return (
        <div className="w-full sm:w-64 flex-shrink-0 space-y-10">
            {/* Category Filter */}
            <div>
                <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-6">
                    Categories
                </h3>
                <div className="flex flex-col gap-1.5">
                    <button
                        onClick={() => updateFilters("category", "all")}
                        className={`text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${currentCategory === "all"
                            ? "bg-black text-white shadow-lg shadow-gray-200"
                            : "text-gray-600 hover:bg-gray-100 hover:text-black"
                            }`}
                    >
                        All Products
                    </button>
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => updateFilters("category", cat)}
                            className={`text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${currentCategory === cat
                                ? "bg-black text-white shadow-lg shadow-gray-200"
                                : "text-gray-600 hover:bg-gray-100 hover:text-black"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Price Range Filter */}
            <div className="pt-4 border-t border-gray-100">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-6">
                    Price Range
                </h3>
                <div className="space-y-6">
                    <div className="flex items-center justify-between text-xs font-bold text-gray-900 px-1">
                        <span className="bg-gray-100 px-2 py-1 rounded-md mb-2">${minPrice}</span>
                        <span className="bg-gray-100 px-2 py-1 rounded-md mb-2">${maxPrice}</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="2000"
                        step="50"
                        value={maxPrice}
                        onChange={(e) => updateFilters("maxPrice", e.target.value)}
                        className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Min Price</label>
                            <input
                                type="number"
                                value={minPrice}
                                onChange={(e) => updateFilters("minPrice", e.target.value)}
                                className="w-full bg-white border border-gray-200 rounded-xl py-2 px-3 text-sm focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Max Price</label>
                            <input
                                type="number"
                                value={maxPrice}
                                onChange={(e) => updateFilters("maxPrice", e.target.value)}
                                className="w-full bg-white border border-gray-200 rounded-xl py-2 px-3 text-sm focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
