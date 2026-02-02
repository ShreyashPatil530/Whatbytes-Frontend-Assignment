"use client";

import { products } from "@/data/products";
import { useCart } from "@/store/useCart";
import { Star, ShoppingCart, ArrowLeft, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function ProductDetailPage() {
    const { id } = useParams();
    const router = useRouter();
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);

    const product = products.find((p) => p.id === id);

    if (!product) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h1 className="text-2xl font-bold mb-4">Product not found</h1>
                <Link href="/" className="text-black underline">Return to home</Link>
            </div>
        );
    }

    const handleAddToCart = () => {
        addToCart(product, quantity);
        router.push("/cart");
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <button
                onClick={() => router.back()}
                className="flex items-center gap-2 text-gray-500 hover:text-black mb-8 transition-colors"
            >
                <ArrowLeft size={18} />
                Back to results
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                {/* Image Section */}
                <div className="relative aspect-square rounded-3xl overflow-hidden bg-gray-50 border border-gray-100">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute top-6 left-6">
                        <span className="bg-white/90 backdrop-blur-md text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full text-black shadow-sm border border-gray-100">
                            {product.category}
                        </span>
                    </div>
                </div>

                {/* Details Section */}
                <div className="flex flex-col">
                    <div className="mb-8">
                        <p className="text-gray-400 font-medium uppercase tracking-widest text-xs mb-2">
                            {product.brand}
                        </p>
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.title}</h1>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1 text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={18}
                                        fill={i < Math.floor(product.rating.rate) ? "currentColor" : "none"}
                                        className={i < Math.floor(product.rating.rate) ? "" : "text-gray-200"}
                                    />
                                ))}
                                <span className="text-sm font-semibold text-gray-900 ml-2">
                                    {product.rating.rate}
                                </span>
                            </div>
                            <span className="text-gray-300">|</span>
                            <span className="text-sm text-gray-500">{product.rating.count} Reviews</span>
                        </div>
                    </div>

                    <div className="mb-8">
                        <p className="text-3xl font-bold text-gray-900">${product.price}</p>
                        <p className="text-sm text-gray-500 mt-1">Free shipping on orders over $50</p>
                    </div>

                    <p className="text-gray-600 leading-relaxed mb-8">
                        {product.description}
                    </p>

                    <div className="space-y-6 mb-10">
                        <div className="flex items-center gap-6">
                            <div className="flex items-center border border-gray-200 rounded-full p-1 bg-gray-50">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white hover:shadow-sm transition-all"
                                >
                                    -
                                </button>
                                <span className="w-12 text-center font-semibold">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white hover:shadow-sm transition-all"
                                >
                                    +
                                </button>
                            </div>
                            <button
                                onClick={handleAddToCart}
                                className="flex-1 bg-black text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-3 hover:bg-gray-800 active:scale-95 transition-all shadow-lg shadow-gray-200"
                            >
                                <ShoppingCart size={20} />
                                Add to Cart
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-gray-100">
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-black">
                                <Truck size={18} />
                            </div>
                            <span>Free Delivery</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-black">
                                <RotateCcw size={18} />
                            </div>
                            <span>30 Days Return</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-black">
                                <ShieldCheck size={18} />
                            </div>
                            <span>2 Year Warranty</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
