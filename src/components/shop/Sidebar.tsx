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
        <div className="w-full sm:w-64 flex-shrink-0 space-y-8">
            {/* Category Filter */}
            <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-4">
                    Categories
                </h3>
                <div className="flex flex-col gap-2">
                    <button
                        onClick={() => updateFilters("category", "all")}
                        className={`text-left px-3 py-2 rounded-lg text-sm transition-colors ${currentCategory === "all"
                                ? "bg-black text-white"
                                : "text-gray-600 hover:bg-gray-100"
                            }`}
                    >
                        All Products
                    </button>
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => updateFilters("category", cat)}
                            className={`text-left px-3 py-2 rounded-lg text-sm transition-colors ${currentCategory === cat
                                    ? "bg-black text-white"
                                    : "text-gray-600 hover:bg-gray-100"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Price Range Filter */}
            <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-4">
                    Price Range
                </h3>
                <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>${minPrice}</span>
                        <span>${maxPrice}</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="2000"
                        step="50"
                        value={maxPrice}
                        onChange={(e) => updateFilters("maxPrice", e.target.value)}
                        className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                    />
                    <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                            <label className="text-[10px] text-gray-500 uppercase">Min</label>
                            <input
                                type="number"
                                value={minPrice}
                                onChange={(e) => updateFilters("minPrice", e.target.value)}
                                className="w-full bg-gray-50 border border-gray-100 rounded-md py-1 px-2 text-sm"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] text-gray-500 uppercase">Max</label>
                            <input
                                type="number"
                                value={maxPrice}
                                onChange={(e) => updateFilters("maxPrice", e.target.value)}
                                className="w-full bg-gray-50 border border-gray-100 rounded-md py-1 px-2 text-sm"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
