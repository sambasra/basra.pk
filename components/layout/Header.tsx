"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  FavouriteIcon,
  ShoppingBag01Icon,
  UserIcon,
  Grid01Icon,
  CompareIcon,
  CustomerSupportIcon,
  ArrowDown01Icon,
  TruckDeliveryIcon,
  ZapIcon,
  ShieldCheckIcon,
} from "@/components/ui/Icons";
import { HeaderSearchOverlay } from "@/components/search/HeaderSearchOverlay";
import { MiniCartDrawer } from "@/components/cart/MiniCartDrawer";
import { MegaMenu } from "@/components/layout/MegaMenu";
import { useShop } from "@/lib/context/ShopContext";

export const Header: React.FC = () => {
  const { cartItemCount, wishlist, compare, setIsCartOpen } = useShop();
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const categoriesRef = useRef<HTMLDivElement>(null);

  // Close Categories dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (categoriesRef.current && !categoriesRef.current.contains(event.target as Node)) {
        setIsMegaMenuOpen(false);
      }
    };
    if (isMegaMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMegaMenuOpen]);

  return (
    <div className="hidden md:block">
      {/* Top Announcement Marquee Ticker Bar (Pakistan Flag Green #05652D BG + Azadi Sale Promo) */}
      <div className="bg-[#05652D] text-[#FFFFFF] text-xs sm:text-sm py-2.5 overflow-hidden select-none font-medium border-b border-[#03461E] shadow-xs">
        <div className="flex whitespace-nowrap animate-marquee">
          {/* Copy 1 */}
          <div className="flex items-center gap-8 pr-8 shrink-0">
            <span className="flex items-center gap-1.5 font-bold text-[#FFE352] bg-black/20 px-3 py-1 rounded-full border border-white/20">
              <span>🇵🇰 14th AUGUST AZADI GRAND SALE IS LIVE!</span>
            </span>
            <span className="text-white/60">•</span>
            <span className="flex items-center gap-1.5 font-semibold text-white">
              <ZapIcon size={16} className="text-[#FFE352]" />
              <span>FLAT RS. 150 EXTRA DISCOUNT ON ALL ADVANCE PAYMENTS</span>
            </span>
            <span className="text-white/60">•</span>
            <span className="flex items-center gap-1.5 font-medium text-white">
              <TruckDeliveryIcon size={16} className="text-[#FFE352]" />
              <span>EXPRESS FREE DELIVERY ACROSS ALL CITIES OF PAKISTAN</span>
            </span>
            <span className="text-white/60">•</span>
            <span className="flex items-center gap-1.5 font-medium text-white">
              <ShieldCheckIcon size={16} className="text-[#FFE352]" />
              <span>UP TO 40% OFF ON RONIN, MEMO, PIVA &amp; ANKER ELECTRONICS</span>
            </span>
            <span className="text-white/60">•</span>
          </div>

          {/* Copy 2 */}
          <div className="flex items-center gap-8 pr-8 shrink-0">
            <span className="flex items-center gap-1.5 font-bold text-[#FFE352] bg-black/20 px-3 py-1 rounded-full border border-white/20">
              <span>🇵🇰 14th AUGUST AZADI GRAND SALE IS LIVE!</span>
            </span>
            <span className="text-white/60">•</span>
            <span className="flex items-center gap-1.5 font-semibold text-white">
              <ZapIcon size={16} className="text-[#FFE352]" />
              <span>FLAT RS. 150 EXTRA DISCOUNT ON ALL ADVANCE PAYMENTS</span>
            </span>
            <span className="text-white/60">•</span>
            <span className="flex items-center gap-1.5 font-medium text-white">
              <TruckDeliveryIcon size={16} className="text-[#FFE352]" />
              <span>EXPRESS FREE DELIVERY ACROSS ALL CITIES OF PAKISTAN</span>
            </span>
            <span className="text-white/60">•</span>
            <span className="flex items-center gap-1.5 font-medium text-white">
              <ShieldCheckIcon size={16} className="text-[#FFE352]" />
              <span>UP TO 40% OFF ON RONIN, MEMO, PIVA &amp; ANKER ELECTRONICS</span>
            </span>
            <span className="text-white/60">•</span>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white border-b border-[#EAEAEA] relative">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 h-[76px] flex items-center justify-between gap-4 lg:gap-6">
          {/* Basra.pk Wordmark Logo */}
          <Link href="/" className="flex items-center shrink-0 h-[44px]">
            <span className="font-medium text-3xl sm:text-4xl tracking-tight text-[#181818] font-sans">
              Basra<span className="text-[#FF5533]">.pk</span>
            </span>
          </Link>

          {/* Categories Mega Menu Trigger Button (CLICK ONLY TO OPEN) */}
          <div ref={categoriesRef} className="relative hidden md:block shrink-0">
            <button
              type="button"
              onClick={() => setIsMegaMenuOpen((prev) => !prev)}
              className="flex items-center gap-2 px-4 h-[44px] rounded-xl bg-white hover:shadow-xs text-base font-normal text-[#181818] hover:text-[#FF5533] transition-all border border-[#EAEAEA] hover:border-[#FF5533] cursor-pointer"
            >
              <span>Categories</span>
              <ArrowDown01Icon size={14} className={`text-[#666666] transition-transform ${isMegaMenuOpen ? "rotate-180 text-[#FF5533]" : ""}`} />
            </button>
          </div>

          {/* Dominant Search Bar */}
          <div className="flex-1 max-w-2xl hidden md:block">
            <HeaderSearchOverlay />
          </div>

          {/* Action Icons & Navigation */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <Link
              href="/account"
              className="hidden lg:flex items-center gap-1.5 px-3 h-[44px] text-base font-normal text-[#666666] hover:text-[#FF5533] transition-colors"
            >
              <CustomerSupportIcon size={18} />
              <span>Support</span>
            </Link>

            <Link
              href="/compare"
              className="hidden lg:flex items-center gap-1.5 px-3 h-[44px] text-base font-normal text-[#666666] hover:text-[#FF5533] transition-colors"
            >
              <CompareIcon size={18} />
              <span>Compare</span>
              {compare.length > 0 && (
                <span className="px-2 py-0.5 rounded-lg bg-[#FF5533] text-white text-xs font-medium">
                  {compare.length}
                </span>
              )}
            </Link>

            {/* Wishlist Button with Numerical Count Badge */}
            <Link
              href="/wishlist"
              className="p-2.5 h-[44px] w-[44px] rounded-xl hover:bg-[#F6F6F6] text-[#666666] hover:text-[#FF5533] transition-colors relative flex items-center justify-center"
              aria-label="Wishlist"
            >
              <FavouriteIcon size={20} />
              {wishlist.length > 0 && (
                <span className="w-5 h-5 rounded-lg bg-[#FF5533] text-white text-xs font-medium flex items-center justify-center absolute -top-1 -right-1 border border-white shadow-2xs">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              href="/account"
              className="p-2.5 h-[44px] w-[44px] rounded-xl hover:bg-[#F6F6F6] text-[#666666] hover:text-[#FF5533] transition-colors flex items-center justify-center"
              aria-label="Account"
            >
              <UserIcon size={20} />
            </Link>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2.5 rounded-xl bg-[#FF5533] hover:opacity-95 text-white transition-all relative flex items-center gap-2 font-medium text-base px-4 h-[44px] shadow-xs active:scale-[0.98]"
              aria-label="Shopping Cart"
            >
              <ShoppingBag01Icon size={18} />
              <span className="hidden sm:inline">Cart</span>
              {cartItemCount > 0 && (
                <span className="w-5 h-5 rounded-lg bg-[#FFFFFF] text-[#FF5533] text-xs font-medium flex items-center justify-center border border-[#EAEAEA]">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mega Menu Component Dropdown */}
        <MegaMenu isOpen={isMegaMenuOpen} onClose={() => setIsMegaMenuOpen(false)} />
      </header>

      {/* Mini Cart Drawer */}
      <MiniCartDrawer />
    </div>
  );
};
