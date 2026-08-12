"use client";

import React, { useState } from "react";
import { MOCK_PRODUCTS } from "@/data/mockProducts";
import { Variation01_SignatureSand } from "@/components/design/card-variations/Variation01_SignatureSand";
import { Variation02_HighDensityMarketplace } from "@/components/design/card-variations/Variation02_HighDensityMarketplace";
import { Variation03_ModernMinimalist } from "@/components/design/card-variations/Variation03_ModernMinimalist";
import { Variation04_SplitSurfaceHeader } from "@/components/design/card-variations/Variation04_SplitSurfaceHeader";
import { Variation05_WarmSandSectionCanvas } from "@/components/design/card-variations/Variation05_WarmSandSectionCanvas";
import { Variation06_MobileFirstCompact } from "@/components/design/card-variations/Variation06_MobileFirstCompact";

export default function ProductCardDesignExplorationPage() {
  const [activeSection, setActiveSection] = useState<string>("var-01");

  const sampleProducts = MOCK_PRODUCTS.slice(0, 4);

  const scrollTo = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const variations = [
    {
      id: "var-01",
      number: "01",
      name: "Basra Signature — Warm Sand Pod (#F3ECE0) & Soft White Canvas",
      badge: "Official Production Baseline",
      philosophy:
        "Individual card pods feature Warm Sand background (#F3ECE0) with a soft white inner image container (#FFFDF9). Creates a distinct warm hardware feel on a clean white page.",
      density: "Balanced Marketplace (Title 15px, Price 22-24px, Quantity Counter + Add CTA)",
      Component: Variation01_SignatureSand,
      wrapperBg: "bg-white",
    },
    {
      id: "var-02",
      number: "02",
      name: "High-Density Marketplace Grid — Neutral Surface (#F6F6F6)",
      badge: "Maximum Catalog Efficiency",
      philosophy:
        "AliExpress/Temu density adapted to Basra's clean color system. Card uses neutral #F6F6F6 image pod with minimal padding to display maximum items per viewport.",
      density: "High Density (Title 15px 2-line clamp, Price 20px, Compact Add CTA)",
      Component: Variation02_HighDensityMarketplace,
      wrapperBg: "bg-white",
    },
    {
      id: "var-03",
      number: "03",
      name: "Modern Minimalist — Frameless Pure White Layout",
      badge: "Clean Premium Tech",
      philosophy:
        "Removes all card borders and heavy fills. Product images rest inside soft #F6F6F6 pods, while titles, price hierarchy, and subtle text CTAs float on a seamless white background.",
      density: "Low Density / High Spacing (Title 16px, Price 24px, Text Link CTA)",
      Component: Variation03_ModernMinimalist,
      wrapperBg: "bg-white",
    },
    {
      id: "var-04",
      number: "04",
      name: "Split-Surface Header — Two-Tone Pod Structure",
      badge: "Structured Visual Grouping",
      philosophy:
        "Top image half is enclosed in a dedicated neutral #F6F6F6 pod with top discount/wishlist overlays. Bottom half is a crisp white footer with full-width primary CTA.",
      density: "Structured Medium (Title 15px, Price 22px, Full-width #FF5533 CTA)",
      Component: Variation04_SplitSurfaceHeader,
      wrapperBg: "bg-white",
    },
    {
      id: "var-05",
      number: "05",
      name: "Warm Sand Section Canvas (#F3ECE0) + Pure White Cards",
      badge: "Section Container Framed",
      philosophy:
        "The entire product section wrapper is filled with Warm Sand (#F3ECE0), while individual product cards are elevated pure white (#FFFFFF) with warm sand image pods.",
      density: "Section Framed (Title 16px, Price 22px, Quantity Selector)",
      Component: Variation05_WarmSandSectionCanvas,
      wrapperBg: "bg-[#F3ECE0] p-4 sm:p-6 rounded-2xl border border-[#E5DAC8]",
    },
    {
      id: "var-06",
      number: "06",
      name: "Mobile-First Compact — Touch & Availability Focused",
      badge: "2-Column Mobile Touch Optimized",
      philosophy:
        "Engineered specifically for 2-column smartphone displays. Features 44px+ touch targets, in-stock availability indicator dot, and consistent card baseline alignment.",
      density: "Mobile Touch Optimized (Title 15px, Price 20px, 44px Touch Button)",
      Component: Variation06_MobileFirstCompact,
      wrapperBg: "bg-white",
    },
  ];

  return (
    <div className="space-y-12 max-w-[1480px] mx-auto py-8 px-4 sm:px-6">
      {/* Header Section */}
      <div className="space-y-3 border-b border-[#EAEAEA] pb-6">
        <div className="flex items-center gap-3 flex-wrap">
          <h1 className="text-2xl sm:text-3xl font-medium text-[#181818]">
            Basra.pk — 6 Product Card Design Variations (01–06)
          </h1>
          <span className="px-3 py-1 rounded-full bg-[#FFE352] text-[#FF5533] text-sm font-medium border border-[#D0EDFC]">
            Inter 400/500 Standardized
          </span>
        </div>
        <p className="text-base text-[#666666] font-normal max-w-4xl leading-relaxed">
          Comparing 6 distinct, professionally engineered product card layouts for Basra.pk. Every variation respects strict color ratios (80–85% White, 10–15% Neutral Surfaces, 5% Primary Accent), 15px+ typography hierarchy, and clean baseline alignments.
        </p>

        {/* Color Ratio Guide */}
        <div className="pt-2 flex items-center gap-3 text-xs sm:text-sm font-normal text-[#666666] flex-wrap">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-[#EAEAEA]">
            <span className="w-3 h-3 rounded-full bg-white border border-[#CCCCCC]" />
            <span>White Foundation (80%)</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#F6F6F6] border border-[#EAEAEA]">
            <span className="w-3 h-3 rounded-full bg-[#F6F6F6] border border-[#CCCCCC]" />
            <span>Surface Pods (15%)</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#FFE352] border border-[#D0EDFC]">
            <span className="w-3 h-3 rounded-full bg-[#FF5533]" />
            <span>Primary Action #FF5533 (5%)</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#EAF7EC] border border-[#D1F2D6]">
            <span className="w-3 h-3 rounded-full bg-[#2F9E44]" />
            <span>Success / Stock #2F9E44</span>
          </div>
        </div>
      </div>

      {/* Sticky Navigation Bar */}
      <div className="sticky top-[74px] z-30 bg-white/95 backdrop-blur-sm py-3 border-b border-[#EAEAEA] overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2 font-medium text-sm sm:text-base min-w-max">
          {variations.map((v) => (
            <button
              key={v.id}
              onClick={() => scrollTo(v.id)}
              className={`px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
                activeSection === v.id
                  ? "bg-[#FF5533] text-white font-medium"
                  : "bg-[#F6F6F6] text-[#181818] hover:bg-[#EAEAEA] font-normal"
              }`}
            >
              Variation {v.number}
            </button>
          ))}
        </div>
      </div>

      {/* RENDER ALL 6 VARIATION SECTIONS */}
      <div className="space-y-16">
        {variations.map((v) => (
          <section id={v.id} key={v.id} className="space-y-5 pt-4 scroll-mt-28">
            <div className="flex items-start justify-between pb-3 border-b border-[#EAEAEA] flex-wrap gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#181818] text-white text-xs font-medium">
                    VARIATION {v.number}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-medium text-[#181818]">
                    {v.name}
                  </h2>
                </div>
                <p className="text-base text-[#666666] font-normal mt-1 max-w-3xl leading-relaxed">
                  {v.philosophy}
                </p>
              </div>

              <div className="flex flex-col items-end gap-1">
                <span className="text-xs font-medium text-[#FF5533] bg-[#FFE352] px-3 py-1 rounded-full border border-[#D0EDFC]">
                  {v.badge}
                </span>
                <span className="text-xs text-[#999999] font-normal">{v.density}</span>
              </div>
            </div>

            {/* Live Product Card Grid */}
            <div className={v.wrapperBg}>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {sampleProducts.map((p) => (
                  <v.Component key={p.id} product={p} />
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* MATRIX ANALYSIS TABLE */}
      <section className="pt-10 border-t border-[#EAEAEA] space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-medium text-[#181818]">6-Variation Evaluation &amp; Design Matrix</h2>
          <p className="text-base text-[#666666] font-normal">
            Side-by-side technical evaluation of layout structure, visual hierarchy, and interaction pattern per variation.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#EAEAEA]">
          <table className="w-full text-left border-collapse text-base font-normal">
            <thead>
              <tr className="bg-[#F6F6F6] text-[#181818] border-b border-[#EAEAEA] font-medium">
                <th className="p-4 font-medium">Variation</th>
                <th className="p-4 font-medium">Surface Treatment</th>
                <th className="p-4 font-medium">Image Container</th>
                <th className="p-4 font-medium">Title &amp; Price Hierarchy</th>
                <th className="p-4 font-medium">Primary CTA Interaction</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA] text-[#666666]">
              {variations.map((v) => (
                <tr key={v.id} className="hover:bg-[#FAF7F2]/50 transition-colors">
                  <td className="p-4 font-medium text-[#181818] whitespace-nowrap">
                    Variation {v.number}
                  </td>
                  <td className="p-4 text-[#181818] font-normal">{v.name.split("—")[1] || v.name}</td>
                  <td className="p-4">{v.philosophy.split(".")[0]}</td>
                  <td className="p-4">Title 15–16px (400), Price 20–24px (500)</td>
                  <td className="p-4 text-[#FF5533] font-medium">{v.density.split("(")[1]?.replace(")", "") || "Standard CTA"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
