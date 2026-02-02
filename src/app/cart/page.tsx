"use client";

import { useCart } from "@/store/useCart";
import { ShoppingBag, Trash2, ArrowRight, Minus, Plus, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CartPage() {
    const { items, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center text-center">
                <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                    <ShoppingBag className="text-gray-300" size={48} />
                </div>
                <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
                <p className="text-gray-500 mb-8 max-w-xs">
                    Looks like you haven't added anything to your cart yet.
                </p>
                <Link
                    href="/"
                    className="bg-black text-white px-8 py-3 rounded-full font-bold hover:bg-gray-800 transition-all shadow-lg shadow-gray-200"
                >
                    Start Shopping
                </Link>
            </div>
        );
    }

    const subtotal = totalPrice();
    const shipping = subtotal > 50 ? 0 : 15;
    const total = subtotal + shipping;

    return (
        <div className="container mx-auto px-4 py-8 lg:py-12">
            <h1 className="text-3xl font-bold mb-10">Shopping Cart ({totalItems()})</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-6">
                    {items.map((item) => (
                        <div
                            key={item.id}
                            className="group flex gap-4 sm:gap-6 bg-white p-4 rounded-2xl border border-gray-100 transition-all hover:border-gray-200"
                        >
                            <Link
                                href={`/product/${item.id}`}
                                className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 bg-gray-50 rounded-xl overflow-hidden"
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                            </Link>

                            <div className="flex-1 flex flex-col justify-between py-1">
                                <div className="flex justify-between gap-4">
                                    <div>
                                        <h3 className="font-bold text-gray-900 leading-tight mb-1">
                                            {item.title}
                                        </h3>
                                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">
                                            {item.category}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-gray-400 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>

                                <div className="flex items-center justify-between mt-4">
                                    <div className="flex items-center border border-gray-200 rounded-full p-1 bg-gray-50">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white hover:shadow-sm transition-all"
                                        >
                                            <Minus size={14} />
                                        </button>
                                        <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white hover:shadow-sm transition-all"
                                        >
                                            <Plus size={14} />
                                        </button>
                                    </div>
                                    <p className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-gray-50 rounded-3xl p-8 sticky top-24">
                        <h2 className="text-xl font-bold mb-6">Order Summary</h2>
                        <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span className="font-semibold text-gray-900">${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Shipping</span>
                                <span className="font-semibold text-gray-900">
                                    {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                                </span>
                            </div>
                            {shipping > 0 && (
                                <p className="text-[10px] text-gray-400 italic">
                                    Free shipping on orders over $150. Add ${(150 - subtotal).toFixed(2)} more.
                                </p>
                            )}
                        </div>
                        <div className="flex justify-between text-lg font-bold mb-8">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <button className="w-full bg-black text-white py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-all shadow-lg shadow-gray-200 group">
                            Checkout
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                        <div className="mt-6 flex items-center justify-center gap-4 grayscale opacity-50">
                            {/* Payment icons placeholders */}
                            <div className="w-8 h-5 bg-gray-300 rounded" />
                            <div className="w-8 h-5 bg-gray-300 rounded" />
                            <div className="w-8 h-5 bg-gray-300 rounded" />
                            <div className="w-8 h-5 bg-gray-300 rounded" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
