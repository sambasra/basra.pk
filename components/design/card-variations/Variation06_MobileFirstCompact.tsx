"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { useShop } from "@/lib/context/ShopContext";
import { useToast } from "@/components/ui/Toast";
import { FavouriteIcon, StarIcon, ShoppingBag01Icon } from "@/components/ui/Icons";
import { clsx } from "clsx";

export const Variation06_MobileFirstCompact: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const { showToast } = useToast();
  const isWishlisted = isInWishlist(product.id);

  return (
    <div className="group relative flex flex-col h-full bg-white rounded-xl p-3 space-y-2 border border-[#EAEAEA]">
      {/* Aspect Ratio 1:1 Image Pod */}
      <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-[#F6F6F6] p-2">
        <Image
          src={product.images[0]}
          alt={product.title}
          fill
          className="object-contain p-2 group-hover:scale-[1.02] transition-transform duration-200"
          unoptimized
        />

        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product);
            showToast(isWishlisted ? "Removed from wishlist" : "Saved to wishlist", "info");
          }}
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white text-[#666666] hover:text-[#E5484D] transition-colors flex items-center justify-center shadow-xs"
        >
          <FavouriteIcon size={16} className={clsx(isWishlisted && "fill-[#E5484D] text-[#E5484D]")} />
        </button>

        {/* Stock Status Indicator Dot Badge */}
        <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-full text-[11px] font-medium text-[#2F9E44]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2F9E44]" />
          <span>In Stock</span>
        </div>
      </div>

      {/* Info Pod */}
      <div className="flex flex-col flex-1 space-y-1">
        <div className="flex items-center justify-between text-xs font-normal text-[#666666]">
          <span className="font-medium text-[#FF5533] uppercase tracking-wider">{product.brand}</span>
          <div className="flex items-center gap-0.5">
            <StarIcon size={13} />
            <span className="text-[#181818] font-medium">{product.rating}</span>
          </div>
        </div>

        <Link href={`/products/${product.slug}`}>
          <h3 className="text-[15px] font-normal text-[#181818] line-clamp-2 leading-snug group-hover:text-[#FF5533] transition-colors">
            {product.title}
          </h3>
        </Link>

        {/* Prominent 20px Mobile Price & Full Touch Button */}
        <div className="pt-2 mt-auto space-y-2">
          <div className="flex items-baseline gap-1.5">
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
            className="w-full h-11 rounded-xl bg-[#FF5533] hover:bg-[#FF6647] active:bg-[#2888CA] text-white text-sm font-medium flex items-center justify-center gap-1.5 transition-colors"
          >
            <ShoppingBag01Icon size={16} />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};
