"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { useShop } from "@/lib/context/ShopContext";
import { useToast } from "@/components/ui/Toast";
import { FavouriteIcon, ArrowRight01Icon } from "@/components/ui/Icons";
import { clsx } from "clsx";

export const PremiumMinimalCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const { showToast } = useToast();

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
    addToCart(product, product.variants?.[0], 1);
    showToast(`Added "${product.title}" to cart`, "success");
  };

  return (
    <div className="group relative flex flex-col h-full bg-white p-3 space-y-3 transition-opacity duration-150">
      {/* Large Image Canvas Surface */}
      <Link
        href={`/products/${product.slug}`}
        className="block relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#F6F6F6]"
      >
        <Image
          src={product.images[0]}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 50vw, 25vw"
          className="object-contain p-4 group-hover:scale-[1.02] transition-transform duration-300 ease-out"
          unoptimized
        />
      </Link>

      {/* Info Hierarchy */}
      <div className="flex flex-col flex-1 space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-normal uppercase tracking-wider text-[#999999]">
            {product.brand}
          </span>
          <button
            onClick={handleWishlist}
            className="text-[#999999] hover:text-[#E5484D] transition-colors"
            aria-label="Wishlist"
          >
            <FavouriteIcon
              size={16}
              className={clsx(isWishlisted && "fill-[#E5484D] text-[#E5484D]")}
            />
          </button>
        </div>

        <Link href={`/products/${product.slug}`}>
          <h3 className="text-base font-normal text-[#181818] line-clamp-2 leading-snug group-hover:text-[#FF5533] transition-colors">
            {product.title}
          </h3>
        </Link>

        {/* Minimal Price & Subtle Action */}
        <div className="pt-2 mt-auto flex items-center justify-between">
          <span className="text-xl font-normal text-[#181818]">
            Rs. {product.price.toLocaleString()}
          </span>

          <button
            onClick={handleAddToCart}
            className="flex items-center gap-1 text-sm font-medium text-[#FF5533] hover:underline"
          >
            <span>Add to cart</span>
            <ArrowRight01Icon size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
