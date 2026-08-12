"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { MOCK_PRODUCTS } from "@/data/mockProducts";
import { useToast } from "@/components/ui/Toast";
import {
  FavouriteIcon,
  StarIcon,
  ShoppingBag01Icon,
  CompareIcon,
  Share01Icon,
  ChevronRightIcon,
  TruckDeliveryIcon,
  Checkmark01Icon,
  ZapIcon,
  HelpCircleIcon,
  Add01Icon,
  Remove01Icon,
  SparklesIcon,
  ShieldCheckIcon,
} from "@/components/ui/Icons";
import { clsx } from "clsx";

// OFFICIAL 5-COLOR MASTER PALETTE
export interface Master5Token {
  id: number;
  name: string;
  hex: string;
  role: string;
  textDark?: boolean;
}

export const MASTER_5_TOKENS: Master5Token[] = [
  { id: 1, name: "Pure White", hex: "#FFFFFF", role: "Page background, card background & clean component base", textDark: true },
  { id: 2, name: "Charcoal Black", hex: "#181818", role: "Primary dark typography, major headings, product titles & dark buttons" },
  { id: 3, name: "Sunshine Yellow", hex: "#FFE352", role: "QUANTITY SELECTOR FILL (Design 01), deal highlights, announcement bar text", textDark: true },
  { id: 4, name: "Primary Coral Red", hex: "#FF5533", role: "Flash deal urgency bars, discount callout badges & Add to Cart buy buttons" },
  { id: 5, name: "Neutral Grey", hex: "#666666", role: "SUPPORTING NEUTRAL: Subtitles, breadcrumbs, specifications labels & old strikethrough price", textDark: true },
];

export default function Master5ColorPalettePage() {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<"pdp" | "card" | "palette">("pdp");
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const product = MOCK_PRODUCTS[0]; // Anker Soundcore Space A40
  const [qty, setQty] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(product.variants?.[0]);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Gallery image index & wiper slide state
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<"left" | "right">("right");
  const [isSliding, setIsSliding] = useState(false);

  // Custom interactive toggles & switchers
  const [warrantyProtection, setWarrantyProtection] = useState(true);
  const [giftWrapToggle, setGiftWrapToggle] = useState(false);
  const [selectedEdition, setSelectedEdition] = useState<"standard" | "pro">("standard");

  // Live countdown timer state
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 28, seconds: 51 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const changeImage = (newIdx: number, dir: "left" | "right") => {
    if (newIdx === currentImgIndex || isSliding) return;
    setSlideDirection(dir);
    setIsSliding(true);
    setTimeout(() => {
      setCurrentImgIndex(newIdx);
      setIsSliding(false);
    }, 200);
  };

  const nextImage = () => {
    const nextIdx = (currentImgIndex + 1) % product.images.length;
    changeImage(nextIdx, "right");
  };

  const prevImage = () => {
    const prevIdx = (currentImgIndex - 1 + product.images.length) % product.images.length;
    changeImage(prevIdx, "left");
  };

  const copyToClipboard = (hex: string, name: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      showToast(`Copied ${name} (${hex}) to clipboard!`, "success");
      setTimeout(() => setCopiedHex(null), 2000);
    }
  };

  return (
    <div className="space-y-10 max-w-[1480px] mx-auto py-8 px-4 sm:px-6 bg-[#FFFFFF] min-h-screen text-[#181818]">
      {/* Header Overview */}
      <div className="space-y-4 border-b border-[#EAEAEA] pb-6">
        <div className="flex items-center gap-3 flex-wrap">
          <h1 className="text-2xl sm:text-3xl font-medium text-[#181818]">
            Basra.pk — OFFICIAL 5-COLOR MASTER DEMO
          </h1>
          <span className="px-3.5 py-1 rounded-full bg-[#FFE352] text-[#FF5533] text-sm font-medium border border-[#FFDC3A]">
            OFFICIAL 5 COLORS (#FFFFFF, #181818, #FFE352, #FF5533, #666666)
          </span>
        </div>
        <p className="text-base text-[#666666] font-normal max-w-4xl leading-relaxed">
          Zero emojis used. Pure HugeIcons library only. Header search input height aligned to logo height (`h-[44px]`). Coral Red primary background with Sunshine Yellow text callouts!
        </p>

        {/* Navigation Mode Bar */}
        <div className="flex items-center gap-3 pt-2 font-medium text-base overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab("pdp")}
            className={clsx(
              "px-5 py-2.5 rounded-xl transition-all whitespace-nowrap",
              activeTab === "pdp"
                ? "bg-[#FF5533] text-[#FFFFFF] font-medium shadow-xs"
                : "bg-[#F6F6F6] text-[#181818] font-normal hover:bg-[#EFEFEF]"
            )}
          >
            Single Product Detail Page (PDP)
          </button>

          <button
            onClick={() => setActiveTab("card")}
            className={clsx(
              "px-5 py-2.5 rounded-xl transition-all whitespace-nowrap",
              activeTab === "card"
                ? "bg-[#FF5533] text-[#FFFFFF] font-medium shadow-xs"
                : "bg-[#F6F6F6] text-[#181818] font-normal hover:bg-[#EFEFEF]"
            )}
          >
            Single Product Card
          </button>

          <button
            onClick={() => setActiveTab("palette")}
            className={clsx(
              "px-5 py-2.5 rounded-xl transition-all whitespace-nowrap",
              activeTab === "palette"
                ? "bg-[#FF5533] text-[#FFFFFF] font-medium shadow-xs"
                : "bg-[#F6F6F6] text-[#181818] font-normal hover:bg-[#EFEFEF]"
            )}
          >
            Official 5 Color Swatches
          </button>
        </div>
      </div>

      {/* MODE 1: SINGLE PRODUCT DETAIL PAGE (PDP) DEMO */}
      {activeTab === "pdp" && (
        <section className="space-y-10 bg-[#FFFFFF] p-6 sm:p-8 rounded-3xl border border-[#EAEAEA]">
          {/* Breadcrumb Navigation (Neutral Grey #666666) */}
          <nav className="text-[15px] font-normal text-[#666666] flex items-center gap-2 flex-wrap">
            <Link href="/" className="hover:text-[#FF5533]">Home</Link>
            <ChevronRightIcon size={14} />
            <Link href="/categories" className="hover:text-[#FF5533]">Categories</Link>
            <ChevronRightIcon size={14} />
            <span className="text-[#FF5533] font-medium">{product.category}</span>
            <ChevronRightIcon size={14} />
            <span className="text-[#181818] font-medium truncate max-w-[280px]">{product.title}</span>
          </nav>

          {/* Main 2-Column Marketplace PDP Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* LEFT: Product Gallery Media with WIPER SLIDE ANIMATION */}
            <div className="lg:col-span-7 flex flex-col md:flex-row gap-4">
              {/* Vertical Thumbnails */}
              <div className="hidden md:flex flex-col gap-2.5 shrink-0">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => changeImage(idx, idx > currentImgIndex ? "right" : "left")}
                    className={clsx(
                      "relative w-18 h-18 rounded-xl overflow-hidden bg-[#F6F6F6] p-1 shrink-0 transition-transform border border-[#EAEAEA]",
                      currentImgIndex === idx ? "scale-105 border-[#FF5533]" : "opacity-70 hover:opacity-100"
                    )}
                  >
                    <Image src={img} alt={`Thumb ${idx}`} fill className="object-cover" unoptimized />
                  </button>
                ))}
              </div>

              {/* Large Main Image Container with Wiper Slide Effect */}
              <div className="relative w-full aspect-square max-h-[600px] rounded-2xl overflow-hidden bg-[#F6F6F6] flex-1 p-4 flex items-center justify-center border border-[#EAEAEA] group">
                <div className="relative w-full h-full rounded-xl bg-[#FFFFFF] overflow-hidden border border-[#EAEAEA]">
                  {/* Image Element with Wiper Slide Transition */}
                  <div
                    className={clsx(
                      "w-full h-full relative transition-all duration-300 ease-in-out transform",
                      isSliding
                        ? slideDirection === "right"
                          ? "-translate-x-full opacity-0"
                          : "translate-x-full opacity-0"
                        : "translate-x-0 opacity-100"
                    )}
                  >
                    <Image
                      src={product.images[currentImgIndex]}
                      alt={product.title}
                      fill
                      className="object-contain p-6"
                      priority
                      unoptimized
                    />
                  </div>
                </div>

                {/* Wiper Navigation Buttons */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#181818] text-[#FFFFFF] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                  aria-label="Previous Image"
                >
                  <ChevronRightIcon size={20} className="rotate-180" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#181818] text-[#FFFFFF] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                  aria-label="Next Image"
                >
                  <ChevronRightIcon size={20} />
                </button>
              </div>
            </div>

            {/* RIGHT: Commerce Info Column */}
            <div className="lg:col-span-5 space-y-6">
              {/* Title & Brand Tag (Coral Red #FF5533 Badge) */}
              <div className="space-y-2">
                <span className="text-xs font-medium text-[#FFFFFF] bg-[#FF5533] px-3 py-1 rounded-full inline-block">
                  {product.brand} • OFFICIAL BRAND
                </span>
                <div className="flex items-start justify-between gap-4 pt-1">
                  <h1 className="text-2xl sm:text-3xl font-normal text-[#181818] leading-snug">
                    {product.title}
                  </h1>
                  <button className="p-2.5 rounded-lg text-[#666666] hover:text-[#181818] bg-[#F6F6F6] border border-[#EAEAEA]">
                    <Share01Icon size={20} />
                  </button>
                </div>

                {/* SHORT DESCRIPTION UNDER TITLE (Neutral Grey #666666) */}
                <p className="text-base text-[#666666] font-normal leading-relaxed pt-2">
                  {product.shortDescription || "Adaptive Active Noise Cancelling (ANC) earbuds with 50-hour total playtime, LDAC Hi-Res wireless audio, and 6-mic AI call enhancement."}
                </p>
              </div>

              {/* Rating & In-Stock Status Bar */}
              <div className="flex items-center gap-3 text-[15px] text-[#666666]">
                <div className="flex items-center gap-1 font-medium text-[#181818]">
                  <StarIcon size={16} className="text-[#FF5533] fill-[#FF5533]" />
                  <span>{product.rating}</span>
                  <span className="text-[#999999]">({product.reviewCount} reviews)</span>
                </div>
                <span>•</span>
                <span className="text-[#FF5533] font-medium flex items-center gap-1">
                  <Checkmark01Icon size={14} className="text-[#FF5533]" /> In Stock &amp; Ready to Ship
                </span>
              </div>

              {/* Banner 1: Primary Coral Red (#FF5533) BG with Sunshine Yellow (#FFE352) Text Ticker Bar */}
              <div className="px-4 py-3 rounded-xl bg-[#FF5533] text-[#FFE352] flex items-center justify-between gap-2 shadow-xs border border-[#E64422]">
                <span className="text-lg sm:text-xl font-medium tracking-tight text-[#FFE352]">80% OFF</span>
                <div className="flex items-center gap-2 text-sm sm:text-base font-normal text-[#FFE352]">
                  <span className="flex items-center gap-1">
                    <ZapIcon size={16} className="text-[#FFE352]" />
                    <span>Sale Might End In</span>
                  </span>
                  <span className="font-medium text-lg sm:text-xl tracking-tight text-[#FFE352] font-mono">
                    {String(timeLeft.hours).padStart(2, "0")}h {String(timeLeft.minutes).padStart(2, "0")}m {String(timeLeft.seconds).padStart(2, "0")}s
                  </span>
                </div>
              </div>

              {/* Price Box */}
              <div className="space-y-1 p-4 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA]">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl sm:text-4xl font-medium text-[#FF5533]">
                    Rs. {product.price.toLocaleString()}
                  </span>
                  <span className="text-xl text-[#999999] line-through font-normal">
                    Rs. {product.oldPrice?.toLocaleString()}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FFE352] text-[#FF5533] text-xs font-medium border border-[#FFDC3A]">
                    SAVE {product.discountPercentage}%
                  </span>
                </div>
                <p className="text-xs text-[#666666] font-normal">Prices inclusive of all taxes &amp; nationwide delivery options</p>
              </div>

              {/* CUSTOM MODEL / EDITION SWITCHER */}
              <div className="space-y-2 pt-2">
                <label className="block text-xs font-medium uppercase tracking-wider text-[#666666]">
                  Select Hardware Edition:
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setSelectedEdition("standard")}
                    className={clsx(
                      "p-3 rounded-xl text-left transition-all border",
                      selectedEdition === "standard"
                        ? "bg-[#FFE352] text-[#FF5533] border-[#FFDC3A]"
                        : "bg-[#FFFFFF] text-[#181818] border-[#EAEAEA] hover:bg-[#F6F6F6]"
                    )}
                  >
                    <div className="text-sm font-medium">Standard Edition</div>
                    <div className="text-xs text-[#666666]">50H Playtime • AAC Codec</div>
                  </button>

                  <button
                    onClick={() => setSelectedEdition("pro")}
                    className={clsx(
                      "p-3 rounded-xl text-left transition-all border",
                      selectedEdition === "pro"
                        ? "bg-[#FFE352] text-[#FF5533] border-[#FFDC3A]"
                        : "bg-[#FFFFFF] text-[#181818] border-[#EAEAEA] hover:bg-[#F6F6F6]"
                    )}
                  >
                    <div className="text-sm font-medium">Pro LDAC Edition</div>
                    <div className="text-xs text-[#666666]">+ Hi-Res Audio • Wireless Charging</div>
                  </button>
                </div>
              </div>

              {/* CUSTOM INTERACTIVE TOGGLES (WARRANTY & GIFT WRAP) */}
              <div className="space-y-3 pt-2">
                {/* Toggle 1: 12-Month Official Warranty Protection */}
                <div className="p-3.5 rounded-xl bg-[#F6F6F6] flex items-center justify-between gap-3 border border-[#EAEAEA]">
                  <div className="space-y-0.5">
                    <span className="text-sm font-medium text-[#181818] block">
                      12 Months Official Replacement Warranty
                    </span>
                    <span className="text-xs text-[#666666] block">
                      Includes instant doorstep pick &amp; replacement across Pakistan
                    </span>
                  </div>

                  <button
                    onClick={() => setWarrantyProtection(!warrantyProtection)}
                    className={clsx(
                      "w-12 h-6 rounded-full p-1 transition-colors relative shrink-0",
                      warrantyProtection ? "bg-[#FF5533]" : "bg-[#181818]"
                    )}
                  >
                    <div
                      className={clsx(
                        "w-4 h-4 rounded-full bg-[#FFFFFF] transition-transform",
                        warrantyProtection ? "translate-x-6" : "translate-x-0"
                      )}
                    />
                  </button>
                </div>

                {/* Toggle 2: Gift Wrap & Personalized Card */}
                <div className="p-3.5 rounded-xl bg-[#F6F6F6] flex items-center justify-between gap-3 border border-[#EAEAEA]">
                  <div className="space-y-0.5">
                    <span className="text-sm font-medium text-[#181818] block">
                      Add Premium Gift Wrapping (+Rs. 250)
                    </span>
                    <span className="text-xs text-[#666666] block">
                      Custom gift box with printed greeting card
                    </span>
                  </div>

                  <button
                    onClick={() => setGiftWrapToggle(!giftWrapToggle)}
                    className={clsx(
                      "w-12 h-6 rounded-full p-1 transition-colors relative shrink-0",
                      giftWrapToggle ? "bg-[#FF5533]" : "bg-[#181818]"
                    )}
                  >
                    <div
                      className={clsx(
                        "w-4 h-4 rounded-full bg-[#FFFFFF] transition-transform",
                        giftWrapToggle ? "translate-x-6" : "translate-x-0"
                      )}
                    />
                  </button>
                </div>
              </div>

              {/* Fast Shipping & Trust Strip */}
              <div className="p-3.5 rounded-xl bg-[#F6F6F6] text-sm font-medium text-[#181818] flex items-center justify-between gap-2 border border-[#EAEAEA]">
                <div className="flex items-center gap-2">
                  <TruckDeliveryIcon size={18} className="text-[#FF5533]" />
                  <span>Free Express Delivery</span>
                </div>
                <span className="text-[#CCCCCC]">|</span>
                <div className="flex items-center gap-2">
                  <Checkmark01Icon size={16} className="text-[#FF5533]" />
                  <span>Manual Bank Transfer</span>
                </div>
              </div>

              {/* Selectable Variants */}
              {product.variants && (
                <div className="space-y-3 pt-1">
                  <label className="block text-xs font-medium uppercase tracking-wider text-[#666666]">
                    Color Variation: <span className="text-[#181818] font-medium">{selectedVariant?.title}</span>
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {product.variants.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => setSelectedVariant(v)}
                        className={clsx(
                          "px-4 py-2.5 rounded-lg text-sm font-medium transition-all border h-[44px]",
                          selectedVariant?.id === v.id
                            ? "bg-[#FFE352] text-[#FF5533] border-[#FFDC3A]"
                            : "bg-[#FFFFFF] text-[#181818] border-[#EAEAEA] hover:bg-[#F6F6F6]"
                        )}
                      >
                        {v.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* FINAL APPROVED QUANTITY SELECTOR (SUNSHINE YELLOW FILLED PILL STEPPER bg-[#FFE352]) */}
              <div className="flex items-center justify-between gap-4 pt-1">
                <span className="text-sm font-medium text-[#181818]">Quantity:</span>
                <div className="flex items-center gap-2 bg-[#FFE352] p-1.5 rounded-full shadow-xs border border-[#FFDC3A]">
                  <button
                    onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                    className="w-9 h-9 rounded-full bg-[#FFFFFF] text-[#181818] flex items-center justify-center hover:bg-[#FF5533] hover:text-[#FFFFFF] transition-colors"
                  >
                    <Remove01Icon size={16} />
                  </button>
                  <span className="w-10 text-center text-base font-medium text-[#FF5533]">{qty}</span>
                  <button
                    onClick={() => setQty((prev) => prev + 1)}
                    className="w-9 h-9 rounded-full bg-[#FFFFFF] text-[#181818] flex items-center justify-center hover:bg-[#FF5533] hover:text-[#FFFFFF] transition-colors"
                  >
                    <Add01Icon size={16} />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={() => showToast(`Added ${qty}x to cart`, "success")}
                    className="sm:col-span-2 rounded-xl font-medium h-[52px] text-base bg-[#FF5533] hover:bg-[#E64422] text-[#FFFFFF] flex items-center justify-center gap-2 transition-colors shadow-xs"
                  >
                    <ShoppingBag01Icon size={20} />
                    <span>Add to Cart</span>
                  </button>
                  <button className="rounded-xl font-medium h-[52px] text-base bg-[#181818] hover:bg-[#333333] text-[#FFFFFF] transition-colors">
                    Buy Now
                  </button>
                </div>

                <div className="flex items-center justify-between text-sm pt-1 font-normal">
                  <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className="flex items-center gap-2 text-[#666666] hover:text-[#FF5533]"
                  >
                    <FavouriteIcon size={18} className={clsx(isWishlisted && "fill-[#FF5533] text-[#FF5533]")} />
                    <span>{isWishlisted ? "Saved in Wishlist" : "Save to Wishlist"}</span>
                  </button>

                  <button className="flex items-center gap-2 text-[#666666] hover:text-[#FF5533]">
                    <CompareIcon size={18} />
                    <span>Add to Compare</span>
                  </button>
                </div>
              </div>

              {/* Specifications Table */}
              <div className="pt-4 border-t border-[#EAEAEA] space-y-3">
                <h4 className="text-base font-medium text-[#181818]">Specifications &amp; Technical Details</h4>
                <div className="rounded-xl overflow-hidden border border-[#EAEAEA] bg-[#FFFFFF]">
                  {Object.entries(product.specs || {}).map(([key, val], i) => (
                    <div
                      key={key}
                      className={clsx(
                        "grid grid-cols-3 p-3 text-sm font-normal",
                        i % 2 === 0 ? "bg-[#F6F6F6]" : "bg-[#FFFFFF]"
                      )}
                    >
                      <span className="font-medium text-[#666666]">{key}</span>
                      <span className="col-span-2 text-[#181818]">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Q&A Section */}
          <section className="pt-10 border-t border-[#EAEAEA] space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl sm:text-2xl font-normal text-[#181818]">Buyer Questions &amp; Answers</h2>
                <p className="text-xs text-[#666666] font-normal">Official 5-Color Q&amp;A Module (#FFFFFF, #181818, #FFE352, #FF5533, #666666)</p>
              </div>
              <button className="px-4 py-2 rounded-lg bg-[#181818] text-[#FFFFFF] text-xs font-medium hover:bg-[#333333] flex items-center gap-1.5">
                <HelpCircleIcon size={16} />
                <span>Ask a Question</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] space-y-2">
                <div className="flex items-start gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-[#181818] text-[#FFFFFF] text-xs font-medium">Q</span>
                  <p className="text-sm font-medium text-[#181818]">Does this product include official warranty coverage in Pakistan?</p>
                </div>
                <div className="flex items-start gap-2 pl-6 pt-1 border-t border-[#EAEAEA]">
                  <span className="px-2.5 py-0.5 rounded bg-[#FF5533] text-[#FFFFFF] text-xs font-medium">A</span>
                  <p className="text-sm text-[#666666] font-normal">Yes! Includes 100% official brand warranty and local claim assistance.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] space-y-2">
                <div className="flex items-start gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-[#181818] text-[#FFFFFF] text-xs font-medium">Q</span>
                  <p className="text-sm font-medium text-[#181818]">How does manual bank transfer payment work?</p>
                </div>
                <div className="flex items-start gap-2 pl-6 pt-1 border-t border-[#EAEAEA]">
                  <span className="px-2.5 py-0.5 rounded bg-[#FF5533] text-[#FFFFFF] text-xs font-medium">A</span>
                  <p className="text-sm text-[#666666] font-normal">Transfer to our HBL/Meezan account and upload your slip for manual verification.</p>
                </div>
              </div>
            </div>
          </section>
        </section>
      )}

      {/* MODE 2: SINGLE PRODUCT CARD DEMO */}
      {activeTab === "card" && (
        <section className="space-y-6 max-w-sm mx-auto bg-[#FFFFFF] p-6 rounded-3xl border border-[#EAEAEA]">
          <div className="space-y-1 text-center pb-2 border-b border-[#EAEAEA]">
            <h2 className="text-xl font-medium text-[#181818]">Single Product Card Demo</h2>
            <p className="text-xs text-[#666666]">Official 5-Color System</p>
          </div>

          <div className="group relative flex flex-col h-full bg-[#FFFFFF] rounded-2xl p-3.5 space-y-3 border border-[#EAEAEA]">
            <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#F6F6F6] p-2">
              <Image src={product.images[0]} alt={product.title} fill className="object-contain p-3 group-hover:scale-[1.02] transition-transform" unoptimized />
              <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#FFE352] text-[#FF5533] text-xs font-medium border border-[#FFDC3A]">
                19% OFF
              </span>
              <button className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[#FFFFFF] text-[#666666] hover:text-[#FF5533] flex items-center justify-center shadow-2xs">
                <FavouriteIcon size={16} />
              </button>
            </div>

            <div className="flex flex-col flex-1 space-y-1.5">
              <span className="text-xs font-medium text-[#FFFFFF] bg-[#181818] px-2.5 py-0.5 rounded-full inline-block w-fit">
                {product.brand}
              </span>
              <h3 className="text-[15px] font-normal text-[#181818] line-clamp-2 leading-snug">{product.title}</h3>

              <div className="flex items-center gap-1.5 text-sm font-normal text-[#666666]">
                <StarIcon size={14} className="fill-[#FF5533] text-[#FF5533]" />
                <span className="text-[#181818] font-medium">{product.rating}</span>
                <span className="text-[#999999]">({product.reviewCount})</span>
              </div>

              <div className="pt-1 flex items-baseline gap-2">
                <span className="text-22px font-medium text-[#181818]">Rs. {product.price.toLocaleString()}</span>
                <span className="text-sm text-[#999999] line-through font-normal">Rs. {product.oldPrice?.toLocaleString()}</span>
              </div>

              <button className="w-full h-10 rounded-xl bg-[#FF5533] hover:bg-[#E64422] text-[#FFFFFF] text-sm font-medium flex items-center justify-center gap-1.5 transition-colors mt-2">
                <ShoppingBag01Icon size={16} />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* MODE 3: VIEW OFFICIAL 5 COLOR TOKENS */}
      {activeTab === "palette" && (
        <section className="space-y-6 pt-2">
          <div className="space-y-1 border-b border-[#EAEAEA] pb-3">
            <h2 className="text-2xl font-medium text-[#181818]">Official 5-Color Tokens</h2>
            <p className="text-base text-[#666666] font-normal">
              Click any swatch to copy its exact hex code.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MASTER_5_TOKENS.map((token) => (
              <div
                key={token.id}
                onClick={() => copyToClipboard(token.hex, token.name)}
                className="group relative flex flex-col justify-between p-4 rounded-2xl bg-[#FFFFFF] border border-[#EAEAEA] hover:border-[#FF5533] transition-all cursor-pointer shadow-xs"
              >
                <div
                  className="w-full h-32 rounded-xl flex items-end justify-between p-3 relative border border-[#EAEAEA]"
                  style={{ backgroundColor: token.hex }}
                >
                  <span
                    className={clsx(
                      "text-xs font-mono font-medium px-2.5 py-1 rounded-md",
                      token.textDark ? "bg-[#FFFFFF] text-[#181818] border border-[#EAEAEA]" : "bg-[#181818] text-[#FFFFFF]"
                    )}
                  >
                    {token.hex}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-[#FFFFFF] text-[#181818] border border-[#EAEAEA] flex items-center justify-center text-xs font-medium">
                    {copiedHex === token.hex ? <Checkmark01Icon size={14} className="text-[#FF5533]" /> : `#${token.id}`}
                  </span>
                </div>

                <div className="pt-3 space-y-1 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-medium text-[#181818]">{token.name}</h3>
                    <p className="text-xs text-[#666666] font-normal leading-relaxed pt-1">{token.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
