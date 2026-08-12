import React from "react";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Basra.pk",
  description: "Official Privacy Policy for Basra.pk Pakistan. How we protect your personal customer data and order information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 py-8 px-4">
      <div className="p-8 rounded-3xl bg-white border border-[#EAEAEA] shadow-xs space-y-4">
        <span className="px-3 py-1 rounded-full bg-[#FFE352] text-[#181818] text-xs font-bold uppercase tracking-wider">
          LEGAL &amp; SECURITY
        </span>
        <h1 className="text-3xl font-medium text-[#181818]">Privacy Policy</h1>
        <p className="text-sm text-[#666666] font-normal leading-relaxed">
          At <strong>Basra.pk</strong>, your privacy and data security are our top priorities. This Privacy Policy details how we collect, store, and safeguard your personal information across Pakistan.
        </p>
      </div>

      <div className="p-8 rounded-3xl bg-white border border-[#EAEAEA] space-y-6 text-sm text-[#181818] leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-xl font-medium text-[#181818]">1. Information We Collect</h2>
          <p className="text-[#666666]">
            When you place an order or create an account on Basra.pk, we collect essential details required for order delivery and verification, including your name, shipping address, mobile phone number, and email address.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-medium text-[#181818]">2. Payment Data Protection</h2>
          <p className="text-[#666666]">
            For Cash on Delivery (COD) and manual bank transfer payments (Meezan Bank, HBL, Easypaisa, JazzCash, NayaPay, SadaPay), we process your payment receipts solely to verify your transactions. We do not store sensitive bank credentials on our servers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-medium text-[#181818]">3. 100% Data Confidentiality</h2>
          <p className="text-[#666666]">
            We never sell, rent, or lease your personal information to third-party advertisers. Your phone number is only shared with our verified courier partners (Leopard, TCS, M&amp;P) for delivery notifications.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-medium text-[#181818]">4. Contact Our Data Protection Team</h2>
          <p className="text-[#666666]">
            If you have questions regarding your data or want to request account deletion, please contact us at <a href="mailto:info@basra.pk" className="text-[#FF5533] underline font-medium">info@basra.pk</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
