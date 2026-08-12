import React from "react";
import { Metadata } from "next";
import { MOCK_PRODUCTS } from "@/data/mockProducts";
import { ProductCard } from "@/components/product/ProductCard";
import Link from "next/link";
import { ChevronRightIcon, ZapIcon, ShieldCheckIcon, TruckDeliveryIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Mobile Phone Cooling Fans | MEMO & Pivo Semiconductor Coolers | Basra.pk",
  description: "Shop official MEMO & Pivo mobile phone semiconductor cooling fans in Pakistan. Models include MEMO CX10, CX16, CX20, CX21, CXZ07, CXZ08, CXZ08 Pro, CX15, CX17, CX19, Pivo B3, B25, X30.",
};

export default function MobileCoolingFansPage() {
  const coolingProducts = MOCK_PRODUCTS.filter((p) => p.categorySlug === "cooling-fans");

  return (
    <div className="space-y-8 py-4">
      {/* Breadcrumb Navigation */}
      <nav className="text-sm font-normal text-[#666666] flex items-center gap-2">
        <Link href="/" className="hover:text-[#FF5533]">Home</Link>
        <ChevronRightIcon size={14} />
        <Link href="/categories" className="hover:text-[#FF5533]">Categories</Link>
        <ChevronRightIcon size={14} />
        <span className="text-[#181818] font-medium">Mobile Cooling Fans</span>
      </nav>

      {/* Hero Category Banner (Primary Coral Red #FF5533) */}
      <div className="p-8 sm:p-10 rounded-3xl bg-[#FF5533] text-white space-y-4 shadow-xs relative overflow-hidden">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-lg bg-white text-[#FF5533] text-xs font-medium border border-[#EAEAEA]">
            GAMING ESSENTIALS
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-[#FFE352] text-[#FF5533] text-xs font-medium border border-[#FFDC3A]">
            13 VERIFIED MODELS
          </span>
        </div>

        <div className="max-w-2xl space-y-2">
          <h1 className="text-3xl sm:text-4xl font-medium text-white tracking-tight">
            Mobile Phone Semiconductor Cooling Fans
          </h1>
          <p className="text-base text-white/90 font-normal leading-relaxed">
            Official MEMO &amp; Pivo magnetic and clip-on phone radiators in Pakistan. Engineered with Peltier semiconductor freezing plates to prevent FPS drops, battery overheating, and thermal throttling.
          </p>
        </div>

        {/* Feature Badges */}
        <div className="flex flex-wrap items-center gap-4 pt-2 text-xs sm:text-sm font-medium text-white">
          <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-xs">
            <ZapIcon size={16} /> Instant 20°C Temperature Drop
          </span>
          <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-xs">
            <ShieldCheckIcon size={16} /> 6 Months Replacement Warranty
          </span>
          <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-xs">
            <TruckDeliveryIcon size={16} /> Fast Delivery Across Pakistan
          </span>
        </div>
      </div>

      {/* Product Catalog Grid — 1 Card per row on Mobile, 4 on Desktop */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
          <h2 className="text-xl sm:text-2xl font-medium text-[#181818]">
            All 13 Cooling Fan Models ({coolingProducts.length})
          </h2>
          <span className="text-sm text-[#666666] font-normal">100% Genuine MEMO &amp; Pivo Stock</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {coolingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Technical Model Comparison Table & Details */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[#F6F6F6] border border-[#EAEAEA] space-y-4">
        <h3 className="text-xl font-medium text-[#181818]">
          Cooling Fan Models Specifications Overview
        </h3>
        <p className="text-sm text-[#666666] font-normal">
          Explore detailed specs for all 13 models uploaded to Basra.pk: MEMO CX10, CX16, CX20, CX21, CXZ07, CXZ08, CXZ08 Pro, CX15, CX17, CX19, Pivo B3, Pivo B25, and Pivo X30.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-[#181818] border-collapse bg-white rounded-2xl overflow-hidden border border-[#EAEAEA]">
            <thead>
              <tr className="bg-[#181818] text-white font-medium">
                <th className="p-3.5">Model Name</th>
                <th className="p-3.5">Brand</th>
                <th className="p-3.5">Mounting Type</th>
                <th className="p-3.5">Cooling Tech</th>
                <th className="p-3.5">Price (PKR)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA]">
              {coolingProducts.map((p) => (
                <tr key={p.id} className="hover:bg-[#F6F6F6] transition-colors">
                  <td className="p-3.5 font-medium text-[#FF5533]">
                    <Link href={`/products/${p.slug}`} className="hover:underline">{p.title}</Link>
                  </td>
                  <td className="p-3.5 font-medium">{p.brand}</td>
                  <td className="p-3.5 text-[#666666]">{p.specs?.["Mounting"] || p.specs?.["Mount"] || "MagSafe / Clip"}</td>
                  <td className="p-3.5 text-[#666666]">{p.specs?.["Cooling Tech"] || p.specs?.["Engine"] || "Peltier Semiconductor"}</td>
                  <td className="p-3.5 font-medium text-[#181818]">Rs. {p.price.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
