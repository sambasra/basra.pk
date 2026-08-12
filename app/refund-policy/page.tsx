import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund & Return Policy | Basra.pk",
  description: "Official Refund and Return Policy for Basra.pk electronics marketplace in Pakistan.",
};

export default function RefundPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 py-8 px-4">
      <div className="p-8 rounded-3xl bg-white border border-[#EAEAEA] shadow-xs space-y-4">
        <span className="px-3 py-1 rounded-full bg-[#FFE352] text-[#181818] text-xs font-bold uppercase tracking-wider">
          CUSTOMER PROTECTION
        </span>
        <h1 className="text-3xl font-medium text-[#181818]">Refund &amp; Return Policy</h1>
        <p className="text-sm text-[#666666] font-normal leading-relaxed">
          We want you to be 100% satisfied with your purchase from <strong>Basra.pk</strong>. Here is our simple, hassle-free return and refund policy.
        </p>
      </div>

      <div className="p-8 rounded-3xl bg-white border border-[#EAEAEA] space-y-6 text-sm text-[#181818] leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-xl font-medium text-[#181818]">1. 7-Day Checking Warranty</h2>
          <p className="text-[#666666]">
            All electronics items ordered from Basra.pk include a 7-day checking warranty from the date of delivery. If you receive a damaged, defective, or incorrect product, contact us immediately.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-medium text-[#181818]">2. Eligibility for Returns</h2>
          <p className="text-[#666666]">
            Items must be in original condition with intact packaging, seals, and box accessories. Return shipping cost is covered by Basra.pk if the defect is confirmed.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-medium text-[#181818]">3. Instant Bank Refund Process</h2>
          <p className="text-[#666666]">
            Once the returned product passes quality inspection, refunds are processed within 24-48 hours directly to your Easypaisa, JazzCash, NayaPay, SadaPay, or Bank account.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-medium text-[#181818]">4. How to Request a Return</h2>
          <p className="text-[#666666]">
            To start a return or replacement request, email <a href="mailto:info@basra.pk" className="text-[#FF5533] underline font-medium">info@basra.pk</a> or contact customer support through your account dashboard.
          </p>
        </section>
      </div>
    </div>
  );
}
