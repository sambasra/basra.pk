"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { useShop } from "@/lib/context/ShopContext";
import { useToast } from "@/components/ui/Toast";
import { FavouriteIcon, StarIcon, Add01Icon, Remove01Icon, ShoppingBag01Icon } from "@/components/ui/Icons";
import { clsx } from "clsx";

export const Variation05_WarmSandSectionCanvas: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const { showToast } = useToast();
  const [qty, setQty] = useState(1);
  const isWishlisted = isInWishlist(product.id);

  return (
    <div className="group relative flex flex-col h-full bg-white rounded-2xl p-3.5 space-y-3 border border-[#E5DAC8]">
      {/* Soft Sand Image Pod Container */}
      <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#FAF7F2] p-2 border border-[#E5DAC8]">
        <Image
          src={product.images[0]}
          alt={product.title}
          fill
          className="object-contain p-3 group-hover:scale-[1.02] transition-transform duration-200"
          unoptimized
        />

        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product);
            showToast(isWishlisted ? "Removed from wishlist" : "Saved to wishlist", "info");
          }}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white text-[#666666] hover:text-[#E5484D] transition-colors flex items-center justify-center border border-[#EAEAEA]"
        >
          <FavouriteIcon size={16} className={clsx(isWishlisted && "fill-[#E5484D] text-[#E5484D]")} />
        </button>

        {product.discountPercentage && (
          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-[#181818] text-white text-xs font-medium">
            -{product.discountPercentage}%
          </span>
        )}
      </div>

      {/* Info Body */}
      <div className="flex flex-col flex-1 space-y-1.5">
        <span className="text-xs font-medium text-[#FF5533] uppercase tracking-wider">{product.brand}</span>
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-base font-normal text-[#181818] line-clamp-2 leading-snug group-hover:text-[#FF5533] transition-colors">
            {product.title}
          </h3>
        </Link>

        <div className="flex items-center gap-1.5 text-sm font-normal text-[#666666]">
          <StarIcon size={14} />
          <span className="text-[#181818] font-medium">{product.rating}</span>
          <span className="text-[#999999]">({product.reviewCount})</span>
        </div>

        {/* Price Hierarchy */}
        <div className="pt-1 flex items-baseline gap-2">
          <span className="text-22px font-medium text-[#181818]">Rs. {product.price.toLocaleString()}</span>
          {product.oldPrice && product.oldPrice > product.price && (
            <span className="text-sm text-[#999999] line-through font-normal">Rs. {product.oldPrice.toLocaleString()}</span>
          )}
        </div>

        {/* Actions */}
        <div className="pt-2 mt-auto flex items-center gap-2">
          <div className="flex items-center rounded-lg bg-[#FAF7F2] p-1 border border-[#E5DAC8]">
            <button
              onClick={() => setQty((prev) => Math.max(1, prev - 1))}
              className="w-7 h-7 flex items-center justify-center text-[#181818] hover:bg-white rounded"
            >
              <Remove01Icon size={14} />
            </button>
            <span className="w-6 text-center text-sm font-medium text-[#181818]">{qty}</span>
            <button
              onClick={() => setQty((prev) => prev + 1)}
              className="w-7 h-7 flex items-center justify-center text-[#181818] hover:bg-white rounded"
            >
              <Add01Icon size={14} />
            </button>
          </div>
          <button
            onClick={() => {
              addToCart(product, undefined, qty);
              showToast(`Added ${qty}x to cart`, "success");
            }}
            className="flex-1 h-[38px] rounded-lg bg-[#FF5533] hover:bg-[#FF6647] text-white text-sm font-medium flex items-center justify-center gap-1.5 transition-colors"
          >
            <ShoppingBag01Icon size={16} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};
