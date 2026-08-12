"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useShop } from "@/lib/context/ShopContext";
import { Button } from "@/components/ui/Button";
import { Cancel01Icon, StarIcon, ShoppingBag01Icon } from "@/components/ui/Icons";

export default function ComparePage() {
  const { compare, toggleCompare, clearCompare, addToCart } = useShop();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium text-[#171B18]">Product Comparison</h1>
          <p className="text-sm text-[#667069]">
            Side-by-side technical specification comparison (max 4 products).
          </p>
        </div>

        {compare.length > 0 && (
          <Button onClick={clearCompare} variant="ghost" size="sm" className="text-xs text-[#C94B4B]">
            Clear Matrix
          </Button>
        )}
      </div>

      {compare.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl p-6 space-y-3">
          <p className="text-[#667069] text-base font-medium">Your comparison matrix is empty.</p>
          <p className="text-xs text-[#929A94]">Click "Add to Compare" on any product detail page to compare specs.</p>
          <Link href="/products">
            <Button size="sm">Explore Catalog</Button>
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto no-scrollbar bg-white rounded-xl">
          <table className="w-full min-w-[700px] border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E2E4DE]">
                <th className="p-4 text-left font-normal text-[#929A94] w-48">Product Detail</th>
                {compare.map((p) => (
                  <th key={p.id} className="p-4 text-left w-64 align-top">
                    <div className="relative space-y-2">
                      <button
                        onClick={() => toggleCompare(p)}
                        className="absolute -top-1 -right-1 p-1 rounded-full bg-[#EBECE7] text-[#667069] hover:text-[#C94B4B]"
                        aria-label="Remove from compare"
                      >
                        <Cancel01Icon size={14} />
                      </button>
                      <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-[#F5F6F2]">
                        <Image src={p.images[0]} alt={p.title} fill className="object-cover" unoptimized />
                      </div>
                      <span className="text-[10px] uppercase font-normal text-[#2E6049] block">{p.brand}</span>
                      <h4 className="font-normal text-xs text-[#171B18] line-clamp-2">{p.title}</h4>
                      <div className="text-base font-medium text-[#171B18]">Rs. {p.price.toLocaleString()}</div>
                      <Button
                        onClick={() => addToCart(p, p.variants?.[0], 1)}
                        size="sm"
                        className="w-full text-xs font-medium py-1.5"
                      >
                        <ShoppingBag01Icon size={14} className="mr-1" /> Add to Cart
                      </Button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E4DE]">
              <tr>
                <td className="p-4 font-normal text-[#667069]">Rating</td>
                {compare.map((p) => (
                  <td key={p.id} className="p-4 font-medium text-[#B57A32]">
                    ★ {p.rating} ({p.reviewCount} reviews)
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-normal text-[#667069]">Stock Status</td>
                {compare.map((p) => (
                  <td key={p.id} className="p-4">
                    <span className={p.inStock ? "text-[#337A55] font-normal" : "text-[#B57A32] font-normal"}>
                      {p.inStock ? "In Stock" : "Pre-Order"}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-normal text-[#667069]">Model / SKU</td>
                {compare.map((p) => (
                  <td key={p.id} className="p-4 text-[#171B18]">
                    {p.model || p.sku || "N/A"}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-normal text-[#667069]">Warranty</td>
                {compare.map((p) => (
                  <td key={p.id} className="p-4 text-[#171B18]">
                    {p.warranty || "6 Months Warranty"}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-normal text-[#667069]">Overview</td>
                {compare.map((p) => (
                  <td key={p.id} className="p-4 text-[#667069] leading-relaxed">
                    {p.shortDescription}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
