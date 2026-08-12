"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Product, ProductVariant } from "@/types";
import { MOCK_PRODUCTS } from "@/data/mockProducts";
import { useShop } from "@/lib/context/ShopContext";
import { useToast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/product/ProductCard";
import { Accordion } from "@/components/ui/Accordion";
import {
  FavouriteIcon,
  StarIcon,
  ShoppingBag01Icon,
  CompareIcon,
  Share01Icon,
  ChevronRightIcon,
  ChevronLeftIcon,
  TruckDeliveryIcon,
  SecurityCheckIcon,
  ShieldCheckIcon,
  CustomerSupportIcon,
  Checkmark01Icon,
  ZapIcon,
  Add01Icon,
  Remove01Icon,
} from "@/components/ui/Icons";
import { clsx } from "clsx";

interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export default function ProductDetailClient({ product }: { product: Product }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist, toggleCompare, isInCompare, addRecentlyViewed } = useShop();
  const { showToast } = useToast();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    product.variants?.[0]
  );
  const [quantity, setQuantity] = useState(1);

  // Reviews Interactive State
  const [reviewsList, setReviewsList] = useState<ReviewItem[]>([
    {
      id: "r1",
      name: "Usman Tariq",
      rating: 5,
      date: "August 8, 2026",
      comment: "Received original MEMO cooling fan in Narowal. Cooling is instant and gaming FPS is smooth!",
      verified: true,
    },
    {
      id: "r2",
      name: "Hamza Ahmed",
      rating: 5,
      date: "August 4, 2026",
      comment: "Genuine product with official replacement warranty paper included. Saved Rs. 150 with advance bank transfer!",
      verified: true,
    },
    {
      id: "r3",
      name: "Bilal Raza",
      rating: 4,
      date: "July 29, 2026",
      comment: "Fast shipping and reliable build quality. High performance semiconductor radiator.",
      verified: true,
    },
  ]);
  const [ratingFilter, setRatingFilter] = useState<number | 0>(0);
  const [newReviewName, setNewReviewName] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState("");

  // Live countdown timer state
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 28, seconds: 45 });

  useEffect(() => {
    addRecentlyViewed(product);
  }, [product]);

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

  const isWishlisted = isInWishlist(product.id);
  const isCompared = isInCompare(product.id);

  const unitPrice = selectedVariant ? selectedVariant.price : product.price;
  const currentOldPrice = selectedVariant?.oldPrice || product.oldPrice;

  // DYNAMIC TOTAL PRICE (CALCULATED IN EXACTLY 1 PLACE ONLY)
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    addToCart(product, selectedVariant, quantity);
    showToast(`Added ${quantity}x "${product.title}" to cart`, "success");
  };

  const handleBuyNow = () => {
    addToCart(product, selectedVariant, quantity);
    router.push("/cart");
  };

  const handleWishlistToggle = () => {
    toggleWishlist(product);
    showToast(
      isWishlisted ? `Removed from wishlist` : `Added "${product.title}" to wishlist`,
      isWishlisted ? "info" : "success"
    );
  };

  const handleCompareToggle = () => {
    const added = toggleCompare(product);
    if (added) {
      showToast(`Added to compare list (max 4)`, "success");
    } else {
      showToast(isCompared ? `Removed from compare` : `Compare list is full (max 4)`, "info");
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast("Product link copied to clipboard!", "success");
    }
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName || !newReviewComment) {
      showToast("Please provide your name and review details.", "error");
      return;
    }
    const created: ReviewItem = {
      id: Date.now().toString(),
      name: newReviewName,
      rating: newReviewRating,
      date: "Just now",
      comment: newReviewComment,
      verified: true,
    };
    setReviewsList([created, ...reviewsList]);
    setNewReviewName("");
    setNewReviewComment("");
    showToast("Thank you! Your verified review has been published.", "success");
  };

  const filteredReviews = ratingFilter === 0 ? reviewsList : reviewsList.filter((r) => r.rating === ratingFilter);

  const relatedProducts = MOCK_PRODUCTS.filter(
    (p) => p.id !== product.id && (p.categorySlug === product.categorySlug || product.relatedProductIds?.includes(p.id))
  ).slice(0, 4);

  const accordionItems = [
    {
      id: "desc",
      title: "Product Details & Features",
      content: (
        <div className="space-y-4 py-2 text-sm sm:text-base text-[#666666] leading-relaxed font-normal">
          <p>{product.description || product.shortDescription}</p>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <div className="p-3 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] flex items-center gap-2.5">
              <ZapIcon size={18} className="text-[#FF5533] shrink-0" />
              <span className="text-sm font-medium text-[#181818]">Peltier Semiconductor</span>
            </div>
            <div className="p-3 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] flex items-center gap-2.5">
              <CustomerSupportIcon size={18} className="text-[#FF5533] shrink-0" />
              <span className="text-sm font-medium text-[#181818]">Whisper Quiet Motor</span>
            </div>
            <div className="p-3 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] flex items-center gap-2.5">
              <TruckDeliveryIcon size={18} className="text-[#FF5533] shrink-0" />
              <span className="text-sm font-medium text-[#181818]">Fast Dispatch</span>
            </div>
            <div className="p-3 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] flex items-center gap-2.5">
              <SecurityCheckIcon size={18} className="text-[#FF5533] shrink-0" />
              <span className="text-sm font-medium text-[#181818]">6 Month Warranty</span>
            </div>
          </div>

          {product.boxContents && (
            <div className="pt-2">
              <h5 className="font-medium text-[#181818] text-base mb-1.5">What's In The Box:</h5>
              <ul className="list-disc list-inside space-y-1 text-sm font-normal">
                {product.boxContents.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ),
    },
    {
      id: "specs",
      title: "Technical Specifications",
      content: (
        <div className="py-2">
          {product.specs ? (
            <div className="divide-y divide-[#EAEAEA] border border-[#EAEAEA] rounded-xl overflow-hidden bg-[#FFFFFF]">
              {Object.entries(product.specs).map(([key, val], i) => (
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
          ) : (
            <p className="text-sm text-[#999999] font-normal">Standard manufacturer specifications apply.</p>
          )}
        </div>
      ),
    },
    {
      id: "shipping",
      title: "Nationwide Shipping & Payment Options",
      content: (
        <div className="space-y-2 py-2 text-sm text-[#666666] font-normal">
          <p>
            <strong className="font-medium text-[#181818]">Delivery Charge:</strong> Rs. 250 flat fee across Pakistan.
          </p>
          <p className="text-[#FF5533]">
            <strong className="font-medium text-[#181818]">Advance Payment Offer:</strong> Pay via Advance Bank Transfer / Easypaisa &amp; Save Rs. 150 on your order total!
          </p>
          <p>
            <strong className="font-medium text-[#181818]">Warranty:</strong> {product.warranty || "6 Months Official Replacement Warranty"}
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-10 pb-20 md:pb-6">
      {/* Breadcrumb Navigation */}
      <nav className="text-sm font-normal text-[#666666] flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-[#FF5533]">Home</Link>
        <ChevronRightIcon size={14} />
        <Link href="/categories" className="hover:text-[#FF5533]">Categories</Link>
        <ChevronRightIcon size={14} />
        <Link href={`/categories/${product.categorySlug}`} className="hover:text-[#FF5533]">
          {product.category}
        </Link>
        <ChevronRightIcon size={14} />
        <span className="text-[#181818] font-medium truncate max-w-[280px]">
          {product.title}
        </span>
      </nav>

      {/* 40% IMAGE / 60% DETAILS GRID SPLIT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* LEFT COLUMN: Product Gallery (40% Width = lg:col-span-5) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Main Product Image Container with Left & Right Nav Arrows */}
          <div className="relative w-full aspect-square max-h-[460px] bg-[#F9F9F9] rounded-3xl p-4 flex items-center justify-center overflow-hidden border border-[#EAEAEA] group">
            {/* Main Image */}
            <div className="relative w-full h-full">
              <Image
                src={product.images[selectedImageIndex] || selectedVariant?.image || product.images[0]}
                alt={product.imageAlt || `${product.brand} ${product.title} ${selectedVariant?.title ? `- ${selectedVariant.title}` : ""}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 33vw"
                className="object-contain"
                priority
                unoptimized
              />
            </div>

            {/* Left Navigation Arrow */}
            {product.images.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  setSelectedImageIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
                  setSelectedVariant(undefined);
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-md text-[#181818] hover:bg-[#181818] hover:text-white flex items-center justify-center transition-all cursor-pointer z-10 border border-[#EAEAEA]"
                aria-label="Previous Image"
              >
                <ChevronLeftIcon size={20} />
              </button>
            )}

            {/* Right Navigation Arrow */}
            {product.images.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  setSelectedImageIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
                  setSelectedVariant(undefined);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-md text-[#181818] hover:bg-[#181818] hover:text-white flex items-center justify-center transition-all cursor-pointer z-10 border border-[#EAEAEA]"
                aria-label="Next Image"
              >
                <ChevronRightIcon size={20} />
              </button>
            )}
          </div>

          {/* Horizontal Bottom Thumbnail Rail (as shown in reference image) */}
          {product.images.length > 1 && (
            <div className="flex items-center gap-2.5 overflow-x-auto pb-1 no-scrollbar justify-start sm:justify-center">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedImageIndex(idx);
                    setSelectedVariant(undefined);
                  }}
                  onMouseEnter={() => {
                    setSelectedImageIndex(idx);
                    setSelectedVariant(undefined);
                  }}
                  className={clsx(
                    "relative w-16 h-16 rounded-2xl overflow-hidden bg-[#F6F6F6] transition-all border shrink-0 p-1 cursor-pointer",
                    selectedImageIndex === idx
                      ? "border-2 border-[#181818] ring-2 ring-[#181818]/10 scale-105"
                      : "border-[#EAEAEA] opacity-60 hover:opacity-100"
                  )}
                >
                  <Image
                    src={img}
                    alt={product.imageAlt || `${product.title} view ${idx + 1}`}
                    fill
                    sizes="64px"
                    className="object-cover rounded-xl"
                    unoptimized
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Commerce Info & Price Breakdown (60% Width = lg:col-span-7) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Title & Brand */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-[#FF5533] bg-[#F6F6F6] px-3 py-1 rounded-lg border border-[#EAEAEA]">
                {product.brand} • VERIFIED BRAND
              </span>
              <span className="text-xs font-medium text-[#181818] bg-[#FFE352] px-3 py-1 rounded-lg border border-[#FFDC3A]">
                6 MONTHS WARRANTY
              </span>
            </div>
            <div className="flex items-start justify-between gap-4 pt-1">
              <h1 className="text-2xl sm:text-3xl font-medium text-[#181818] leading-snug">
                {product.title}
              </h1>
              <button
                onClick={handleShare}
                className="p-2.5 rounded-xl text-[#666666] hover:text-[#181818] bg-[#F6F6F6] border border-[#EAEAEA] shrink-0"
                aria-label="Share product"
              >
                <Share01Icon size={20} />
              </button>
            </div>
            <p className="text-sm sm:text-base text-[#666666] font-normal leading-relaxed pt-0.5">
              {product.shortDescription || "Real-time temperature LED screen with smart semiconductor cooling technology for mobile gaming."}
            </p>
          </div>

          {/* Interactive Rating & Review Count */}
          <div className="flex items-center gap-3 text-sm text-[#666666]">
            <a href="#reviews" className="flex items-center gap-1.5 font-medium text-[#181818] hover:text-[#FF5533]">
              <StarIcon size={16} className="fill-[#FFB020] text-[#FFB020]" />
              <span>{product.rating}</span>
              <span className="text-[#999999] hover:underline">({product.reviewCount} customer reviews)</span>
            </a>
            <span>•</span>
            <span className="text-[#FF5533] font-medium flex items-center gap-1">
              <Checkmark01Icon size={14} className="text-[#FF5533]" /> In Stock &amp; Ready to Ship
            </span>
          </div>

          {/* Flash Sale Banner */}
          <div className="px-4 py-3 rounded-xl bg-[#FF5533] text-white flex items-center justify-between gap-2 shadow-xs">
            <span className="text-base sm:text-lg font-medium text-white">
              {product.discountPercentage ? `${product.discountPercentage}% OFF SALE` : "SPECIAL PRICE"}
            </span>
            <div className="flex items-center gap-2 text-xs sm:text-sm font-normal text-white">
              <span>Sale Ends In</span>
              <span className="font-mono font-medium text-base text-white">
                {String(timeLeft.hours).padStart(2, "0")}h {String(timeLeft.minutes).padStart(2, "0")}m {String(timeLeft.seconds).padStart(2, "0")}s
              </span>
            </div>
          </div>

          {/* COLOR VARIANT SELECTION (FOR PRODUCTS WITH COLOR VARIANTS LIKE P9 HEADPHONE) */}
          {product.variants && product.variants.length > 0 && (
            <div className="p-4 rounded-2xl bg-[#F6F6F6] border border-[#EAEAEA] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#181818]">
                  Available Color:{" "}
                  <span className="font-bold text-[#FF5533]">
                    {selectedVariant?.title || product.variants[0].title}
                  </span>
                </span>
                <span className="text-xs text-[#666666] font-normal">
                  {product.variants.length} Colors Option
                </span>
              </div>

              <div className="flex items-center gap-2.5 flex-wrap">
                {product.variants.map((v, vIdx) => {
                  const colorHex =
                    v.attributes?.colorCode ||
                    (v.title.toLowerCase().includes("black")
                      ? "#181818"
                      : v.title.toLowerCase().includes("blue")
                      ? "#2563EB"
                      : v.title.toLowerCase().includes("pink")
                      ? "#EC4899"
                      : v.title.toLowerCase().includes("white")
                      ? "#FFFFFF"
                      : "#666666");

                  const isSelected = (selectedVariant?.id || product.variants?.[0]?.id) === v.id;

                  return (
                    <button
                      key={v.id || vIdx}
                      type="button"
                      onClick={() => {
                        setSelectedVariant(v);
                        if (v.image) {
                          const imgIdx = product.images.findIndex((img) => img === v.image);
                          if (imgIdx !== -1) setSelectedImageIndex(imgIdx);
                        }
                      }}
                      onMouseEnter={() => {
                        setSelectedVariant(v);
                        if (v.image) {
                          const imgIdx = product.images.findIndex((img) => img === v.image);
                          if (imgIdx !== -1) setSelectedImageIndex(imgIdx);
                        }
                      }}
                      className={clsx(
                        "flex items-center gap-2 px-3.5 py-2 rounded-xl border transition-all cursor-pointer text-xs font-medium",
                        isSelected
                          ? "border-2 border-[#181818] bg-[#181818] text-white shadow-xs"
                          : "border-[#EAEAEA] bg-white text-[#181818] hover:border-[#181818]"
                      )}
                    >
                      {/* Color Swatch Circle */}
                      <span
                        className={clsx(
                          "w-3.5 h-3.5 rounded-full border border-black/20 shrink-0 shadow-xs",
                          colorHex === "#FFFFFF" && "border-gray-400"
                        )}
                        style={{ backgroundColor: colorHex }}
                      />
                      <span>{v.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* SINGLE DYNAMIC PRICE CALCULATOR BOX (EXACTLY 1 PLACE ONLY) */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#F6F6F6] border border-[#EAEAEA] space-y-2.5">
            <div className="flex items-baseline justify-between gap-2 flex-wrap">
              <div>
                <span className="text-xs text-[#666666] block font-normal">
                  {quantity > 1 ? `Calculated Price (${quantity} Units)` : "Price"}
                </span>
                <span className="text-3xl sm:text-4xl font-medium text-[#181818]">
                  Rs. {totalPrice.toLocaleString()}
                </span>
                {currentOldPrice && currentOldPrice > unitPrice && (
                  <span className="text-base text-[#999999] line-through font-normal ml-2">
                    Rs. {(currentOldPrice * quantity).toLocaleString()}
                  </span>
                )}
              </div>

              {quantity > 1 && (
                <span className="text-xs text-[#FF5533] font-medium">
                  (Rs. {unitPrice.toLocaleString()} per unit)
                </span>
              )}
            </div>

            {/* COMPACT & ELEGANT ADVANCE PAYMENT DISCOUNT BAR */}
            <div className="p-2.5 px-3 rounded-xl bg-[#FFE352] border border-[#FFDC3A] flex items-center justify-between gap-2 shadow-xs">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#181818]">
                <ZapIcon size={16} className="text-[#FF5533] shrink-0 fill-[#FF5533]" />
                <span>Pay via <strong>Easypaisa / JazzCash / Bank</strong> &amp; Save <strong className="text-[#FF5533]">Rs. 150</strong>!</span>
              </div>
              <span className="text-[11px] font-bold text-white bg-[#FF5533] px-2 py-0.5 rounded-md shrink-0 uppercase tracking-wider">
                Rs. 150 OFF
              </span>
            </div>

            <div className="flex items-center justify-between text-xs text-[#666666] pt-1 px-1 font-normal">
              <span className="flex items-center gap-1 text-[#181818]">
                <TruckDeliveryIcon size={14} className="text-[#FF5533]" />
                Delivery Charge: <strong>Rs. 250</strong>
              </span>
              <span className="text-[#FF5533] font-medium">
                ⚡ Fast Dispatch
              </span>
            </div>
          </div>

          {/* SLEEK NEUTRAL QUANTITY STEPPER */}
          <div className="flex items-center justify-between gap-4 pt-1">
            <span className="text-sm font-medium text-[#181818]">Quantity:</span>
            <div className="flex items-center gap-2 bg-[#F6F6F6] p-1.5 rounded-xl border border-[#EAEAEA]">
              <button
                type="button"
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                className="w-9 h-9 rounded-lg bg-white text-[#181818] border border-[#EAEAEA] flex items-center justify-center hover:bg-[#FF5533] hover:text-white transition-colors"
                aria-label="Decrease quantity"
              >
                <Remove01Icon size={16} />
              </button>
              <span className="w-10 text-center text-base font-medium text-[#181818]">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((prev) => prev + 1)}
                className="w-9 h-9 rounded-lg bg-white text-[#181818] border border-[#EAEAEA] flex items-center justify-center hover:bg-[#FF5533] hover:text-white transition-colors"
                aria-label="Increase quantity"
              >
                <Add01Icon size={16} />
              </button>
            </div>
          </div>

          {/* Action Buttons Row */}
          <div className="space-y-3 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Button
                variant="primary"
                size="lg"
                onClick={handleAddToCart}
                className="sm:col-span-2 rounded-xl font-medium h-[52px] text-base bg-[#FF5533] hover:opacity-95 text-white flex items-center justify-center gap-2 shadow-xs"
              >
                <ShoppingBag01Icon size={20} />
                <span>Add to Cart</span>
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={handleBuyNow}
                className="rounded-xl font-medium h-[52px] text-base bg-[#181818] hover:bg-[#333333] text-white"
              >
                Buy Now
              </Button>
            </div>

            {/* Wishlist & Compare Icons */}
            <div className="flex items-center justify-between text-sm pt-1 font-normal">
              <button
                onClick={handleWishlistToggle}
                className="flex items-center gap-2 text-[#666666] hover:text-[#FF5533] transition-colors"
              >
                <FavouriteIcon
                  size={18}
                  className={clsx(isWishlisted && "fill-[#FF5533] text-[#FF5533]")}
                />
                <span>{isWishlisted ? "Saved in Wishlist" : "Save to Wishlist"}</span>
              </button>

              <button
                onClick={handleCompareToggle}
                className="flex items-center gap-2 text-[#666666] hover:text-[#FF5533] transition-colors"
              >
                <CompareIcon size={18} className={clsx(isCompared && "text-[#FF5533]")} />
                <span>{isCompared ? "In Compare List" : "Add to Compare"}</span>
              </button>
            </div>
          </div>

          {/* Accordion Features Section */}
          <div className="pt-4 border-t border-[#EAEAEA]">
            <Accordion items={accordionItems} allowMultiple />
          </div>
        </div>
      </div>

      {/* REVIEWS SECTION */}
      <section id="reviews" className="pt-10 border-t border-[#EAEAEA] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAEAEA] pb-4">
          <div>
            <h2 className="text-2xl font-medium text-[#181818]">Customer Reviews &amp; Ratings</h2>
            <div className="flex items-center gap-2 text-sm text-[#666666] pt-1">
              <div className="flex items-center gap-1 font-medium text-[#181818]">
                <StarIcon size={18} className="fill-[#FFB020] text-[#FFB020]" />
                <span>{product.rating} out of 5</span>
              </div>
              <span>•</span>
              <span>Based on {reviewsList.length} verified buyer reviews</span>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar font-medium text-xs">
            <button
              onClick={() => setRatingFilter(0)}
              className={clsx(
                "px-3 py-1.5 rounded-lg border transition-all",
                ratingFilter === 0 ? "bg-[#FF5533] text-white border-[#FF5533]" : "bg-[#F6F6F6] text-[#181818] border-[#EAEAEA]"
              )}
            >
              All ({reviewsList.length})
            </button>
            <button
              onClick={() => setRatingFilter(5)}
              className={clsx(
                "px-3 py-1.5 rounded-lg border transition-all",
                ratingFilter === 5 ? "bg-[#FF5533] text-white border-[#FF5533]" : "bg-[#F6F6F6] text-[#181818] border-[#EAEAEA]"
              )}
            >
              ★ 5 Stars ({reviewsList.filter((r) => r.rating === 5).length})
            </button>
            <button
              onClick={() => setRatingFilter(4)}
              className={clsx(
                "px-3 py-1.5 rounded-lg border transition-all",
                ratingFilter === 4 ? "bg-[#FF5533] text-white border-[#FF5533]" : "bg-[#F6F6F6] text-[#181818] border-[#EAEAEA]"
              )}
            >
              ★ 4 Stars ({reviewsList.filter((r) => r.rating === 4).length})
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Review Cards Column */}
          <div className="lg:col-span-7 space-y-4">
            {filteredReviews.map((rev) => (
              <div key={rev.id} className="p-5 rounded-2xl bg-white border border-[#EAEAEA] space-y-2 shadow-2xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm text-[#181818]">{rev.name}</span>
                    {rev.verified && (
                      <span className="px-2 py-0.5 rounded bg-[#F6F6F6] text-[#FF5533] text-[11px] font-medium border border-[#EAEAEA]">
                        ✓ Verified Purchase
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-[#999999]">{rev.date}</span>
                </div>

                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon
                      key={i}
                      size={14}
                      className={clsx(i < rev.rating ? "fill-[#FFB020] text-[#FFB020]" : "text-[#DCDCDC]")}
                    />
                  ))}
                </div>

                <p className="text-sm text-[#666666] leading-relaxed font-normal">{rev.comment}</p>
              </div>
            ))}
          </div>

          {/* Add Review Form Column */}
          <div className="lg:col-span-5 bg-[#F6F6F6] p-6 rounded-3xl border border-[#EAEAEA] space-y-4">
            <h3 className="text-lg font-medium text-[#181818]">Write a Customer Review</h3>
            <form onSubmit={handleAddReview} className="space-y-3">
              <div className="space-y-1">
                <label className="block text-xs font-medium text-[#181818]">Your Rating</label>
                <div className="flex items-center gap-1 cursor-pointer">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewReviewRating(star)}
                      className="p-1"
                    >
                      <StarIcon
                        size={20}
                        className={clsx(star <= newReviewRating ? "fill-[#FFB020] text-[#FFB020]" : "text-[#DCDCDC]")}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-medium text-[#181818]">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sameer Ahmad"
                  value={newReviewName}
                  onChange={(e) => setNewReviewName(e.target.value)}
                  className="w-full h-[42px] px-3.5 rounded-xl bg-white border border-[#EAEAEA] text-sm text-[#181818] outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-medium text-[#181818]">Your Review</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Share your experience with this product..."
                  value={newReviewComment}
                  onChange={(e) => setNewReviewComment(e.target.value)}
                  className="w-full p-3 rounded-xl bg-white border border-[#EAEAEA] text-sm text-[#181818] outline-none"
                />
              </div>

              <Button type="submit" size="md" className="w-full rounded-xl bg-[#FF5533] hover:opacity-95 text-white font-medium">
                Publish Review
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Related Products Rail */}
      {relatedProducts.length > 0 && (
        <section className="pt-12 border-t border-[#EAEAEA] space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-medium text-[#181818]">Related Products</h2>
            <Link
              href={`/categories/${product.categorySlug}`}
              className="text-sm font-medium text-[#FF5533] hover:underline flex items-center gap-1"
            >
              View More <ChevronRightIcon size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((relProduct) => (
              <ProductCard key={relProduct.id} product={relProduct} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
