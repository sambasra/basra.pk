import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | Basra.pk",
  description: "Official Terms and Conditions for shopping on Basra.pk electronics marketplace in Pakistan.",
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 py-8 px-4">
      <div className="p-8 rounded-3xl bg-white border border-[#EAEAEA] shadow-xs space-y-4">
        <span className="px-3 py-1 rounded-full bg-[#FFE352] text-[#181818] text-xs font-bold uppercase tracking-wider">
          LEGAL &amp; AGREEMENT
        </span>
        <h1 className="text-3xl font-medium text-[#181818]">Terms &amp; Conditions</h1>
        <p className="text-sm text-[#666666] font-normal leading-relaxed">
          Welcome to <strong>Basra.pk</strong>. By placing an order or using our website, you agree to comply with the following Terms and Conditions.
        </p>
      </div>

      <div className="p-8 rounded-3xl bg-white border border-[#EAEAEA] space-y-6 text-sm text-[#181818] leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-xl font-medium text-[#181818]">1. Orders &amp; Pricing</h2>
          <p className="text-[#666666]">
            All prices listed on Basra.pk are in Pakistani Rupees (PKR) and include applicable taxes. We reserve the right to cancel or modify orders in the event of pricing errors or inventory unavailability.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-medium text-[#181818]">2. Payment Terms &amp; Advance Discount</h2>
          <p className="text-[#666666]">
            We accept Cash on Delivery (COD) and direct manual bank transfers via HBL, Meezan Bank, Easypaisa, JazzCash, NayaPay, and SadaPay. Customers choosing advance payment receive an instant <strong>Rs. 150 OFF</strong> discount.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-medium text-[#181818]">3. Nationwide Shipping &amp; Delivery</h2>
          <p className="text-[#666666]">
            Delivery is available across all cities in Pakistan. Standard shipping takes 2-4 business days. Standard delivery charge is Rs. 250 unless specified otherwise.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-medium text-[#181818]">4. Product Warranty Claims</h2>
          <p className="text-[#666666]">
            Products labeled with Official Warranty (Ronin, MEMO, Piva, JCell) are covered by a 6-month replacement warranty for manufacturing defects.
          </p>
        </section>
      </div>
    </div>
  );
}
