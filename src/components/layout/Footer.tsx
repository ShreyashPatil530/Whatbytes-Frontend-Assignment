import { Facebook, Twitter, Instagram, Github } from "lucide-react";

export const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 mt-20">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">W</span>
                            </div>
                            <span className="font-bold text-xl tracking-tight">Whatbytes</span>
                        </div>
                        <p className="text-gray-500 max-w-sm">
                            Modern e-commerce platform built for excellence. Discover the latest in electronics, fashion, and home appliances.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Shop</h3>
                        <ul className="space-y-2 text-gray-500 text-sm">
                            <li><a href="#" className="hover:text-black transition-colors">Categories</a></li>
                            <li><a href="#" className="hover:text-black transition-colors">New Arrivals</a></li>
                            <li><a href="#" className="hover:text-black transition-colors">Best Sellers</a></li>
                            <li><a href="#" className="hover:text-black transition-colors">Deals</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Support</h3>
                        <ul className="space-y-2 text-gray-500 text-sm">
                            <li><a href="#" className="hover:text-black transition-colors">Help Center</a></li>
                            <li><a href="#" className="hover:text-black transition-colors">Shipping</a></li>
                            <li><a href="#" className="hover:text-black transition-colors">Returns</a></li>
                            <li><a href="#" className="hover:text-black transition-colors">Contact Us</a></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} Whatbytes Inc. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <a href="#" className="text-gray-400 hover:text-black transition-colors">
                            <Facebook size={20} />
                        </a>
                        <a href="#" className="text-gray-400 hover:text-black transition-colors">
                            <Twitter size={20} />
                        </a>
                        <a href="#" className="text-gray-400 hover:text-black transition-colors">
                            <Instagram size={20} />
                        </a>
                        <a href="#" className="text-gray-400 hover:text-black transition-colors">
                            <Github size={20} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
