"use client";

import { products } from "@/data/products";
import { Sidebar } from "@/components/shop/Sidebar";
import { ProductCard } from "@/components/shop/ProductCard";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { SearchX } from "lucide-react";

const ProductList = () => {
  const searchParams = useSearchParams();

  const category = searchParams.get("category") || "all";
  const minPrice = Number(searchParams.get("minPrice")) || 0;
  const maxPrice = Number(searchParams.get("maxPrice")) || 2000;
  const search = searchParams.get("search") || "";

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCategory = category === "all" || p.category === category;
      const matchPrice = p.price >= minPrice && p.price <= maxPrice;
      const matchSearch =
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.brand.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase());

      return matchCategory && matchPrice && matchSearch;
    });
  }, [category, minPrice, maxPrice, search]);

  return (
    <div className="flex flex-col gap-6">
      {/* Search Result Info */}
      {(search || category !== "all") && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Showing <span className="font-semibold text-black">{filteredProducts.length}</span> products
            {search && <> for "<span className="font-semibold text-black">{search}</span>"</>}
            {category !== "all" && <> in <span className="font-semibold text-black">{category}</span></>}
          </p>
        </div>
      )}

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
            <SearchX className="text-gray-400" size={32} />
          </div>
          <h3 className="text-xl font-bold mb-2">No products found</h3>
          <p className="text-gray-500 max-w-xs">
            Try adjusting your filters or search query to find what you're looking for.
          </p>
        </div>
      )}
    </div>
  );
};

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row gap-8 lg:gap-12">
        <aside className="w-full sm:w-64 flex-shrink-0">
          <Suspense fallback={<div className="h-96 bg-gray-50 rounded-2xl animate-pulse" />}>
            <Sidebar />
          </Suspense>
        </aside>

        <main className="flex-1">
          <Suspense fallback={<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-[4/5] bg-gray-50 rounded-2xl animate-pulse" />
            ))}
          </div>}>
            <ProductList />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
