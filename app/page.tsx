"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight01Icon,
  SparklesIcon,
  ZapIcon,
  TruckDeliveryIcon,
  ShieldCheckIcon,
  Checkmark01Icon,
  CustomerSupportIcon,
  StarIcon,
} from "@/components/ui/Icons";
import { ProductCard } from "@/components/product/ProductCard";
import { MOCK_PRODUCTS, MOCK_CATEGORIES, MOCK_BRANDS } from "@/data/mockProducts";
import { Button } from "@/components/ui/Button";

export default function HomePage() {
  const featuredProducts = MOCK_PRODUCTS.filter((p) => p.isFeatured);
  const dealProducts = MOCK_PRODUCTS.filter((p) => p.discountPercentage && p.discountPercentage >= 15);
  const bestSellers = MOCK_PRODUCTS.filter((p) => p.isPopular || p.rating >= 4.8);

  // Realistic Deal Countdown Timer State
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 32, seconds: 18 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 4, minutes: 32, seconds: 18 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Intent discovery items (Mapped to verified active categories)
  const SHOP_BY_NEED_ITEMS = [
    {
      icon: "🎧",
      title: "Better Sound",
      subtitle: "Headphones, earbuds & handsfrees",
      href: "/categories/earbuds",
    },
    {
      icon: "⚡",
      title: "Fast Charging",
      subtitle: "100W PD fast charging cables",
      href: "/categories/cables",
    },
    {
      icon: "🔋",
      title: "Power Anywhere",
      subtitle: "10000mAh & 20000mAh power banks",
      href: "/categories/power-banks",
    },
    {
      icon: "🎧",
      title: "Gaming Headphones",
      subtitle: "P9 Wireless over-ear headphones",
      href: "/categories/headphones",
    },
    {
      icon: "🎮",
      title: "Gaming Setup",
      subtitle: "Semiconductor mobile cooling fans",
      href: "/categories/cooling-fans",
    },
    {
      icon: "🎙️",
      title: "Ronin Handsfrees",
      subtitle: "Type-C DAC & 3.5mm gaming handsfrees",
      href: "/categories/handsfrees",
    },
  ];

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* 2. HERO SECTION — 100% COMPLETE UNCROPPED 14th AUGUST AZADI SALE BANNER */}
      <section className="relative rounded-3xl overflow-hidden bg-white border border-[#EAEAEA] shadow-md">
        <Link href="/products" className="block w-full">
          <img
            src="/images/azadi-sale-on.webp"
            alt="14th August Azadi Sale Offers - Basra.pk"
            className="w-full h-auto rounded-3xl block object-contain"
          />
        </Link>
      </section>

      {/* 3. TRUST STRIP (4 Columns Desktop / 2x2 Grid Mobile) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 rounded-2xl bg-white border border-[#EAEAEA] shadow-2xs">
        <div className="flex items-center gap-3 p-2">
          <div className="w-10 h-10 rounded-xl bg-[#F6F6F6] text-[#FF5533] flex items-center justify-center shrink-0 border border-[#EAEAEA]">
            <TruckDeliveryIcon size={20} />
          </div>
          <div>
            <h4 className="font-medium text-sm text-[#181818]">Nationwide Delivery</h4>
            <p className="text-xs text-[#666666] font-normal">Delivering across Pakistan</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-2">
          <div className="w-10 h-10 rounded-xl bg-[#F6F6F6] text-[#FF5533] flex items-center justify-center shrink-0 border border-[#EAEAEA]">
            <ShieldCheckIcon size={20} />
          </div>
          <div>
            <h4 className="font-medium text-sm text-[#181818]">Secure Payments</h4>
            <p className="text-xs text-[#666666] font-normal">Safe &amp; trusted checkout</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-2">
          <div className="w-10 h-10 rounded-xl bg-[#F6F6F6] text-[#FF5533] flex items-center justify-center shrink-0 border border-[#EAEAEA]">
            <Checkmark01Icon size={20} />
          </div>
          <div>
            <h4 className="font-medium text-sm text-[#181818]">Genuine Products</h4>
            <p className="text-xs text-[#666666] font-normal">Verified &amp; authentic tech</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-2">
          <div className="w-10 h-10 rounded-xl bg-[#F6F6F6] text-[#FF5533] flex items-center justify-center shrink-0 border border-[#EAEAEA]">
            <CustomerSupportIcon size={20} />
          </div>
          <div>
            <h4 className="font-medium text-sm text-[#181818]">Easy Returns</h4>
            <p className="text-xs text-[#666666] font-normal">Simple return policy</p>
          </div>
        </div>
      </section>

      {/* 4. SHOP BY CATEGORY */}
      <section className="space-y-5">
        <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#181818]">
            Shop by Category
          </h2>
          <Link href="/categories" className="text-sm font-medium text-[#FF5533] hover:underline flex items-center gap-1">
            View All Categories <ArrowRight01Icon size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {MOCK_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="group flex flex-col p-3 rounded-2xl bg-white border border-[#EAEAEA] hover:border-[#FF5533] transition-all duration-150 shadow-2xs"
            >
              <div className="relative w-full aspect-square mb-2.5 rounded-xl overflow-hidden bg-[#F6F6F6] border border-[#EAEAEA]">
                <Image
                  src={cat.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80"}
                  alt={cat.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-200"
                  unoptimized
                />
              </div>
              <span className="font-medium text-sm sm:text-base text-[#181818] group-hover:text-[#FF5533] transition-colors truncate">
                {cat.name}
              </span>
              <span className="text-xs text-[#999999] font-normal">{cat.itemCount} Products</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. TODAY'S TECH DEALS */}
      <section className="space-y-5 p-6 sm:p-8 rounded-3xl bg-[#F6F6F6] border border-[#EAEAEA]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EAEAEA] pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#181818]">
                Today's Tech Deals
              </h2>
              <span className="px-2.5 py-0.5 rounded-lg bg-[#FF5533] text-white text-xs font-medium">
                LIMITED TIME
              </span>
            </div>
            <p className="text-sm text-[#666666] font-normal">Limited-time prices on popular electronics.</p>
          </div>

          {/* Clean Real Countdown Timer */}
          <div className="flex items-center gap-2 font-mono text-sm font-medium text-[#181818] bg-white px-3.5 py-2 rounded-xl border border-[#EAEAEA] w-fit">
            <ZapIcon size={16} className="text-[#FF5533]" />
            <span>Ends in:</span>
            <span className="text-[#FF5533]">
              {String(timeLeft.hours).padStart(2, "0")} : {String(timeLeft.minutes).padStart(2, "0")} : {String(timeLeft.seconds).padStart(2, "0")}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {dealProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="pt-2 text-center">
          <Link href="/products" className="inline-flex items-center gap-1 text-sm font-medium text-[#FF5533] hover:underline">
            View All Deals <ArrowRight01Icon size={14} />
          </Link>
        </div>
      </section>

      {/* 6. BEST SELLERS */}
      <section className="space-y-5">
        <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#181818]">
            Best Sellers
          </h2>
          <Link href="/products" className="text-sm font-medium text-[#FF5533] hover:underline flex items-center gap-1">
            View All Best Sellers <ArrowRight01Icon size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {bestSellers.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} badgeText="BEST SELLER" />
          ))}
        </div>
      </section>

      {/* 9. SHOP BY NEED (USER INTENT DISCOVERY) */}
      <section className="space-y-5">
        <div className="border-b border-[#EAEAEA] pb-3">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#181818]">
            What are you looking for?
          </h2>
          <p className="text-sm text-[#666666] font-normal pt-1">Explore equipment based on your daily work &amp; gaming needs.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SHOP_BY_NEED_ITEMS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group p-5 rounded-2xl bg-white border border-[#EAEAEA] hover:border-[#FF5533] transition-all flex items-center gap-4 shadow-2xs"
            >
              <div className="w-12 h-12 rounded-xl bg-[#F6F6F6] text-2xl flex items-center justify-center shrink-0 border border-[#EAEAEA] group-hover:scale-105 transition-transform">
                {item.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-base text-[#181818] group-hover:text-[#FF5533] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-[#666666] font-normal">{item.subtitle}</p>
              </div>
              <ArrowRight01Icon size={16} className="text-[#999999] group-hover:text-[#FF5533] transition-colors" />
            </Link>
          ))}
        </div>
      </section>

      {/* 10. SHOP TRUSTED BRANDS */}
      <section className="space-y-4 pt-4 border-t border-[#EAEAEA]">
        <div className="text-center">
          <h3 className="text-sm font-medium uppercase tracking-wider text-[#999999]">
            Shop Trusted Brands
          </h3>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
          {MOCK_BRANDS.map((brand) => (
            <Link
              key={brand.id}
              href={`/brands/${brand.slug}`}
              className="px-4 py-2 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] text-sm sm:text-base font-normal text-[#181818] hover:border-[#FF5533] hover:text-[#FF5533] transition-colors"
            >
              {brand.name}
            </Link>
          ))}
        </div>
      </section>

      {/* 25. WHY SHOP BASRA? */}
      <section className="p-8 rounded-3xl bg-[#F6F6F6] border border-[#EAEAEA] space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-1">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#181818]">Why Shop Basra?</h2>
          <p className="text-sm text-[#666666] font-normal">Built specifically for electronics buyers across Pakistan.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-white border border-[#EAEAEA] space-y-2">
            <Checkmark01Icon size={22} className="text-[#FF5533]" />
            <h4 className="font-medium text-base text-[#181818]">Genuine Tech</h4>
            <p className="text-xs text-[#666666] leading-relaxed">Authentic products from verified sources and official brands.</p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#EAEAEA] space-y-2">
            <TruckDeliveryIcon size={22} className="text-[#FF5533]" />
            <h4 className="font-medium text-base text-[#181818]">Nationwide Delivery</h4>
            <p className="text-xs text-[#666666] leading-relaxed">Reliable shipping across Lahore, Karachi, Islamabad &amp; all cities.</p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#EAEAEA] space-y-2">
            <ShieldCheckIcon size={22} className="text-[#FF5533]" />
            <h4 className="font-medium text-base text-[#181818]">Official Warranty</h4>
            <p className="text-xs text-[#666666] leading-relaxed">All products backed by warranty where applicable.</p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#EAEAEA] space-y-2">
            <CustomerSupportIcon size={22} className="text-[#FF5533]" />
            <h4 className="font-medium text-base text-[#181818]">Customer Support</h4>
            <p className="text-xs text-[#666666] leading-relaxed">Real human support available via email and WhatsApp.</p>
          </div>
        </div>
      </section>

      {/* 26. CUSTOMER TESTIMONIALS */}
      <section className="space-y-5">
        <div className="border-b border-[#EAEAEA] pb-3">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#181818]">
            What Customers Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-6 rounded-2xl bg-white border border-[#EAEAEA] space-y-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} size={16} className="fill-[#FFB020] text-[#FFB020]" />
              ))}
            </div>
            <p className="text-sm text-[#181818] font-normal leading-relaxed">
              "Received original MEMO CX10 cooler in Lahore within 24 hours. Cold performance is unbelievable during PUBG Mobile gaming!"
            </p>
            <div className="pt-2 border-t border-[#EAEAEA] flex items-center justify-between text-xs">
              <span className="font-medium text-[#181818]">Usman Tariq</span>
              <span className="text-[#FF5533] font-medium">✓ Verified Purchase</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#EAEAEA] space-y-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} size={16} className="fill-[#FFB020] text-[#FFB020]" />
              ))}
            </div>
            <p className="text-sm text-[#181818] font-normal leading-relaxed">
              "Ordered Baseus 65W GaN charger. Genuine product with official warranty claim paper included. Highly recommended store!"
            </p>
            <div className="pt-2 border-t border-[#EAEAEA] flex items-center justify-between text-xs">
              <span className="font-medium text-[#181818]">Hamza Ahmed</span>
              <span className="text-[#FF5533] font-medium">✓ Verified Purchase</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#EAEAEA] space-y-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} size={16} className="fill-[#FFB020] text-[#FFB020]" />
              ))}
            </div>
            <p className="text-sm text-[#181818] font-normal leading-relaxed">
              "Great customer service. Direct bank transfer confirmation was instant and parcel tracking was smooth."
            </p>
            <div className="pt-2 border-t border-[#EAEAEA] flex items-center justify-between text-xs">
              <span className="font-medium text-[#181818]">Bilal Raza</span>
              <span className="text-[#FF5533] font-medium">✓ Verified Purchase</span>
            </div>
          </div>
        </div>
      </section>

      {/* 27. NEWSLETTER & CONVERSION BLOCK */}
      <section className="p-8 sm:p-12 rounded-3xl bg-[#181818] text-white flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-xl space-y-2 text-left">
          <span className="px-3 py-1 rounded-lg bg-[#FF5533] text-white text-xs font-medium inline-block">
            STAY UPDATED
          </span>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-white">
            Stay Ahead of the Latest Tech
          </h2>
          <p className="text-sm text-[#999999] font-normal">
            Get new product drops, exclusive deals and tech updates delivered straight to your inbox.
          </p>
        </div>

        <div className="w-full md:w-auto flex flex-col sm:flex-row items-center gap-3">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full sm:w-72 h-[48px] px-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-[#999999] outline-none focus:border-[#FF5533]"
          />
          <Button size="lg" className="w-full sm:w-auto h-[48px] px-6 rounded-xl bg-[#FF5533] hover:opacity-95 text-white font-medium">
            Subscribe →
          </Button>
        </div>
      </section>
    </div>
  );
}
