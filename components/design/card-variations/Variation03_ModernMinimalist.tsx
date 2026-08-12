"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { useShop } from "@/lib/context/ShopContext";
import { useToast } from "@/components/ui/Toast";
import { FavouriteIcon, StarIcon } from "@/components/ui/Icons";
import { clsx } from "clsx";

export const Variation03_ModernMinimalist: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const { showToast } = useToast();
  const isWishlisted = isInWishlist(product.id);

  return (
    <div className="group relative flex flex-col h-full bg-white space-y-3">
      {/* Frameless Neutral Image Pod */}
      <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[#F6F6F6] p-4">
        <Image
          src={product.images[0]}
          alt={product.title}
          fill
          className="object-contain p-4 group-hover:scale-[1.02] transition-transform duration-200"
          unoptimized
        />

        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product);
            showToast(isWishlisted ? "Removed from wishlist" : "Saved to wishlist", "info");
          }}
          className="absolute top-3 right-3 p-2 rounded-full bg-white text-[#666666] hover:text-[#E5484D] transition-colors shadow-xs"
        >
          <FavouriteIcon size={18} className={clsx(isWishlisted && "fill-[#E5484D] text-[#E5484D]")} />
        </button>
      </div>

      {/* Clean Info Stack */}
      <div className="flex flex-col flex-1 space-y-1.5 px-1">
        <div className="flex items-center justify-between text-xs font-normal text-[#666666]">
          <span className="font-medium text-[#FF5533] uppercase tracking-wider">{product.brand}</span>
          <div className="flex items-center gap-1">
            <StarIcon size={14} />
            <span className="text-[#181818] font-medium">{product.rating}</span>
          </div>
        </div>

        <Link href={`/products/${product.slug}`}>
          <h3 className="text-base font-normal text-[#181818] line-clamp-2 leading-relaxed group-hover:text-[#FF5533] transition-colors">
            {product.title}
          </h3>
        </Link>

        {/* Prominent Price & Clean Action */}
        <div className="pt-2 mt-auto flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-medium text-[#181818]">Rs. {product.price.toLocaleString()}</span>
            {product.oldPrice && product.oldPrice > product.price && (
              <span className="text-sm text-[#999999] line-through font-normal">Rs. {product.oldPrice.toLocaleString()}</span>
            )}
          </div>

          <button
            onClick={() => {
              addToCart(product);
              showToast(`Added "${product.title}" to cart`, "success");
            }}
            className="text-sm font-medium text-[#FF5533] hover:underline cursor-pointer"
          >
            + Add
          </button>
        </div>
      </div>
    </div>
  );
};
