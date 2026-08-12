"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { useShop } from "@/lib/context/ShopContext";
import { useToast } from "@/components/ui/Toast";
import {
  FavouriteIcon,
  StarIcon,
  Add01Icon,
  Remove01Icon,
  ShoppingBag01Icon,
} from "@/components/ui/Icons";
import { clsx } from "clsx";

export const MobileAppFirstCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const { showToast } = useToast();
  const [qty, setQty] = useState(1);

  const isWishlisted = isInWishlist(product.id);

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    showToast(isWishlisted ? "Removed from wishlist" : "Saved to wishlist", "info");
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.variants?.[0], qty);
    showToast(`Added ${qty}x "${product.title}" to cart`, "success");
  };

  return (
    <div className="group relative flex flex-col h-full bg-[#F6F6F6] rounded-2xl p-3 space-y-2.5 transition-all">
      {/* Top Touch Image Box */}
      <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-white">
        <Image
          src={product.images[0]}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 50vw, 25vw"
          className="object-contain p-3 group-hover:scale-[1.02] transition-transform duration-200"
          unoptimized
        />

        {/* Floating Heart Button */}
        <button
          onClick={handleWishlist}
          className="absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-white/90 shadow-xs flex items-center justify-center text-[#666666] hover:text-[#E5484D] transition-colors"
          aria-label="Wishlist"
        >
          <FavouriteIcon
            size={18}
            className={clsx(isWishlisted && "fill-[#E5484D] text-[#E5484D]")}
          />
        </button>
      </div>

      {/* Info Hierarchy */}
      <div className="flex flex-col flex-1 space-y-1">
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-base font-normal text-[#181818] line-clamp-2 leading-snug">
            {product.title}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 text-sm font-normal text-[#666666]">
          <StarIcon size={14} />
          <span className="text-[#181818] font-medium">{product.rating}</span>
        </div>

        {/* Price Row */}
        <div className="pt-1">
          <span className="text-xl font-medium text-[#181818]">
            Rs. {product.price.toLocaleString()}
          </span>
        </div>

        {/* App Touch Action Row with Quantity Selector */}
        <div className="pt-2 mt-auto flex items-center justify-between gap-2">
          <div className="flex items-center rounded-lg bg-white p-1 border border-[#EAEAEA]">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setQty((prev) => Math.max(1, prev - 1));
              }}
              className="w-7 h-7 flex items-center justify-center text-[#181818] hover:bg-[#F6F6F6] rounded"
            >
              <Remove01Icon size={14} />
            </button>
            <span className="w-6 text-center text-sm font-medium text-[#181818]">{qty}</span>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setQty((prev) => prev + 1);
              }}
              className="w-7 h-7 flex items-center justify-center text-[#181818] hover:bg-[#F6F6F6] rounded"
            >
              <Add01Icon size={14} />
            </button>
          </div>

          <button
            onClick={handleAddToCart}
            className="flex-1 h-[38px] rounded-lg bg-[#FF5533] active:bg-[#FF6647] text-white text-sm font-medium flex items-center justify-center gap-1.5 transition-colors"
          >
            <ShoppingBag01Icon size={16} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};
