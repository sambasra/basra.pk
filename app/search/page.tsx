"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { SearchInput } from "@/components/ui/SearchInput";
import { ProductCard } from "@/components/product/ProductCard";
import { MOCK_PRODUCTS } from "@/data/mockProducts";
import { Product } from "@/types";

// Dynamic Synonym Map for discoverability
const SYNONYM_MAP: Record<string, string[]> = {
  "phone cooler": ["cooling fan", "mobile cooler", "radiator", "piva", "memo", "semiconductor"],
  "mobile cooler": ["cooling fan", "phone cooler", "radiator", "piva", "memo"],
  "gaming cooler": ["cooling fan", "phone cooler", "radiator", "piva x30", "memo cx10"],
  "cooler iphone": ["cooling fan", "magsafe", "memo cx10", "piva x30"],
  "earbuds": ["tws", "wireless earbuds", "dominator", "warrior", "snap", "mashion", "dynasty"],
  "headphone": ["p9", "bluetooth headphone", "over ear"],
  "handsfree": ["r27", "r15", "r29", "007", "r9", "r5", "type c handsfree"],
  "power bank": ["jcell", "20000mah", "10000mah", "j156", "j102", "battery bank"],
  "charger cable": ["100w", "type c to type c", "lynix pro", "3 in 1 cable", "smash cable"]
};

function matchProductWithSynonyms(product: Product, searchQuery: string): boolean {
  if (!searchQuery.trim()) return true;

  const q = searchQuery.toLowerCase().trim();

  // Direct string matches
  if (product.title.toLowerCase().includes(q)) return true;
  if (product.brand.toLowerCase().includes(q)) return true;
  if (product.category.toLowerCase().includes(q)) return true;
  if (product.shortDescription.toLowerCase().includes(q)) return true;
  if (product.sku && product.sku.toLowerCase().includes(q)) return true;
  if (product.modelNumber && product.modelNumber.toLowerCase().includes(q)) return true;
  if (product.model && product.model.toLowerCase().includes(q)) return true;

  // Search Keywords & Tags
  if (product.searchKeywords?.some((kw) => kw.toLowerCase().includes(q))) return true;
  if (product.tags?.some((tag) => tag.toLowerCase().includes(q))) return true;

  // Specs & Attributes
  if (product.specs && Object.values(product.specs).some((val) => val.toLowerCase().includes(q))) return true;

  // Check Synonym Expansion
  for (const [key, synonyms] of Object.entries(SYNONYM_MAP)) {
    if (q.includes(key) || key.includes(q)) {
      if (synonyms.some((syn) =>
        product.title.toLowerCase().includes(syn) ||
        product.category.toLowerCase().includes(syn) ||
        product.searchKeywords?.some((kw) => kw.toLowerCase().includes(syn))
      )) {
        return true;
      }
    }
  }

  return false;
}

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams?.get("q") || "";
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    if (initialQuery) setQuery(initialQuery);
  }, [initialQuery]);

  const filteredProducts = query.trim()
    ? MOCK_PRODUCTS.filter((p) => matchProductWithSynonyms(p, query))
    : MOCK_PRODUCTS;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-medium text-[#181818] mb-4">Search Catalog</h1>
        <SearchInput
          value={query}
          placeholder="Search products, brands (Ronin, MEMO, Piva, JCell) or specs..."
          onSearch={(q) => setQuery(q)}
          autoFocus
        />
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-normal text-[#666666]">Popular Searches:</span>
        {["phone cooler", "Ronin Handsfree", "Earbuds", "P9 Headphone", "Power Bank", "Type-C Cable"].map((tag) => (
          <button
            key={tag}
            onClick={() => setQuery(tag)}
            className="px-3 py-1 rounded-xl bg-white border border-[#EAEAEA] hover:border-[#181818] font-medium text-[#181818] transition-colors"
          >
            {tag}
          </button>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xs font-medium text-[#666666]">
            {query ? `Search results for "${query}" (${filteredProducts.length})` : `All Products (${filteredProducts.length})`}
          </h2>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-[#EAEAEA] p-6 space-y-2">
            <p className="text-base text-[#181818] font-medium">No products found matching "{query}".</p>
            <p className="text-xs text-[#666666]">Try searching for broader terms like "cooler", "earbuds", or "cable".</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-[#666666]">Loading search...</div>}>
      <SearchContent />
    </Suspense>
  );
}
