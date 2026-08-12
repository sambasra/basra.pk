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

interface ProductCardProps {
  product: Product;
  className?: string;
  badgeText?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, className, badgeText }) => {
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

  // DYNAMICALLY MULTIPLIED PRICE FOR CARD QUANTITY STEPPER
  const calculatedPrice = product.price * qty;
  const calculatedOldPrice = product.oldPrice ? product.oldPrice * qty : undefined;
  const savings = calculatedOldPrice && calculatedOldPrice > calculatedPrice ? calculatedOldPrice - calculatedPrice : 0;

  return (
    <div
      className={clsx(
        "group relative flex flex-col h-full bg-[#FFFFFF] rounded-2xl p-3.5 sm:p-4 transition-all duration-200 border border-[#EAEAEA] hover:border-[#FF5533] shadow-xs hover:shadow-md",
        className
      )}
    >
      {/* 1:1 Image Area — BORDER & GREY CONTAINER REMOVED AS REQUESTED */}
      <div className="relative w-full aspect-square bg-[#FFFFFF] overflow-hidden p-0 flex items-center justify-center shrink-0">
        <Link href={`/products/${product.slug}`} className="block w-full h-full relative">
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-2 group-hover:scale-105 transition-transform duration-200"
            unoptimized
          />
        </Link>

        {/* Top Left Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1 z-10 pointer-events-none">
          {badgeText ? (
            <span className="px-2.5 py-0.5 rounded-lg bg-[#181818] text-white text-[11px] font-medium tracking-wide uppercase">
              {badgeText}
            </span>
          ) : product.discountPercentage && product.discountPercentage > 0 ? (
            <span className="px-2.5 py-0.5 rounded-lg bg-[#FF5533] text-white text-[11px] font-medium">
              {product.discountPercentage}% OFF
            </span>
          ) : null}
        </div>

        {/* Top Right Wishlist Toggle */}
        <button
          onClick={handleWishlist}
          className="absolute top-2 right-2 w-8 h-8 rounded-lg bg-[#FFFFFF] text-[#666666] hover:text-[#FF5533] transition-colors flex items-center justify-center border border-[#EAEAEA] shadow-2xs z-10"
          aria-label="Wishlist"
        >
          <FavouriteIcon
            size={16}
            className={clsx(isWishlisted && "fill-[#FF5533] text-[#FF5533]")}
          />
        </button>
      </div>

      {/* Card Content Body */}
      <div className="flex flex-col flex-1 pt-3 space-y-1.5 justify-between">
        <div className="space-y-1">
          {/* Brand */}
          <span className="text-[12px] font-medium text-[#FF5533] uppercase tracking-wider block">
            {product.brand}
          </span>

          {/* Title - Strictly 2 Lines max */}
          <Link href={`/products/${product.slug}`}>
            <h3 className="text-sm sm:text-[15px] font-normal text-[#181818] line-clamp-2 leading-snug group-hover:text-[#FF5533] transition-colors min-h-[40px]">
              {product.title}
            </h3>
          </Link>

          {/* Rating & Review Count */}
          <div className="flex items-center gap-1.5 text-xs text-[#666666] pt-0.5">
            <StarIcon size={14} className="fill-[#FFB020] text-[#FFB020]" />
            <span className="text-[#181818] font-medium">{product.rating}</span>
            <span className="text-[#999999]">({product.reviewCount})</span>
          </div>
        </div>

        {/* Pricing Block — MULTIPLIES LIVE WITH CARD QUANTITY STEPPER */}
        <div className="pt-2 space-y-1 border-t border-[#EAEAEA]/60">
          <div className="flex items-baseline justify-between gap-1 flex-wrap">
            <div className="flex items-baseline gap-2">
              <span className="text-lg sm:text-xl font-medium text-[#181818]">
                Rs. {calculatedPrice.toLocaleString()}
              </span>
              {calculatedOldPrice && (
                <span className="text-xs text-[#999999] line-through font-normal">
                  Rs. {calculatedOldPrice.toLocaleString()}
                </span>
              )}
            </div>

            {qty > 1 && (
              <span className="text-[11px] text-[#FF5533] font-medium">
                ({qty}x calculated)
              </span>
            )}
          </div>

          {/* Savings / Low Stock Indicator */}
          <div className="flex items-center justify-between text-[12px] font-normal">
            {savings > 0 ? (
              <span className="text-[#FF5533] font-medium">Save Rs. {savings.toLocaleString()}</span>
            ) : null}
            {product.stockCount && product.stockCount < 20 ? (
              <span className="text-[#999999] ml-auto">Only {product.stockCount} left</span>
            ) : null}
          </div>

          {/* Stepper + Add to Cart Action Row */}
          <div className="pt-2 flex items-center gap-2">
            <div className="flex items-center gap-1 bg-[#F6F6F6] p-1 rounded-xl border border-[#EAEAEA]">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setQty((prev) => Math.max(1, prev - 1));
                }}
                className="w-7 h-7 rounded-lg bg-[#FFFFFF] text-[#181818] border border-[#EAEAEA] flex items-center justify-center hover:bg-[#FF5533] hover:text-[#FFFFFF] transition-colors"
                aria-label="Decrease"
              >
                <Remove01Icon size={14} />
              </button>
              <span className="w-5 text-center text-xs font-medium text-[#181818]">{qty}</span>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setQty((prev) => prev + 1);
                }}
                className="w-7 h-7 rounded-lg bg-[#FFFFFF] text-[#181818] border border-[#EAEAEA] flex items-center justify-center hover:bg-[#FF5533] hover:text-[#FFFFFF] transition-colors"
                aria-label="Increase"
              >
                <Add01Icon size={14} />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className="flex-1 h-[38px] rounded-xl bg-[#FF5533] hover:opacity-95 text-white text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 transition-all shadow-xs active:scale-[0.98]"
            >
              <ShoppingBag01Icon size={15} />
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
