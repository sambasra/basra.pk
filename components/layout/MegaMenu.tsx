"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRightIcon,
  ZapIcon,
  Grid01Icon,
  ShieldCheckIcon,
  ArrowRight01Icon,
} from "@/components/ui/Icons";
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from "@/data/mockProducts";
import { clsx } from "clsx";

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ isOpen, onClose }) => {
  const [activeCategorySlug, setActiveCategorySlug] = useState<string>("audio");

  if (!isOpen) return null;

  const currentCategory = MOCK_CATEGORIES.find((c) => c.slug === activeCategorySlug) || MOCK_CATEGORIES[0];
  const categoryProducts = MOCK_PRODUCTS.filter((p) => p.categorySlug === activeCategorySlug).slice(0, 3);

  return (
    <div
      className="absolute top-full left-0 right-0 z-50 bg-white border-b border-[#EAEAEA] shadow-xl transition-all duration-200 animate-in fade-in slide-in-from-top-2"
    >
      <div className="max-w-[1480px] mx-auto p-6 lg:p-8">
        <div className="grid grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: Category Selectors */}
          <div className="col-span-3 border-r border-[#EAEAEA] pr-4 space-y-1">
            <span className="block text-xs font-medium text-[#FF5533] uppercase tracking-wider px-3 pb-2">
              Browse Categories
            </span>
            {MOCK_CATEGORIES.map((cat) => {
              const isActive = cat.slug === activeCategorySlug;
              return (
                <button
                  key={cat.id}
                  onMouseEnter={() => setActiveCategorySlug(cat.slug)}
                  onClick={() => setActiveCategorySlug(cat.slug)}
                  className={clsx(
                    "w-full text-left px-3.5 py-3 rounded-xl text-base font-medium flex items-center justify-between transition-all group",
                    isActive
                      ? "bg-[#FF5533] text-[#FFFFFF] shadow-xs"
                      : "text-[#666666] hover:bg-[#F6F6F6] hover:text-[#181818]"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <span className={clsx("w-2 h-2 rounded-full", isActive ? "bg-[#FFFFFF]" : "bg-transparent")} />
                    <span>{cat.name}</span>
                  </span>
                  <ChevronRightIcon
                    size={16}
                    className={clsx(
                      "transition-transform",
                      isActive ? "text-[#FFFFFF] translate-x-0.5" : "text-[#999999] opacity-0 group-hover:opacity-100"
                    )}
                  />
                </button>
              );
            })}

            <div className="pt-4 px-1">
              <Link
                href="/categories"
                onClick={onClose}
                className="w-full py-2.5 px-3 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] text-sm font-medium text-[#181818] hover:bg-[#FF5533] hover:text-[#FFFFFF] flex items-center justify-center gap-2 transition-colors"
              >
                <Grid01Icon size={16} />
                <span>View All Categories</span>
              </Link>
            </div>
          </div>

          {/* CENTER & RIGHT COLUMNS: PURE VISUAL CATEGORY TILES (NO DENSE TEXT LIST LINKS) */}
          <div className="col-span-9 space-y-4">
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
              <div>
                <h3 className="text-xl font-medium text-[#181818]">{currentCategory.name} Gear</h3>
                <p className="text-xs text-[#666666] font-normal">Authentic products with 12 months replacement warranty</p>
              </div>
              <Link
                href={`/categories/${currentCategory.slug}`}
                onClick={onClose}
                className="text-sm font-medium text-[#FF5533] hover:underline flex items-center gap-1"
              >
                View Category <ArrowRight01Icon size={14} />
              </Link>
            </div>

            {/* Visual Product Grid Cards */}
            <div className="grid grid-cols-3 gap-4">
              {categoryProducts.map((p) => (
                <Link
                  key={p.id}
                  href={`/products/${p.slug}`}
                  onClick={onClose}
                  className="group flex flex-col p-3.5 rounded-2xl bg-[#F6F6F6] border border-[#EAEAEA] hover:border-[#FF5533] transition-all"
                >
                  <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-white p-3 mb-3 border border-[#EAEAEA]">
                    <Image
                      src={p.images[0]}
                      alt={p.title}
                      fill
                      className="object-contain p-2 group-hover:scale-105 transition-transform duration-200"
                      unoptimized
                    />
                    {p.discountPercentage && (
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-lg bg-[#FF5533] text-white text-[11px] font-medium">
                        {p.discountPercentage}% OFF
                      </span>
                    )}
                  </div>

                  <span className="text-xs font-medium text-[#FF5533] uppercase tracking-wider">{p.brand}</span>
                  <h4 className="text-sm font-normal text-[#181818] line-clamp-1 group-hover:text-[#FF5533] transition-colors">
                    {p.title}
                  </h4>
                  <span className="text-base font-medium text-[#181818] pt-1">
                    Rs. {p.price.toLocaleString()}
                  </span>
                </Link>
              ))}
            </div>

            {/* Trust Bar Note */}
            <div className="p-3.5 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] flex items-center justify-between text-xs font-medium text-[#181818]">
              <div className="flex items-center gap-2">
                <ShieldCheckIcon size={18} className="text-[#FF5533]" />
                <span>100% Genuine Electronics Guaranteed in Pakistan</span>
              </div>
              <span className="text-[#666666]">Manual Bank Transfer • Express Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
