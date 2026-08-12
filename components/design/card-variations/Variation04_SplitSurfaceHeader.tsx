"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { useShop } from "@/lib/context/ShopContext";
import { useToast } from "@/components/ui/Toast";
import { FavouriteIcon, StarIcon, ShoppingBag01Icon } from "@/components/ui/Icons";
import { clsx } from "clsx";

export const Variation04_SplitSurfaceHeader: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const { showToast } = useToast();
  const isWishlisted = isInWishlist(product.id);

  return (
    <div className="group relative flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-[#EAEAEA] transition-colors">
      {/* Top Half Surface Pod #F6F6F6 */}
      <div className="relative w-full aspect-square bg-[#F6F6F6] p-4 flex items-center justify-center">
        <Image
          src={product.images[0]}
          alt={product.title}
          fill
          className="object-contain p-4 group-hover:scale-[1.02] transition-transform duration-200"
          unoptimized
        />

        {product.discountPercentage && (
          <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#181818] text-white text-xs font-medium">
            SAVE {product.discountPercentage}%
          </span>
        )}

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

      {/* Bottom Half Info Pod #FFFFFF */}
      <div className="p-4 flex flex-col flex-1 space-y-2">
        <div className="flex items-center justify-between text-xs font-normal text-[#666666]">
          <span className="font-medium text-[#FF5533] uppercase tracking-wider">{product.brand}</span>
          <div className="flex items-center gap-1">
            <StarIcon size={14} />
            <span className="text-[#181818] font-medium">{product.rating}</span>
          </div>
        </div>

        <Link href={`/products/${product.slug}`}>
          <h3 className="text-[15px] font-normal text-[#181818] line-clamp-2 leading-snug group-hover:text-[#FF5533] transition-colors">
            {product.title}
          </h3>
        </Link>

        <div className="pt-1 mt-auto space-y-3">
          <div className="flex items-baseline gap-2">
            <span className="text-22px font-medium text-[#181818]">Rs. {product.price.toLocaleString()}</span>
            {product.oldPrice && product.oldPrice > product.price && (
              <span className="text-xs text-[#999999] line-through font-normal">Rs. {product.oldPrice.toLocaleString()}</span>
            )}
          </div>

          <button
            onClick={() => {
              addToCart(product);
              showToast(`Added "${product.title}" to cart`, "success");
            }}
            className="w-full h-10 rounded-xl bg-[#FF5533] hover:bg-[#FF6647] text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors"
          >
            <ShoppingBag01Icon size={16} />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};
