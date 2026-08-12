"use client";

import React, { useState } from "react";
import {
  ShoppingBag01Icon,
  UserIcon,
  Home01Icon,
  Grid01Icon,
  Search01Icon,
  ZapIcon,
  PackageIcon,
  SparklesIcon,
  CustomerSupportIcon,
  TruckDeliveryIcon,
  ShieldCheckIcon,
} from "@/components/ui/Icons";

interface CategoryItem {
  id: string;
  label: string;
  icon: React.FC<{ size?: number; className?: string }>;
}

const CATEGORY_ITEMS: CategoryItem[] = [
  { id: "foryou", label: "For You", icon: SparklesIcon },
  { id: "fashion", label: "Fashion", icon: UserIcon },
  { id: "mobiles", label: "Mobiles", icon: ZapIcon },
  { id: "electronics", label: "Electronics", icon: Grid01Icon },
  { id: "beauty", label: "Beauty", icon: SparklesIcon },
  { id: "home", label: "Home", icon: Home01Icon },
  { id: "appliances", label: "Appliances", icon: PackageIcon },
  { id: "toys", label: "Toys & Baby", icon: CustomerSupportIcon },
  { id: "food", label: "Food & Health", icon: ShieldCheckIcon },
  { id: "auto", label: "Auto Accessories", icon: TruckDeliveryIcon },
  { id: "sports", label: "Sports & Outdoors", icon: ZapIcon },
  { id: "furniture", label: "Furniture", icon: Home01Icon },
  { id: "books", label: "Books", icon: PackageIcon },
  { id: "twowheeler", label: "2 Wheeler", icon: TruckDeliveryIcon },
];

export default function IconComparisonPage() {
  const [activeTab, setActiveTab] = useState<"strip" | "grid" | "context">("strip");

  return (
    <div className="space-y-10 max-w-[1400px] mx-auto py-6 px-4">
      {/* Section 1: Page Header */}
      <div className="space-y-2 pb-6 border-b border-[#EAEAEA]">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl sm:text-3xl font-medium text-[#181818]">
            Approved Icon System — Hugeicons
          </h1>
          <span className="px-3 py-1 rounded-full bg-[#EDF8FE] text-[#47AAEA] text-sm font-medium">
            Approved System
          </span>
        </div>
        <p className="text-base text-[#666666] font-normal">
          Official Hugeicons system selected for Basra.pk navigation, category rails, and UI controls.
        </p>

        {/* View Selection Tabs */}
        <div className="flex items-center gap-3 pt-4 font-medium text-base">
          <button
            onClick={() => setActiveTab("strip")}
            className={`px-4 py-2 rounded-lg transition-colors font-medium ${
              activeTab === "strip"
                ? "bg-[#47AAEA] text-white"
                : "bg-[#F6F6F6] text-[#181818] hover:bg-[#EFEFEF]"
            }`}
          >
            Category Strip View
          </button>
          <button
            onClick={() => setActiveTab("grid")}
            className={`px-4 py-2 rounded-lg transition-colors font-medium ${
              activeTab === "grid"
                ? "bg-[#47AAEA] text-white"
                : "bg-[#F6F6F6] text-[#181818] hover:bg-[#EFEFEF]"
            }`}
          >
            Category Grid View
          </button>
          <button
            onClick={() => setActiveTab("context")}
            className={`px-4 py-2 rounded-lg transition-colors font-medium ${
              activeTab === "context"
                ? "bg-[#47AAEA] text-white"
                : "bg-[#F6F6F6] text-[#181818] hover:bg-[#EFEFEF]"
            }`}
          >
            Multi-Size & Mobile Context
          </button>
        </div>
      </div>

      {/* VIEW 1: CATEGORY NAVIGATION STRIP */}
      {(activeTab === "strip" || activeTab === undefined) && (
        <div className="space-y-6">
          <div className="space-y-3 p-6 rounded-2xl bg-white border border-[#EAEAEA]">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-medium text-[#181818]">
                Category Navigation Rail (Hugeicons)
              </h2>
              <span className="text-base text-[#47AAEA] font-medium">1.8 Stroke Weight</span>
            </div>
            <p className="text-base text-[#666666] font-normal">
              Clean marketplace category icons rendered with Inter Regular 400 labels.
            </p>

            <div className="flex items-center gap-4 overflow-x-auto pt-4 pb-2 no-scrollbar">
              {CATEGORY_ITEMS.map((cat) => {
                const Icon = cat.icon;
                return (
                  <div
                    key={cat.id}
                    className="flex flex-col items-center justify-center p-3 rounded-xl hover:bg-[#F6F6F6] transition-colors shrink-0 w-24 text-center cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#F6F6F6] flex items-center justify-center mb-2">
                      <Icon size={26} className="text-[#181818]" />
                    </div>
                    <span className="text-sm font-normal text-[#181818] line-clamp-1">
                      {cat.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: CATEGORY GRID LAYOUT */}
      {activeTab === "grid" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2">
            <h2 className="text-xl font-medium text-[#181818]">
              Category Icon Grid
            </h2>
            <span className="text-base text-[#666666] font-normal">14 Main Categories</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {CATEGORY_ITEMS.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.id}
                  className="flex flex-col items-center justify-center p-4 rounded-xl bg-white border border-[#EAEAEA] hover:border-[#47AAEA] transition-colors text-center space-y-2"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#F6F6F6] flex items-center justify-center">
                    <Icon size={26} className="text-[#181818]" />
                  </div>
                  <span className="text-base font-normal text-[#181818] block">
                    {cat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 3: MULTI-SIZE & MOBILE CONTEXT */}
      {activeTab === "context" && (
        <div className="space-y-8">
          <div className="p-6 rounded-2xl bg-white border border-[#EAEAEA] space-y-4">
            <h2 className="text-xl font-medium text-[#181818]">
              Icon Size Scale (20px / 24px / 32px)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[20, 24, 32].map((size) => (
                <div key={size} className="p-4 rounded-xl bg-[#F6F6F6] space-y-3 text-center">
                  <span className="text-base font-medium text-[#181818] block">{size}px Size</span>
                  <div className="flex items-center justify-center gap-6 pt-2">
                    <ZapIcon size={size} />
                    <ShoppingBag01Icon size={size} />
                    <Grid01Icon size={size} />
                    <UserIcon size={size} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Bottom Navigation Context Preview */}
          <div className="p-6 rounded-2xl bg-white border border-[#EAEAEA] space-y-4">
            <h2 className="text-xl font-medium text-[#181818]">
              Mobile Navigation Context Preview
            </h2>
            <div className="p-4 rounded-xl bg-[#F6F6F6] space-y-2">
              <span className="text-base font-medium text-[#181818] block">Approved Hugeicons Navigation Bar</span>
              <div className="flex items-center justify-around h-16 bg-white rounded-xl border border-[#EAEAEA] px-2">
                <div className="flex flex-col items-center text-sm font-medium text-[#47AAEA]">
                  <Home01Icon size={20} />
                  <span>Home</span>
                </div>
                <div className="flex flex-col items-center text-sm text-[#666666]">
                  <Grid01Icon size={20} />
                  <span>Categories</span>
                </div>
                <div className="flex flex-col items-center text-sm text-[#666666]">
                  <Search01Icon size={20} />
                  <span>Search</span>
                </div>
                <div className="flex flex-col items-center text-sm text-[#666666]">
                  <ShoppingBag01Icon size={20} />
                  <span>Cart</span>
                </div>
                <div className="flex flex-col items-center text-sm text-[#666666]">
                  <UserIcon size={20} />
                  <span>Account</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Section 4: Design System Rules */}
      <div className="p-6 rounded-2xl bg-[#F6F6F6] space-y-3">
        <h2 className="text-xl font-medium text-[#181818]">
          Basra.pk Typography & Iconography Rules
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-base font-normal">
          <div className="p-4 rounded-xl bg-white space-y-1">
            <h3 className="font-medium text-[#181818]">Inter Regular 400 Default</h3>
            <p className="text-base text-[#666666] font-normal">
              All UI body text, search suggestions, titles, and labels use Inter Regular 400 without bolding (`font-bold` removed).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white space-y-1">
            <h3 className="font-medium text-[#181818]">Hugeicons Icon Standard</h3>
            <p className="text-base text-[#666666] font-normal">
              Unified `@hugeicons/react` package system active across all headers, search overlays, PDP actions, and category grids.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
