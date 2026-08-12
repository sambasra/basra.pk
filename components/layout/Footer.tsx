import React from "react";
import Link from "next/link";
import { SecurityCheckIcon, TruckDeliveryIcon, CustomerSupportIcon, Checkmark01Icon } from "@/components/ui/Icons";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F6F6F6] border-t border-[#EAEAEA] pt-12 pb-24 md:pb-12 text-[#666666] text-sm font-normal">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Horizontal Trust Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-8 border-b border-[#EAEAEA]">
          <div className="flex items-center gap-3">
            <TruckDeliveryIcon size={20} className="text-[#FF5533] shrink-0" />
            <div>
              <h4 className="font-medium text-[#181818] text-base">Nationwide Delivery</h4>
              <p className="text-[#999999] text-xs">Fast shipping across Lahore, Karachi, Islamabad &amp; all cities</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <SecurityCheckIcon size={20} className="text-[#FF5533] shrink-0" />
            <div>
              <h4 className="font-medium text-[#181818] text-base">Safe &amp; Verified Checkout</h4>
              <p className="text-[#999999] text-xs">Cash on Delivery &amp; Direct Bank Transfer with receipt upload</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <CustomerSupportIcon size={20} className="text-[#FF5533] shrink-0" />
            <div>
              <h4 className="font-medium text-[#181818] text-base">Customer Support</h4>
              <p className="text-[#999999] text-xs">Dedicated assistance via info@basra.pk &amp; WhatsApp</p>
            </div>
          </div>
        </div>

        {/* 28. Structured Footer Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand Info */}
          <div className="col-span-2 md:col-span-1 space-y-3">
            <Link href="/" className="inline-block">
              <span className="font-medium text-2xl tracking-tight text-[#181818]">
                Basra<span className="text-[#FF5533]">.pk</span>
              </span>
            </Link>
            <p className="leading-relaxed text-[#666666] text-xs max-w-xs font-normal">
              Authentic Pakistani electronics marketplace delivering original chargers, audio, semiconductor phone coolers, smart wearables, and computer gear.
            </p>
            <div className="flex items-center gap-2 pt-1 text-xs text-[#181818]">
              <span className="w-2 h-2 rounded-full bg-[#FF5533]" />
              <span>Verified Merchant</span>
            </div>
          </div>

          {/* Column 1: Shop */}
          <div>
            <h4 className="font-medium text-[#181818] mb-3 uppercase tracking-wider text-xs">Shop</h4>
            <ul className="space-y-2 text-xs font-normal">
              <li><Link href="/products" className="hover:text-[#FF5533] transition-colors">All Products</Link></li>
              <li><Link href="/categories" className="hover:text-[#FF5533] transition-colors">All Categories</Link></li>
              <li><Link href="/categories/cooling-fans" className="hover:text-[#FF5533] transition-colors">Mobile Cooling Fans</Link></li>
              <li><Link href="/categories/handsfrees" className="hover:text-[#FF5533] transition-colors">Ronin Handsfrees</Link></li>
              <li><Link href="/categories/earbuds" className="hover:text-[#FF5533] transition-colors">TWS Earbuds</Link></li>
            </ul>
          </div>

          {/* Column 2: Customer Care */}
          <div>
            <h4 className="font-medium text-[#181818] mb-3 uppercase tracking-wider text-xs">Customer Care</h4>
            <ul className="space-y-2 text-xs font-normal">
              <li><Link href="/account" className="hover:text-[#FF5533] transition-colors">Contact Support</Link></li>
              <li><Link href="/account" className="hover:text-[#FF5533] transition-colors">Order Tracking</Link></li>
              <li><Link href="/account" className="hover:text-[#FF5533] transition-colors">Bank Slip Upload</Link></li>
              <li><Link href="/refund-policy" className="hover:text-[#FF5533] transition-colors">Warranty &amp; Claims</Link></li>
              <li><Link href="/refund-policy" className="hover:text-[#FF5533] transition-colors">Shipping &amp; Returns</Link></li>
            </ul>
          </div>

          {/* Column 3: About */}
          <div>
            <h4 className="font-medium text-[#181818] mb-3 uppercase tracking-wider text-xs">About</h4>
            <ul className="space-y-2 text-xs font-normal">
              <li><Link href="/about" className="hover:text-[#FF5533] transition-colors">About Basra.pk</Link></li>
              <li><Link href="/why-shop" className="hover:text-[#FF5533] transition-colors">Why Shop Basra</Link></li>
              <li><Link href="/verified-sellers" className="hover:text-[#FF5533] transition-colors">Verified Seller Info</Link></li>
              <li><Link href="/about" className="hover:text-[#FF5533] transition-colors">Marketplace Standards</Link></li>
            </ul>
          </div>

          {/* Column 4: Legal & Payment */}
          <div>
            <h4 className="font-medium text-[#181818] mb-3 uppercase tracking-wider text-xs">Legal &amp; Payment</h4>
            <ul className="space-y-2 text-xs font-normal mb-3">
              <li><Link href="/privacy-policy" className="hover:text-[#FF5533] transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-[#FF5533] transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link href="/refund-policy" className="hover:text-[#FF5533] transition-colors">Refund Policy</Link></li>
            </ul>
            <div className="space-y-1 text-xs text-[#999999]">
              <span className="block font-medium text-[#181818]">Accepted Payment Methods:</span>
              <p className="leading-relaxed">Cash on Delivery (COD), HBL / Meezan Bank Transfer, Easypaisa, JazzCash, NayaPay, SadaPay</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-[#EAEAEA] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#999999]">
          <span>© {new Date().getFullYear()} Basra.pk Electronics Marketplace. All rights reserved.</span>
          <span>🇵🇰 Delivering Genuine Tech Across Pakistan</span>
        </div>
      </div>
    </footer>
  );
};
