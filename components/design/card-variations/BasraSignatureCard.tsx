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
  ShoppingBag01Icon,
  CompareIcon,
} from "@/components/ui/Icons";
import { clsx } from "clsx";

export const BasraSignatureCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist, toggleCompare, isInCompare } = useShop();
  const { showToast } = useToast();

  const isWishlisted = isInWishlist(product.id);
  const isCompared = isInCompare(product.id);

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    showToast(isWishlisted ? "Removed from wishlist" : "Saved to wishlist", "info");
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.variants?.[0], 1);
    showToast(`Added "${product.title}" to cart`, "success");
  };

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleCompare(product);
  };

  return (
    <div className="group relative flex flex-col h-full bg-white rounded-xl p-3 space-y-3 transition-colors">
      {/* Signature Image Surface */}
      <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#F6F6F6]">
        <Link href={`/products/${product.slug}`} className="block relative w-full h-full">
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 50vw, 25vw"
            className="object-contain p-3 group-hover:scale-[1.02] transition-transform duration-200"
            unoptimized
          />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
          {product.discountPercentage && product.discountPercentage > 0 && (
            <span className="px-2 py-0.5 rounded bg-[#FFE352] text-[#FF5533] text-sm font-medium">
              {product.discountPercentage}% OFF
            </span>
          )}
        </div>

        {/* Actions Top Right */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1">
          <button
            onClick={handleCompare}
            className={clsx(
              "w-8 h-8 rounded-full bg-white/90 flex items-center justify-center transition-colors",
              isCompared ? "text-[#FF5533]" : "text-[#999999] hover:text-[#181818]"
            )}
            aria-label="Compare"
          >
            <CompareIcon size={16} />
          </button>
          <button
            onClick={handleWishlist}
            className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-[#999999] hover:text-[#E5484D] transition-colors"
            aria-label="Wishlist"
          >
            <FavouriteIcon
              size={16}
              className={clsx(isWishlisted && "fill-[#E5484D] text-[#E5484D]")}
            />
          </button>
        </div>
      </div>

      {/* Info Body */}
      <div className="flex flex-col flex-1 space-y-1.5">
        {/* Brand & Stock Dot */}
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-[#FF5533] uppercase tracking-wider">
            {product.brand}
          </span>
          <div className="flex items-center gap-1.5 text-[#2F9E44] font-medium">
            <span className="w-2 h-2 rounded-full bg-[#66E065]" />
            <span>In stock</span>
          </div>
        </div>

        <Link href={`/products/${product.slug}`}>
          <h3 className="text-base font-normal text-[#181818] line-clamp-2 leading-snug group-hover:text-[#FF5533] transition-colors">
            {product.title}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 text-sm font-normal text-[#666666]">
          <StarIcon size={14} />
          <span className="text-[#181818] font-medium">{product.rating}</span>
          <span className="text-[#999999]">({product.reviewCount})</span>
        </div>

        {/* Price & Primary CTA */}
        <div className="pt-2 mt-auto space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-medium text-[#181818]">
              Rs. {product.price.toLocaleString()}
            </span>
            {product.oldPrice && product.oldPrice > product.price && (
              <span className="text-sm text-[#999999] line-through font-normal">
                Rs. {product.oldPrice.toLocaleString()}
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full h-[46px] rounded-lg bg-[#FF5533] hover:bg-[#FF6647] text-white text-base font-medium flex items-center justify-center gap-2 transition-colors"
          >
            <ShoppingBag01Icon size={18} />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};
