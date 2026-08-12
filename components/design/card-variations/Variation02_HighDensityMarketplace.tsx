"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { useShop } from "@/lib/context/ShopContext";
import { useToast } from "@/components/ui/Toast";
import { FavouriteIcon, StarIcon, Add01Icon } from "@/components/ui/Icons";
import { clsx } from "clsx";

export const Variation02_HighDensityMarketplace: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const { showToast } = useToast();
  const isWishlisted = isInWishlist(product.id);

  return (
    <div className="group relative flex flex-col h-full bg-white rounded-xl p-3 space-y-2 border border-[#EAEAEA] transition-colors">
      {/* Neutral #F6F6F6 Image Pod */}
      <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-[#F6F6F6] p-2">
        <Image
          src={product.images[0]}
          alt={product.title}
          fill
          className="object-contain p-3 group-hover:scale-[1.02] transition-transform duration-200"
          unoptimized
        />

        {/* Top-Right Wishlist Icon */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product);
            showToast(isWishlisted ? "Removed from wishlist" : "Saved to wishlist", "info");
          }}
          className="absolute top-2 right-2 p-1.5 rounded-full bg-white/90 text-[#666666] hover:text-[#E5484D] transition-colors shadow-xs"
        >
          <FavouriteIcon size={16} className={clsx(isWishlisted && "fill-[#E5484D] text-[#E5484D]")} />
        </button>

        {product.discountPercentage && (
          <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-[#181818] text-white text-[11px] font-medium">
            {product.discountPercentage}% OFF
          </span>
        )}
      </div>

      {/* Info Column */}
      <div className="flex flex-col flex-1 space-y-1">
        <span className="text-xs font-medium text-[#666666] uppercase">{product.brand}</span>
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-[15px] font-normal text-[#181818] line-clamp-2 leading-snug group-hover:text-[#FF5533] transition-colors">
            {product.title}
          </h3>
        </Link>

        <div className="flex items-center gap-1 text-sm font-normal text-[#666666] pt-0.5">
          <StarIcon size={14} />
          <span className="text-[#181818] font-medium">{product.rating}</span>
          <span className="text-[#999999]">({product.reviewCount})</span>
        </div>

        {/* Prominent Price Row */}
        <div className="pt-1.5 mt-auto flex items-center justify-between gap-1">
          <div className="flex flex-col">
            <span className="text-xl font-medium text-[#181818]">Rs. {product.price.toLocaleString()}</span>
            {product.oldPrice && product.oldPrice > product.price && (
              <span className="text-xs text-[#999999] line-through font-normal">Rs. {product.oldPrice.toLocaleString()}</span>
            )}
          </div>

          <button
            onClick={() => {
              addToCart(product);
              showToast(`Added "${product.title}" to cart`, "success");
            }}
            className="h-9 px-3 rounded-lg bg-[#FF5533] hover:bg-[#FF6647] text-white text-xs font-medium flex items-center gap-1 transition-colors"
          >
            <Add01Icon size={16} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};
