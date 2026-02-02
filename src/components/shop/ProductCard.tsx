"use client";

import { Product } from "@/data/products";
import { useCart } from "@/store/useCart";
import { Star, ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
    product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
    const { addToCart } = useCart();

    return (
        <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300">
            <Link href={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-gray-50">
                <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                    <span className="bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full text-gray-900 border border-gray-100">
                        {product.category}
                    </span>
                </div>
            </Link>

            <div className="p-4">
                <Link href={`/product/${product.id}`} className="block mb-1">
                    <h3 className="font-semibold text-gray-900 line-clamp-1 group-hover:text-black transition-colors">
                        {product.title}
                    </h3>
                </Link>

                <div className="flex items-center gap-1 mb-3">
                    <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                size={14}
                                fill={i < Math.floor(product.rating.rate) ? "currentColor" : "none"}
                                className={i < Math.floor(product.rating.rate) ? "" : "text-gray-200"}
                            />
                        ))}
                    </div>
                    <span className="text-xs text-gray-400">({product.rating.count})</span>
                </div>

                <div className="flex items-center justify-between gap-4">
                    <p className="text-lg font-bold text-gray-900">${product.price}</p>
                    <button
                        onClick={() => addToCart(product)}
                        className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 active:scale-95 transition-all"
                    >
                        <ShoppingCart size={16} />
                        <span className="hidden sm:inline">Add</span>
                    </button>
                </div>
            </div>
        </div>
    );
};
