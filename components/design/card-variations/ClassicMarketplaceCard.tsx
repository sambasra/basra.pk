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

export const ClassicMarketplaceCard: React.FC<{ product: Product }> = ({ product }) => {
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
    <div className="group relative flex flex-col h-full bg-white rounded-xl p-4 transition-colors duration-150 border border-[#EAEAEA] hover:border-[#DCDCDC]">
      {/* Top Badge & Wishlist */}
      <div className="flex items-center justify-between gap-2 mb-2">
        {product.discountPercentage && product.discountPercentage > 0 ? (
          <span className="px-2.5 py-1 rounded bg-[#FFE352] text-[#FF5533] text-sm font-medium">
            -{product.discountPercentage}%
          </span>
        ) : product.isPreorder ? (
          <span className="px-2.5 py-1 rounded bg-[#F6F6F6] text-[#666666] text-sm font-medium">
            Pre-Order
          </span>
        ) : (
          <span />
        )}

        <div className="flex items-center gap-1">
          <button
            onClick={handleCompare}
            className={clsx(
              "p-1.5 rounded-full transition-colors",
              isCompared ? "bg-[#FFE352] text-[#FF5533]" : "text-[#999999] hover:text-[#181818]"
            )}
            aria-label="Compare"
          >
            <CompareIcon size={16} />
          </button>

          <button
            onClick={handleWishlist}
            className="p-1.5 rounded-full text-[#999999] hover:text-[#E5484D] transition-colors"
            aria-label="Wishlist"
          >
            <FavouriteIcon
              size={16}
              className={clsx(isWishlisted && "fill-[#E5484D] text-[#E5484D]")}
            />
          </button>
        </div>
      </div>

      {/* Image Area */}
      <Link
        href={`/products/${product.slug}`}
        className="block relative w-full aspect-square mb-3 rounded-lg overflow-hidden bg-[#F6F6F6]"
      >
        <Image
          src={product.images[0]}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 50vw, 25vw"
          className="object-contain p-3 group-hover:scale-[1.02] transition-transform duration-200"
          unoptimized
        />
      </Link>

      {/* Info Column */}
      <div className="flex flex-col flex-1 space-y-2">
        <span className="text-sm font-medium text-[#FF5533] uppercase tracking-wider">
          {product.brand}
        </span>

        <Link href={`/products/${product.slug}`}>
          <h3 className="text-base font-normal text-[#181818] line-clamp-2 leading-snug group-hover:text-[#FF5533] transition-colors">
            {product.title}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5 text-base text-[#666666] font-normal pt-1">
          <StarIcon size={16} />
          <span className="text-[#181818] font-medium">{product.rating}</span>
          <span className="text-[#999999]">({product.reviewCount})</span>
        </div>

        {/* Price Row */}
        <div className="pt-2 mt-auto space-y-1">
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
        </div>

        {/* Add to Cart CTA */}
        <button
          onClick={handleAddToCart}
          className="w-full h-[46px] rounded-lg bg-[#FF5533] hover:bg-[#FF6647] text-white text-base font-medium flex items-center justify-center gap-2 transition-colors mt-2"
        >
          <ShoppingBag01Icon size={18} />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
};
