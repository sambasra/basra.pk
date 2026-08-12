import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Why Shop on Basra.pk | Verified Advantages",
  description: "Discover why thousands of customers choose Basra.pk for mobile accessories in Pakistan.",
};

export default function WhyShopPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 py-8 px-4">
      <div className="p-8 rounded-3xl bg-white border border-[#EAEAEA] shadow-xs space-y-4">
        <span className="px-3 py-1 rounded-full bg-[#FFE352] text-[#181818] text-xs font-bold uppercase tracking-wider">
          CUSTOMER ADVANTAGES
        </span>
        <h1 className="text-3xl font-medium text-[#181818]">Why Shop on Basra.pk?</h1>
        <p className="text-sm text-[#666666] font-normal leading-relaxed">
          Discover the key benefits of shopping original electronics on Pakistan's verified marketplace.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white border border-[#EAEAEA] space-y-2">
          <h3 className="text-lg font-medium text-[#181818]">100% Genuine Guarantee</h3>
          <p className="text-sm text-[#666666]">
            Every product listed on Basra.pk is 100% authentic and sourced directly from official brand partners.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-[#EAEAEA] space-y-2">
          <h3 className="text-lg font-medium text-[#181818]">Save Rs. 150 on Advance Payments</h3>
          <p className="text-sm text-[#666666]">
            Pay via Easypaisa, JazzCash, NayaPay, SadaPay, or Bank Transfer and instantly save Rs. 150 per order.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-[#EAEAEA] space-y-2">
          <h3 className="text-lg font-medium text-[#181818]">Fast Dispatch Across Pakistan</h3>
          <p className="text-sm text-[#666666]">
            Orders are dispatched within 24 hours via premier courier services to all cities and towns.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-[#EAEAEA] space-y-2">
          <h3 className="text-lg font-medium text-[#181818]">6-Month Replacement Warranty</h3>
          <p className="text-sm text-[#666666]">
            Enjoy official manufacturer warranty coverage with easy online claim verification.
          </p>
        </div>
      </div>
    </div>
  );
}
