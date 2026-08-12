import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verified Sellers Information | Basra.pk",
  description: "Learn about verified merchant standards and brand partnerships on Basra.pk.",
};

export default function VerifiedSellersPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 py-8 px-4">
      <div className="p-8 rounded-3xl bg-white border border-[#EAEAEA] shadow-xs space-y-4">
        <span className="px-3 py-1 rounded-full bg-[#FFE352] text-[#181818] text-xs font-bold uppercase tracking-wider">
          MERCHANT STANDARDS
        </span>
        <h1 className="text-3xl font-medium text-[#181818]">Verified Sellers &amp; Brand Partners</h1>
        <p className="text-sm text-[#666666] font-normal leading-relaxed">
          At <strong>Basra.pk</strong>, we enforce strict verification standards for every brand partner and merchant seller.
        </p>
      </div>

      <div className="p-8 rounded-3xl bg-white border border-[#EAEAEA] space-y-6 text-sm text-[#181818] leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-xl font-medium text-[#181818]">Official Brand Partners</h2>
          <p className="text-[#666666]">
            Our catalog features direct inventory from official brand importers including Ronin Pakistan, MEMO Gaming, Piva, and JCell.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-medium text-[#181818]">Verification Process</h2>
          <p className="text-[#666666]">
            Every seller must provide official business registration, serial number verification capability, and honor 6-month replacement warranty commitments.
          </p>
        </section>
      </div>
    </div>
  );
}
