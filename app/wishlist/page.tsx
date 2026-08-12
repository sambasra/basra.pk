"use client";

import React from "react";
import Link from "next/link";
import { useShop } from "@/lib/context/ShopContext";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";

export default function WishlistPage() {
  const { wishlist, clearWishlist } = useShop();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium text-[#171B18]">Saved Electronics (Wishlist)</h1>
          <p className="text-sm text-[#667069]">
            Products you have saved to your personal shopping list.
          </p>
        </div>

        {wishlist.length > 0 && (
          <Button onClick={clearWishlist} variant="ghost" size="sm" className="text-xs text-[#C94B4B]">
            Clear Wishlist
          </Button>
        )}
      </div>

      {wishlist.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl p-6 space-y-3">
          <p className="text-[#667069] text-base font-medium">Your wishlist is currently empty.</p>
          <p className="text-xs text-[#929A94]">Tap the heart icon on any product to save it for later.</p>
          <Link href="/products">
            <Button size="sm">Explore Products</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
