import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Basra.pk | Pakistan's Verified Electronics Marketplace",
  description: "Learn about Basra.pk, Pakistan's leading verified mobile accessories & electronics marketplace.",
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 py-8 px-4">
      <div className="p-8 rounded-3xl bg-[#FF5533] text-white space-y-4 shadow-xs">
        <span className="px-3 py-1 rounded-full bg-[#FFE352] text-[#FF5533] text-xs font-bold uppercase tracking-wider inline-block">
          ABOUT OUR MARKETPLACE
        </span>
        <h1 className="text-3xl font-medium text-white">About Basra.pk</h1>
        <p className="text-base text-white/90 font-normal leading-relaxed">
          Basra.pk is Pakistan’s premier verified electronics ecommerce marketplace, delivering 100% genuine mobile cooling fans, handsfrees, earbuds, neckbands, headphones, cables, and power banks nationwide.
        </p>
      </div>

      <div className="p-8 rounded-3xl bg-white border border-[#EAEAEA] space-y-6 text-sm text-[#181818] leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-xl font-medium text-[#181818]">Our Mission</h2>
          <p className="text-[#666666]">
            Our mission is to eliminate counterfeit mobile accessories in Pakistan by offering 100% original brand gear (Ronin, MEMO, Piva, JCell) backed by official replacement warranties and transparent pricing.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-medium text-[#181818]">Why Customers Trust Basra.pk</h2>
          <ul className="list-disc list-inside space-y-2 text-[#666666]">
            <li><strong>Verified Brand Partners:</strong> Direct sourcing from official brand distributors.</li>
            <li><strong>Rs. 150 Advance Payment Savings:</strong> Instant discount on Easypaisa, JazzCash, NayaPay &amp; Bank Transfer.</li>
            <li><strong>Fast Nationwide Shipping:</strong> 2-4 business day delivery across all cities in Pakistan.</li>
            <li><strong>Hassle-Free Warranty Claims:</strong> Dedicated customer support portal for 6-month replacement claims.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
