"use client";

import React, { useState, useMemo } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { MOCK_PRODUCTS, MOCK_CATEGORIES, MOCK_BRANDS } from "@/data/mockProducts";
import { FilterIcon } from "@/components/ui/Icons";
import { Drawer } from "@/components/ui/Drawer";
import { Button } from "@/components/ui/Button";

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [priceRange, setPriceRange] = useState<string>("all");
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [preorderOnly, setPreorderOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>("featured");
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState<boolean>(false);

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((p) => {
      if (selectedCategory !== "all" && p.categorySlug !== selectedCategory) return false;
      if (selectedBrand !== "all" && (p.brandSlug || p.brand.toLowerCase()) !== selectedBrand) return false;
      if (inStockOnly && !p.inStock) return false;
      if (preorderOnly && !p.isPreorder) return false;

      if (priceRange === "under-5k" && p.price >= 5000) return false;
      if (priceRange === "5k-10k" && (p.price < 5000 || p.price > 10000)) return false;
      if (priceRange === "10k-20k" && (p.price < 10000 || p.price > 20000)) return false;
      if (priceRange === "above-20k" && p.price <= 20000) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "newest") return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [selectedCategory, selectedBrand, priceRange, inStockOnly, preorderOnly, sortBy]);

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedBrand("all");
    setPriceRange("all");
    setInStockOnly(false);
    setPreorderOnly(false);
    setSortBy("featured");
  };

  const activeFilterCount =
    (selectedCategory !== "all" ? 1 : 0) +
    (selectedBrand !== "all" ? 1 : 0) +
    (priceRange !== "all" ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (preorderOnly ? 1 : 0);

  const FilterControls = () => (
    <div className="space-y-6 text-xs">
      <div>
        <h4 className="font-normal uppercase tracking-wider text-[#929A94] mb-3">Categories</h4>
        <div className="space-y-1 font-medium">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`w-full text-left px-3 py-1.5 rounded-md transition-colors ${
              selectedCategory === "all" ? "bg-[#2E6049] text-white font-normal" : "text-[#171B18] hover:bg-[#EBECE7]"
            }`}
          >
            All Categories ({MOCK_PRODUCTS.length})
          </button>
          {MOCK_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`w-full text-left px-3 py-1.5 rounded-md transition-colors flex items-center justify-between ${
                selectedCategory === cat.slug ? "bg-[#2E6049] text-white font-normal" : "text-[#171B18] hover:bg-[#EBECE7]"
              }`}
            >
              <span>{cat.name}</span>
              <span className="opacity-60">{cat.itemCount}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-[#E2E4DE]">
        <h4 className="font-normal uppercase tracking-wider text-[#929A94] mb-3">Brand</h4>
        <div className="space-y-1 font-medium max-h-48 overflow-y-auto pr-1 no-scrollbar">
          <button
            onClick={() => setSelectedBrand("all")}
            className={`w-full text-left px-3 py-1.5 rounded-md transition-colors ${
              selectedBrand === "all" ? "bg-[#2E6049] text-white font-normal" : "text-[#171B18] hover:bg-[#EBECE7]"
            }`}
          >
            All Brands
          </button>
          {MOCK_BRANDS.map((b) => (
            <button
              key={b.id}
              onClick={() => setSelectedBrand(b.slug)}
              className={`w-full text-left px-3 py-1.5 rounded-md transition-colors ${
                selectedBrand === b.slug ? "bg-[#2E6049] text-white font-normal" : "text-[#171B18] hover:bg-[#EBECE7]"
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-[#E2E4DE]">
        <h4 className="font-normal uppercase tracking-wider text-[#929A94] mb-3">Price Range</h4>
        <div className="space-y-1 font-medium">
          {[
            { id: "all", label: "All Prices" },
            { id: "under-5k", label: "Under Rs. 5,000" },
            { id: "5k-10k", label: "Rs. 5,000 – Rs. 10,000" },
            { id: "10k-20k", label: "Rs. 10,000 – Rs. 20,000" },
            { id: "above-20k", label: "Above Rs. 20,000" },
          ].map((pr) => (
            <button
              key={pr.id}
              onClick={() => setPriceRange(pr.id)}
              className={`w-full text-left px-3 py-1.5 rounded-md transition-colors ${
                priceRange === pr.id ? "bg-[#2E6049] text-white font-normal" : "text-[#171B18] hover:bg-[#EBECE7]"
              }`}
            >
              {pr.label}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-[#E2E4DE]">
        <h4 className="font-normal uppercase tracking-wider text-[#929A94] mb-3">Availability</h4>
        <div className="space-y-2 text-xs">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="rounded text-[#2E6049] focus:ring-[#2E6049]"
            />
            <span className="text-[#171B18]">In Stock Only</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={preorderOnly}
              onChange={(e) => setPreorderOnly(e.target.checked)}
              className="rounded text-[#2E6049] focus:ring-[#2E6049]"
            />
            <span className="text-[#171B18]">Pre-Order Only</span>
          </label>
        </div>
      </div>

      {activeFilterCount > 0 && (
        <Button onClick={resetFilters} variant="outline" size="sm" className="w-full text-xs">
          Clear All Filters ({activeFilterCount})
        </Button>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-medium text-[#171B18]">All Electronics Catalog</h1>
        <p className="text-sm text-[#667069]">
          Browse verified fast chargers, earbuds, smartwatches, power banks & computer accessories.
        </p>
      </div>

      <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-white">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsFilterDrawerOpen(true)}
            className="lg:hidden flex items-center gap-2 px-3 py-2 rounded-lg bg-[#EBECE7] text-xs font-medium text-[#171B18]"
          >
            <FilterIcon size={14} />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-[#2E6049] text-white text-[10px] flex items-center justify-center font-normal">
                {activeFilterCount}
              </span>
            )}
          </button>

          <span className="text-xs font-medium text-[#667069]">
            Showing <strong className="text-[#171B18]">{filteredProducts.length}</strong> Products
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-xs font-medium text-[#667069]">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-[#EBECE7] text-xs font-medium text-[#171B18] rounded-lg px-3 py-2 border-none outline-none cursor-pointer"
          >
            <option value="featured">Featured First</option>
            <option value="newest">New Arrivals</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="hidden lg:block p-5 rounded-xl bg-white h-fit">
          <FilterControls />
        </aside>

        <main className="lg:col-span-3 space-y-6">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl p-6 space-y-3">
              <p className="text-[#667069] text-sm">No electronics matched your filter criteria.</p>
              <Button onClick={resetFilters} size="sm">Reset Filters</Button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>

      <Drawer
        isOpen={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
        title="Filter Electronics"
        position="bottom"
      >
        <div className="p-2">
          <FilterControls />
          <Button onClick={() => setIsFilterDrawerOpen(false)} className="w-full mt-6 py-3 font-medium">
            Apply Filters ({filteredProducts.length} Results)
          </Button>
        </div>
      </Drawer>
    </div>
  );
}
