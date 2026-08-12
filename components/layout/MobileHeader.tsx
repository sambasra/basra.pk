"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShoppingBag01Icon,
  UserIcon,
  Menu01Icon,
  Cancel01Icon,
  Grid01Icon,
  ChevronRightIcon,
  CustomerSupportIcon,
  CompareIcon,
} from "@/components/ui/Icons";
import { useShop } from "@/lib/context/ShopContext";
import { HeaderSearchOverlay } from "@/components/search/HeaderSearchOverlay";
import { MOCK_CATEGORIES } from "@/data/mockProducts";

export const MobileHeader: React.FC = () => {
  const { cartItemCount, setIsCartOpen, compare } = useShop();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <div className="md:hidden sticky top-0 z-40 bg-white border-b border-[#EAEAEA] px-4 py-3 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setIsMenuOpen(true)}
              className="p-2 text-[#181818] hover:bg-[#F6F6F6] rounded-lg transition-colors"
              aria-label="Open Navigation Menu"
            >
              <Menu01Icon size={22} />
            </button>

            {/* Basra.pk Wordmark */}
            <Link href="/" className="font-medium text-xl tracking-tight text-[#181818]">
              Basra<span className="text-[#FF5533]">.pk</span>
            </Link>
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-2">
            <Link href="/account" className="p-2 text-[#181818]" aria-label="Account">
              <UserIcon size={20} />
            </Link>
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2.5 rounded-xl bg-[#FF5533] text-white relative flex items-center justify-center h-[38px] w-[38px]"
              aria-label="Cart"
            >
              <ShoppingBag01Icon size={18} />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#181818] text-white text-xs font-medium flex items-center justify-center border border-white">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Full Width Search Experience */}
        <div className="w-full">
          <HeaderSearchOverlay />
        </div>
      </div>

      {/* Slide-out Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Drawer Container */}
          <div className="relative w-4/5 max-w-sm bg-white h-full flex flex-col shadow-2xl z-10 overflow-y-auto">
            {/* Drawer Header */}
            <div className="flex items-center justify-between p-4 border-b border-[#EAEAEA] bg-[#F6F6F6]">
              <span className="font-medium text-lg text-[#181818]">
                Basra<span className="text-[#FF5533]">.pk</span>
              </span>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 rounded-lg text-[#666666] hover:bg-white transition-colors"
              >
                <Cancel01Icon size={20} />
              </button>
            </div>

            {/* Promo Voucher Strip (Sunshine Yellow #FFE352) */}
            <div className="bg-[#FFE352] p-3 mx-4 mt-4 rounded-xl border border-[#FFDC3A] flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="text-xs font-medium text-[#FF5533] uppercase">AZADI OFFER</span>
                <p className="text-sm text-[#181818] font-normal">Extra Rs. 500 OFF on Orders &gt; 5,000</p>
              </div>
            </div>

            {/* Visual Category Thumbnail Pods */}
            <div className="p-4 space-y-3">
              <span className="text-xs font-medium text-[#666666] uppercase tracking-wider">
                Shop Electronics Categories
              </span>

              <div className="grid grid-cols-2 gap-2.5">
                {MOCK_CATEGORIES.slice(0, 4).map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/categories/${cat.slug}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-2.5 p-2 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] hover:border-[#FF5533] transition-colors"
                  >
                    <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-white shrink-0">
                      <Image
                        src={cat.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80"}
                        alt={cat.name}
                        fill
                        className="object-cover p-1"
                        unoptimized
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#181818] truncate">{cat.name}</p>
                      <span className="text-xs text-[#999999] font-normal">{cat.itemCount} items</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="p-4 border-t border-[#EAEAEA] space-y-1">
              <Link
                href="/categories"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-[#F6F6F6] text-[#181818] text-base font-normal"
              >
                <div className="flex items-center gap-3">
                  <Grid01Icon size={18} className="text-[#FF5533]" />
                  <span>All Categories</span>
                </div>
                <ChevronRightIcon size={16} className="text-[#999999]" />
              </Link>

              <Link
                href="/compare"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-[#F6F6F6] text-[#181818] text-base font-normal"
              >
                <div className="flex items-center gap-3">
                  <CompareIcon size={18} className="text-[#FF5533]" />
                  <span>Product Compare</span>
                </div>
                {compare.length > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-[#FFE352] text-[#FF5533] text-xs font-medium border border-[#FFDC3A]">
                    {compare.length}
                  </span>
                )}
              </Link>

              <Link
                href="/account"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-[#F6F6F6] text-[#181818] text-base font-normal"
              >
                <div className="flex items-center gap-3">
                  <CustomerSupportIcon size={18} className="text-[#FF5533]" />
                  <span>Support &amp; Returns</span>
                </div>
                <ChevronRightIcon size={16} className="text-[#999999]" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
