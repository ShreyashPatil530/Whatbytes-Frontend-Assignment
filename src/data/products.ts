export interface Product {
    id: string;
    title: string;
    price: number;
    description: string;
    category: string;
    brand: string;
    image: string;
    rating: {
        rate: number;
        count: number;
    };
}

export const products: Product[] = [
    {
        id: "1",
        title: "Premium Wireless Headphones",
        price: 299.99,
        description: "Experience high-fidelity sound with our latest noise-canceling technology. Featuring an ergonomic design for long-listening comfort.",
        category: "Electronics",
        brand: "SoundMaster",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop",
        rating: { rate: 4.8, count: 120 }
    },
    {
        id: "2",
        title: "Minimalist Leather Backpack",
        price: 129.99,
        description: "A sleek and durable leather backpack perfect for daily commutes and weekend adventures. Includes a padded laptop compartment.",
        category: "Fashion",
        brand: "UrbanGear",
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7",
        rating: { rate: 4.5, count: 85 }
    },
    {
        id: "3",
        title: "Smart Kitchen Blender",
        price: 199.99,
        description: "High-performance blender with smart presets for smoothies, soups, and more. Easy to clean and incredibly powerful.",
        category: "Appliances",
        brand: "KitchenPro",
        image: "https://images.unsplash.com/photo-1585515320310-259814833e62?q=80&w=1000&auto=format&fit=crop",
        rating: { rate: 4.2, count: 64 }
    },
    {
        id: "4",
        title: "Mechanical Gaming Keyboard",
        price: 149.99,
        description: "RGB mechanical keyboard with tactile switches for precision gaming. Built with a solid aluminum frame.",
        category: "Electronics",
        brand: "PixelPlay",
        image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=1000&auto=format&fit=crop",
        rating: { rate: 4.7, count: 156 }
    },
    {
        id: "5",
        title: "Eco-Friendly Yoga Mat",
        price: 49.99,
        description: "Sustainable and non-slip yoga mat made from natural rubber. Lightweight and portable.",
        category: "Fitness",
        brand: "GreenMind",
        image: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?q=80&w=1000&auto=format&fit=crop",
        rating: { rate: 4.9, count: 42 }
    },
    {
        id: "6",
        title: "Digital Mirrorless Camera",
        price: 1299.99,
        description: "Capture stunning photos and videos with our latest mirrorless camera. Features 4K recording and advanced autofocus.",
        category: "Electronics",
        brand: "OptiView",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop",
        rating: { rate: 4.6, count: 31 }
    },
    {
        id: "7",
        title: "Organic Cotton Hoodie",
        price: 79.99,
        description: "Soft and breathable hoodie made from 100% organic cotton. A timeless staple for your wardrobe.",
        category: "Fashion",
        brand: "UrbanGear",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop",
        rating: { rate: 4.4, count: 98 }
    },
    {
        id: "8",
        title: "Smart Coffee Maker",
        price: 249.99,
        description: "Brew your perfect cup from your smartphone. Features programmable settings and thermal insulation.",
        category: "Appliances",
        brand: "KitchenPro",
        image: "https://images.unsplash.com/photo-1520970014086-2208d157c9e2?q=80&w=1000&auto=format&fit=crop",
        rating: { rate: 4.3, count: 52 }
    },
    {
        id: "9",
        title: "Ultra-Light Running Shoes",
        price: 119.99,
        description: "Engineered for speed and comfort. These ultra-light shoes provide maximum support and breathability.",
        category: "Fitness",
        brand: "GreenMind",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop",
        rating: { rate: 4.8, count: 210 }
    }
];

export const categories = Array.from(new Set(products.map(p => p.category)));
export const brands = Array.from(new Set(products.map(p => p.brand)));
