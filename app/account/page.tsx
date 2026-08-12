"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  UserIcon,
  SecurityCheckIcon,
  PackageIcon,
  FavouriteIcon,
  Lock01Icon,
  Mail01Icon,
  CallIcon,
  Checkmark01Icon,
  ArrowRight01Icon,
  Upload01Icon,
  TruckDeliveryIcon,
  ShieldCheckIcon,
} from "@/components/ui/Icons";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { clsx } from "clsx";

export default function AccountPage() {
  const { showToast } = useToast();
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<"orders" | "addresses" | "receipt" | "settings">("orders");

  // Sign In Form State
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);

  // Sign Up Form State
  const [signUpName, setSignUpName] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpPhone, setSignUpPhone] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(true);

  // Receipt Upload State
  const [receiptOrderNo, setReceiptOrderNo] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      showToast("Please enter your email and password.", "error");
      return;
    }
    showToast("Welcome back! Signed in successfully.", "success");
    setIsLoggedIn(true);
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signUpName || !signUpEmail || !signUpPassword) {
      showToast("Please fill in all required fields.", "error");
      return;
    }
    showToast("Account created successfully! Welcome to Basra.pk", "success");
    setIsLoggedIn(true);
  };

  const handleReceiptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      showToast("Please select your bank receipt image file.", "error");
      return;
    }
    showToast("Payment receipt uploaded! Verification in progress.", "success");
    setSelectedFile(null);
    setReceiptOrderNo("");
  };

  // Mock Order History
  const mockOrders = [
    {
      id: "ORD-98241",
      date: "August 10, 2026",
      items: "MEMO CX10 Magnetic Phone Cooler (1x)",
      status: "In Transit",
      statusColor: "bg-[#FFE352] text-[#FF5533]",
      total: 3490,
      trackingNo: "PK-LEO-88219",
    },
    {
      id: "ORD-87102",
      date: "July 28, 2026",
      items: "Anker Soundcore Space A40 Earbuds (1x)",
      status: "Delivered",
      statusColor: "bg-[#181818] text-white",
      total: 14990,
      trackingNo: "PK-TCS-90123",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-6 px-4">
      {/* Header Banner (Clean & Minimal) */}
      <div className="text-center space-y-2 pb-4">
        <h1 className="text-3xl sm:text-4xl font-medium text-[#181818]">
          {isLoggedIn ? "My Account Dashboard" : authMode === "login" ? "Sign In to Your Account" : "Create New Account"}
        </h1>
        {isLoggedIn && (
          <button
            onClick={() => {
              setIsLoggedIn(false);
              showToast("Signed out successfully.", "info");
            }}
            className="px-4 py-2 rounded-xl bg-[#F6F6F6] text-[#181818] hover:bg-[#FF5533] hover:text-white text-sm font-medium transition-colors border border-[#EAEAEA] mt-2 cursor-pointer"
          >
            Sign Out
          </button>
        )}
      </div>

      {/* AUTHENTICATION PORTAL (IF NOT LOGGED IN) */}
      {!isLoggedIn ? (
        <div className="max-w-xl mx-auto">
          {/* Interactive Form Box */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EAEAEA] shadow-xs space-y-6">
            {/* Mode Switcher Tabs */}
            <div className="grid grid-cols-2 p-1.5 rounded-2xl bg-[#F6F6F6] border border-[#EAEAEA]">
              <button
                type="button"
                onClick={() => setAuthMode("login")}
                className={clsx(
                  "py-3 rounded-xl text-base font-medium transition-all cursor-pointer",
                  authMode === "login"
                    ? "bg-[#FF5533] text-white shadow-xs"
                    : "text-[#666666] hover:text-[#181818]"
                )}
              >
                Sign In / Login
              </button>
              <button
                type="button"
                onClick={() => setAuthMode("signup")}
                className={clsx(
                  "py-3 rounded-xl text-base font-medium transition-all cursor-pointer",
                  authMode === "signup"
                    ? "bg-[#FF5533] text-white shadow-xs"
                    : "text-[#666666] hover:text-[#181818]"
                )}
              >
                Create Account
              </button>
            </div>

            {/* FORM 1: SIGN IN / LOGIN */}
            {authMode === "login" ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-[#181818]">
                    Email Address or Phone Number
                  </label>
                  <div className="relative flex items-center">
                    <Mail01Icon size={18} className="absolute left-3.5 text-[#999999]" />
                    <input
                      type="text"
                      required
                      placeholder="name@example.com or 03XXXXXXXXX"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full h-[46px] pl-10 pr-4 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] focus:border-[#FF5533] focus:bg-white text-base text-[#181818] outline-none transition-all font-normal"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-sm font-medium text-[#181818]">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => showToast("Password reset link sent to your email.", "info")}
                      className="text-xs font-normal text-[#FF5533] hover:underline"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="relative flex items-center">
                    <Lock01Icon size={18} className="absolute left-3.5 text-[#999999]" />
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full h-[46px] pl-10 pr-4 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] focus:border-[#FF5533] focus:bg-white text-base text-[#181818] outline-none transition-all font-normal"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer select-none text-sm text-[#666666]">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded border-[#EAEAEA] text-[#FF5533] focus:ring-[#FF5533]"
                    />
                    <span>Remember me on this browser</span>
                  </label>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-[50px] rounded-xl bg-[#FF5533] hover:opacity-95 text-white font-medium text-base shadow-xs mt-2 cursor-pointer"
                >
                  Sign In to Account
                  <ArrowRight01Icon size={18} className="ml-1" />
                </Button>
              </form>
            ) : (
              /* FORM 2: CREATE ACCOUNT / SIGN UP */
              <form onSubmit={handleSignUpSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-[#181818]">Full Name</label>
                  <div className="relative flex items-center">
                    <UserIcon size={18} className="absolute left-3.5 text-[#999999]" />
                    <input
                      type="text"
                      required
                      placeholder="Sameer Ahmad"
                      value={signUpName}
                      onChange={(e) => setSignUpName(e.target.value)}
                      className="w-full h-[46px] pl-10 pr-4 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] focus:border-[#FF5533] focus:bg-white text-base text-[#181818] outline-none transition-all font-normal"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-[#181818]">Email Address</label>
                    <div className="relative flex items-center">
                      <Mail01Icon size={18} className="absolute left-3.5 text-[#999999]" />
                      <input
                        type="email"
                        required
                        placeholder="name@example.com"
                        value={signUpEmail}
                        onChange={(e) => setSignUpEmail(e.target.value)}
                        className="w-full h-[46px] pl-10 pr-4 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] focus:border-[#FF5533] focus:bg-white text-base text-[#181818] outline-none transition-all font-normal"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-[#181818]">Mobile Number</label>
                    <div className="relative flex items-center">
                      <CallIcon size={18} className="absolute left-3.5 text-[#999999]" />
                      <input
                        type="tel"
                        required
                        placeholder="0300 1234567"
                        value={signUpPhone}
                        onChange={(e) => setSignUpPhone(e.target.value)}
                        className="w-full h-[46px] pl-10 pr-4 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] focus:border-[#FF5533] focus:bg-white text-base text-[#181818] outline-none transition-all font-normal"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-[#181818]">Password</label>
                  <div className="relative flex items-center">
                    <Lock01Icon size={18} className="absolute left-3.5 text-[#999999]" />
                    <input
                      type="password"
                      required
                      placeholder="At least 6 characters"
                      value={signUpPassword}
                      onChange={(e) => setSignUpPassword(e.target.value)}
                      className="w-full h-[46px] pl-10 pr-4 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] focus:border-[#FF5533] focus:bg-white text-base text-[#181818] outline-none transition-all font-normal"
                    />
                  </div>
                </div>

                <label className="flex items-center gap-2 cursor-pointer select-none text-xs text-[#666666] pt-1">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="w-4 h-4 rounded border-[#EAEAEA] text-[#FF5533] focus:ring-[#FF5533]"
                  />
                  <span>I agree to Basra.pk Terms of Service &amp; Privacy Policy</span>
                </label>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-[50px] rounded-xl bg-[#FF5533] hover:opacity-95 text-white font-medium text-base shadow-xs mt-2 cursor-pointer"
                >
                  Create Basra.pk Account
                  <ArrowRight01Icon size={18} className="ml-1" />
                </Button>
              </form>
            )}
          </div>
        </div>
      ) : (
        /* LOGGED IN CUSTOMER DASHBOARD */
        <div className="space-y-6">
          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 border-b border-[#EAEAEA] pb-3 overflow-x-auto no-scrollbar font-medium">
            <button
              onClick={() => setActiveTab("orders")}
              className={clsx(
                "px-5 py-2.5 rounded-xl text-sm transition-all whitespace-nowrap",
                activeTab === "orders" ? "bg-[#FF5533] text-white shadow-xs" : "bg-[#F6F6F6] text-[#181818] hover:bg-[#EFEFEF]"
              )}
            >
              My Orders (2)
            </button>

            <button
              onClick={() => setActiveTab("receipt")}
              className={clsx(
                "px-5 py-2.5 rounded-xl text-sm transition-all whitespace-nowrap",
                activeTab === "receipt" ? "bg-[#FF5533] text-white shadow-xs" : "bg-[#F6F6F6] text-[#181818] hover:bg-[#EFEFEF]"
              )}
            >
              Upload Bank Receipt
            </button>

            <button
              onClick={() => setActiveTab("addresses")}
              className={clsx(
                "px-5 py-2.5 rounded-xl text-sm transition-all whitespace-nowrap",
                activeTab === "addresses" ? "bg-[#FF5533] text-white shadow-xs" : "bg-[#F6F6F6] text-[#181818] hover:bg-[#EFEFEF]"
              )}
            >
              Saved Addresses
            </button>

            <button
              onClick={() => setActiveTab("settings")}
              className={clsx(
                "px-5 py-2.5 rounded-xl text-sm transition-all whitespace-nowrap",
                activeTab === "settings" ? "bg-[#FF5533] text-white shadow-xs" : "bg-[#F6F6F6] text-[#181818] hover:bg-[#EFEFEF]"
              )}
            >
              Account Settings
            </button>
          </div>

          {/* TAB 1: MY ORDERS & TRACKING */}
          {activeTab === "orders" && (
            <div className="space-y-4">
              <h3 className="text-xl font-medium text-[#181818]">Recent Electronics Orders</h3>
              <div className="space-y-4">
                {mockOrders.map((ord) => (
                  <div key={ord.id} className="p-6 rounded-2xl bg-white border border-[#EAEAEA] shadow-xs space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAEAEA] pb-3">
                      <div>
                        <span className="font-medium text-base text-[#181818]">{ord.id}</span>
                        <span className="text-xs text-[#999999] block font-normal">Ordered on {ord.date}</span>
                      </div>
                      <span className={clsx("px-3 py-1 rounded-lg text-xs font-medium", ord.statusColor)}>
                        {ord.status}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm text-[#666666]">
                      <span>{ord.items}</span>
                      <span className="font-medium text-[#181818]">Rs. {ord.total.toLocaleString()}</span>
                    </div>

                    <div className="pt-2 flex items-center justify-between border-t border-[#EAEAEA]">
                      <span className="text-xs text-[#999999] font-mono">Tracking: {ord.trackingNo}</span>
                      <button
                        onClick={() => showToast(`Tracking order ${ord.id}...`, "info")}
                        className="px-4 py-2 rounded-xl bg-[#181818] text-white text-xs font-medium hover:bg-[#333333] flex items-center gap-1.5 transition-colors"
                      >
                        <TruckDeliveryIcon size={14} /> Track Parcel
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: UPLOAD BANK RECEIPT */}
          {activeTab === "receipt" && (
            <form onSubmit={handleReceiptSubmit} className="max-w-xl bg-white p-6 sm:p-8 rounded-3xl border border-[#EAEAEA] space-y-4 shadow-xs">
              <h3 className="text-xl font-medium text-[#181818]">Upload Bank Transfer Receipt</h3>
              <p className="text-sm text-[#666666] font-normal">
                Upload your payment screenshot or slip for Meezan/HBL bank transfer verification.
              </p>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#181818]">Order Reference Number</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. ORD-98241"
                  value={receiptOrderNo}
                  onChange={(e) => setReceiptOrderNo(e.target.value)}
                  className="w-full h-[46px] px-4 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] text-base text-[#181818] outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#181818]">Select Receipt Image / PDF</label>
                <div className="border-2 border-dashed border-[#EAEAEA] hover:border-[#FF5533] rounded-2xl p-6 text-center cursor-pointer bg-[#F6F6F6] transition-colors relative">
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <Upload01Icon size={32} className="mx-auto text-[#FF5533] mb-2" />
                  <p className="text-sm font-medium text-[#181818]">
                    {selectedFile ? selectedFile.name : "Click to select or drag payment receipt here"}
                  </p>
                  <p className="text-xs text-[#999999] pt-1">Supports JPG, PNG, WEBP &amp; PDF (Max 10MB)</p>
                </div>
              </div>

              <Button type="submit" size="lg" className="w-full h-[50px] rounded-xl bg-[#FF5533] hover:opacity-95 text-white font-medium text-base shadow-xs pt-2">
                Submit Receipt for Verification
              </Button>
            </form>
          )}

          {/* TAB 3: SAVED ADDRESSES */}
          {activeTab === "addresses" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-medium text-[#181818]">Delivery Addresses</h3>
                <button
                  onClick={() => showToast("Address form opened", "info")}
                  className="px-4 py-2 rounded-xl bg-[#FF5533] text-white text-xs font-medium hover:opacity-95"
                >
                  + Add New Address
                </button>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-[#EAEAEA] shadow-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-base text-[#181818]">Default Shipping Address</span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-[#FFE352] text-[#FF5533] text-xs font-medium">PRIMARY</span>
                </div>
                <p className="text-sm text-[#666666]">House #42, Main Anarkali Bazaar, Narowal, Punjab 51600, PK</p>
                <p className="text-xs text-[#999999]">Phone: 0300 1234567</p>
              </div>
            </div>
          )}

          {/* TAB 4: ACCOUNT SETTINGS */}
          {activeTab === "settings" && (
            <div className="p-6 rounded-3xl bg-white border border-[#EAEAEA] shadow-xs space-y-4 max-w-xl">
              <h3 className="text-xl font-medium text-[#181818]">Security &amp; Preferences</h3>
              <div className="space-y-3 text-sm text-[#666666]">
                <div className="flex items-center justify-between p-3 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA]">
                  <span>Two-Factor Security Authentication</span>
                  <span className="text-[#FF5533] font-medium">Enabled</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA]">
                  <span>Email Order Notifications</span>
                  <span className="text-[#FF5533] font-medium">Active</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
