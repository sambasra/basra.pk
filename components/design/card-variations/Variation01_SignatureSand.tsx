"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { useShop } from "@/lib/context/ShopContext";
import { useToast } from "@/components/ui/Toast";
import { FavouriteIcon, StarIcon, Add01Icon, Remove01Icon, ShoppingBag01Icon } from "@/components/ui/Icons";
import { clsx } from "clsx";

export const Variation01_SignatureSand: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const { showToast } = useToast();
  const [qty, setQty] = useState(1);
  const isWishlisted = isInWishlist(product.id);

  return (
    <div className="group relative flex flex-col h-full bg-[#F3ECE0] rounded-2xl p-3.5 space-y-3 transition-colors border border-[#E5DAC8]">
      {/* Elevated Soft White Image Pod */}
      <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#FFFDF9] p-2 border border-[#E3D7C5]">
        <Image
          src={product.images[0]}
          alt={product.title}
          fill
          className="object-contain p-3 group-hover:scale-[1.02] transition-transform duration-200"
          unoptimized
        />

        {product.discountPercentage && (
          <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white text-[#FF5533] text-xs font-medium border border-[#EAEAEA]">
            {product.discountPercentage}% OFF
          </span>
        )}

        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product);
            showToast(isWishlisted ? "Removed from wishlist" : "Saved to wishlist", "info");
          }}
          className="absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-[#F3ECE0] text-[#666666] hover:text-[#E5484D] transition-colors flex items-center justify-center border border-[#DFD3C0]"
        >
          <FavouriteIcon size={18} className={clsx(isWishlisted && "fill-[#E5484D] text-[#E5484D]")} />
        </button>
      </div>

      {/* Info Body */}
      <div className="flex flex-col flex-1 space-y-1.5">
        <span className="text-xs font-medium text-[#FF5533] uppercase tracking-wider">{product.brand}</span>
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-[15px] font-normal text-[#181818] line-clamp-2 leading-snug group-hover:text-[#FF5533] transition-colors">
            {product.title}
          </h3>
        </Link>

        <div className="flex items-center gap-1.5 text-sm font-normal text-[#666666]">
          <StarIcon size={15} />
          <span className="text-[#181818] font-medium">{product.rating}</span>
          <span className="text-[#999999]">({product.reviewCount})</span>
        </div>

        {/* Price Hierarchy (Price prominent 22px) */}
        <div className="pt-1 flex items-baseline gap-2">
          <span className="text-22px sm:text-2xl font-medium text-[#181818]">Rs. {product.price.toLocaleString()}</span>
          {product.oldPrice && product.oldPrice > product.price && (
            <span className="text-sm text-[#999999] line-through font-normal">Rs. {product.oldPrice.toLocaleString()}</span>
          )}
        </div>

        {/* Actions */}
        <div className="pt-2 mt-auto flex items-center gap-2">
          <div className="flex items-center rounded-lg bg-[#FFFDF9] p-1 border border-[#E1D4C2]">
            <button
              onClick={() => setQty((prev) => Math.max(1, prev - 1))}
              className="w-7 h-7 flex items-center justify-center text-[#181818] hover:bg-[#F3ECE0] rounded"
            >
              <Remove01Icon size={14} />
            </button>
            <span className="w-6 text-center text-sm font-medium text-[#181818]">{qty}</span>
            <button
              onClick={() => setQty((prev) => prev + 1)}
              className="w-7 h-7 flex items-center justify-center text-[#181818] hover:bg-[#F3ECE0] rounded"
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
