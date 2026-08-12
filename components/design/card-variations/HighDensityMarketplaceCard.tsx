"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { useShop } from "@/lib/context/ShopContext";
import { useToast } from "@/components/ui/Toast";
import {
  FavouriteIcon,
  StarIcon,
  Add01Icon,
  TruckDeliveryIcon,
} from "@/components/ui/Icons";
import { clsx } from "clsx";

export const HighDensityMarketplaceCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const { showToast } = useToast();

  const isWishlisted = isInWishlist(product.id);

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    showToast(isWishlisted ? "Removed from wishlist" : "Saved to wishlist", "info");
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.variants?.[0], 1);
    showToast(`Added "${product.title}" to cart`, "success");
  };

  const soldCount = (product.reviewCount * 3 + 45).toLocaleString();

  return (
    <div className="group relative flex flex-col h-full bg-white rounded-lg p-2.5 transition-colors duration-150 border border-[#EAEAEA]">
      {/* Top Image Box with Floating Badges */}
      <div className="relative w-full aspect-square mb-2 rounded-md overflow-hidden bg-[#F6F6F6]">
        <Image
          src={product.images[0]}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 50vw, 25vw"
          className="object-contain p-2 group-hover:scale-[1.03] transition-transform duration-200"
          unoptimized
        />

        {/* Discount Tag */}
        {product.discountPercentage && product.discountPercentage > 0 && (
          <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#FF5533] text-white text-sm font-medium">
            {product.discountPercentage}% OFF
          </span>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className="absolute top-2 right-2 p-1.5 rounded-full bg-white/90 text-[#666666] hover:text-[#E5484D] transition-colors"
          aria-label="Wishlist"
        >
          <FavouriteIcon
            size={16}
            className={clsx(isWishlisted && "fill-[#E5484D] text-[#E5484D]")}
          />
        </button>
      </div>

      {/* Info Body */}
      <div className="flex flex-col flex-1 space-y-1.5">
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-base font-normal text-[#181818] line-clamp-2 leading-snug group-hover:text-[#FF5533] transition-colors">
            {product.title}
          </h3>
        </Link>

        {/* Dense Sales & Rating Row */}
        <div className="flex items-center justify-between text-sm text-[#666666] font-normal">
          <div className="flex items-center gap-1">
            <StarIcon size={14} />
            <span className="text-[#181818] font-medium">{product.rating}</span>
          </div>
          <span>{soldCount} sold</span>
        </div>

        {/* Delivery Indicator */}
        <div className="flex items-center gap-1.5 text-sm text-[#2F9E44] font-medium pt-0.5">
          <TruckDeliveryIcon size={14} className="text-[#66E065]" />
          <span>Free delivery</span>
        </div>

        {/* Price & Quick Add Row */}
        <div className="pt-2 mt-auto flex items-end justify-between">
          <div>
            <div className="text-xl font-medium text-[#181818]">
              Rs. {product.price.toLocaleString()}
            </div>
            {product.oldPrice && product.oldPrice > product.price && (
              <div className="text-sm text-[#999999] line-through font-normal">
                Rs. {product.oldPrice.toLocaleString()}
              </div>
            )}
          </div>

          <button
            onClick={handleQuickAdd}
            className="w-10 h-10 rounded-full bg-[#181818] hover:bg-[#FF5533] text-white flex items-center justify-center transition-colors shadow-xs"
            aria-label="Quick Add"
          >
            <Add01Icon size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
