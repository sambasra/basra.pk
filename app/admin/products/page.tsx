"use client";

import React, { useState, useMemo } from "react";
import { Product, ProductVariant } from "@/types";
import { MOCK_PRODUCTS, MOCK_CATEGORIES, MOCK_BRANDS } from "@/data/mockProducts";
import { generateSeoSlug, suggestImageFilename, generateImageAltText, auditProductSeoHealth } from "@/lib/utils/seo";
import {
  Checkmark01Icon,
  ZapIcon,
  Add01Icon,
  Delete01Icon,
  HelpCircleIcon,
  Search01Icon,
  ChevronDownIcon,
} from "@/components/ui/Icons";

export default function AdminProductsPage() {
  const [selectedProductId, setSelectedProductId] = useState<string>(MOCK_PRODUCTS[0]?.id || "");
  const [activeAccordion, setActiveAccordion] = useState<string>("basic");

  // Editable product state
  const initialProduct = useMemo(
    () => MOCK_PRODUCTS.find((p) => p.id === selectedProductId) || MOCK_PRODUCTS[0],
    [selectedProductId]
  );

  const [formData, setFormData] = useState<Partial<Product>>(initialProduct);

  const handleProductSelect = (id: string) => {
    setSelectedProductId(id);
    const prod = MOCK_PRODUCTS.find((p) => p.id === id);
    if (prod) setFormData({ ...prod });
  };

  // Title change handler with auto-slug & image filename suggestion
  const handleTitleChange = (newTitle: string) => {
    const autoSlug = generateSeoSlug(newTitle);
    const suggestedAlt = generateImageAltText(newTitle, formData.brand);
    setFormData((prev) => ({
      ...prev,
      title: newTitle,
      slug: prev.slug ? prev.slug : autoSlug,
      imageAlt: prev.imageAlt || suggestedAlt,
      metaTitle: prev.metaTitle || `${newTitle} | Basra.pk`,
    }));
  };

  // Live SEO Health Audit calculation
  const seoReport = useMemo(() => auditProductSeoHealth(formData), [formData]);

  const toggleAccordion = (id: string) => {
    setActiveAccordion((prev) => (prev === id ? "" : id));
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-[#181818] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
        <div>
          <span className="px-3 py-1 rounded-full bg-[#FFE352] text-[#181818] text-xs font-bold uppercase tracking-wider inline-block mb-1">
            Basra.pk Admin Dashboard
          </span>
          <h1 className="text-2xl sm:text-3xl font-medium text-white">Product Catalog &amp; SEO Management</h1>
          <p className="text-xs sm:text-sm text-gray-400 font-normal">
            Manage ecommerce product data, images, category attributes, &amp; real-time SEO health score.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={selectedProductId}
            onChange={(e) => handleProductSelect(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-[#262626] border border-[#333333] text-white text-xs font-medium focus:outline-none focus:border-[#FF5533]"
          >
            {MOCK_PRODUCTS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: Accordion Product Form (8 Columns) */}
        <div className="lg:col-span-8 space-y-4">
          {/* Accordion 1: Basic Information */}
          <div className="border border-[#EAEAEA] rounded-2xl bg-white overflow-hidden shadow-xs">
            <button
              type="button"
              onClick={() => toggleAccordion("basic")}
              className="w-full p-4 px-5 bg-[#F6F6F6] hover:bg-[#EAEAEA] flex items-center justify-between font-medium text-[#181818] text-base transition-colors"
            >
              <span>1. Basic Information</span>
              <ChevronDownIcon size={18} className={activeAccordion === "basic" ? "rotate-180 transition-transform" : ""} />
            </button>
            {activeAccordion === "basic" && (
              <div className="p-5 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#181818] mb-1">Product Title *</label>
                  <input
                    type="text"
                    value={formData.title || ""}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="e.g. Magnetic Mobile Phone Cooling Fan for Gaming"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAEAEA] text-sm text-[#181818] focus:border-[#181818] outline-none"
                  />
                  <p className="text-[11px] text-[#666666] mt-1">Must be descriptive, searchable, and natural without keyword stuffing.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#181818] mb-1">Brand *</label>
                    <select
                      value={formData.brand || ""}
                      onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAEAEA] text-sm text-[#181818] outline-none"
                    >
                      {MOCK_BRANDS.map((b) => (
                        <option key={b.id} value={b.name}>
                          {b.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#181818] mb-1">Category *</label>
                    <select
                      value={formData.category || ""}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAEAEA] text-sm text-[#181818] outline-none"
                    >
                      {MOCK_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#181818] mb-1">Short Description *</label>
                  <textarea
                    rows={2}
                    value={formData.shortDescription || ""}
                    onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAEAEA] text-sm text-[#181818] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#181818] mb-1">Full Description</label>
                  <textarea
                    rows={4}
                    value={formData.description || ""}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAEAEA] text-sm text-[#181818] outline-none"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Accordion 2: Pricing & Inventory */}
          <div className="border border-[#EAEAEA] rounded-2xl bg-white overflow-hidden shadow-xs">
            <button
              type="button"
              onClick={() => toggleAccordion("pricing")}
              className="w-full p-4 px-5 bg-[#F6F6F6] hover:bg-[#EAEAEA] flex items-center justify-between font-medium text-[#181818] text-base transition-colors"
            >
              <span>2. Pricing &amp; Inventory</span>
              <ChevronDownIcon size={18} className={activeAccordion === "pricing" ? "rotate-180 transition-transform" : ""} />
            </button>
            {activeAccordion === "pricing" && (
              <div className="p-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#181818] mb-1">Price (PKR) *</label>
                    <input
                      type="number"
                      value={formData.price || 0}
                      onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAEAEA] text-sm text-[#181818] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#181818] mb-1">Compare At Price (PKR)</label>
                    <input
                      type="number"
                      value={formData.compareAtPrice || formData.oldPrice || 0}
                      onChange={(e) => setFormData({ ...formData, compareAtPrice: Number(e.target.value), oldPrice: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAEAEA] text-sm text-[#181818] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#181818] mb-1">Stock Count</label>
                    <input
                      type="number"
                      value={formData.stockCount || 0}
                      onChange={(e) => setFormData({ ...formData, stockCount: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAEAEA] text-sm text-[#181818] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block text-xs font-medium text-[#181818] mb-1">SKU *</label>
                    <input
                      type="text"
                      value={formData.sku || ""}
                      onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAEAEA] text-sm text-[#181818] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#181818] mb-1">Model Number</label>
                    <input
                      type="text"
                      value={formData.modelNumber || formData.model || ""}
                      onChange={(e) => setFormData({ ...formData, modelNumber: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAEAEA] text-sm text-[#181818] outline-none"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Accordion 3: Product Image Upload UX */}
          <div className="border border-[#EAEAEA] rounded-2xl bg-white overflow-hidden shadow-xs">
            <button
              type="button"
              onClick={() => toggleAccordion("images")}
              className="w-full p-4 px-5 bg-[#F6F6F6] hover:bg-[#EAEAEA] flex items-center justify-between font-medium text-[#181818] text-base transition-colors"
            >
              <span>3. Product Images &amp; SEO Filename UX</span>
              <ChevronDownIcon size={18} className={activeAccordion === "images" ? "rotate-180 transition-transform" : ""} />
            </button>
            {activeAccordion === "images" && (
              <div className="p-5 space-y-4">
                {/* Drag & Drop zone simulation */}
                <div className="p-6 border-2 border-dashed border-[#EAEAEA] rounded-2xl text-center bg-[#F6F6F6] space-y-2">
                  <div className="text-xs text-[#666666]">
                    Drag &amp; drop product photos here or click to browse (WebP/AVIF recommended)
                  </div>
                  <div className="text-[11px] text-[#FF5533] font-medium">
                    Suggested SEO Filename: <code>{suggestImageFilename(formData.title || "product")}</code>
                  </div>
                </div>

                {/* Existing Images preview & ALT text editing */}
                <div className="space-y-3">
                  <label className="block text-xs font-medium text-[#181818]">Primary Image ALT Text</label>
                  <input
                    type="text"
                    value={formData.imageAlt || generateImageAltText(formData.title || "", formData.brand)}
                    onChange={(e) => setFormData({ ...formData, imageAlt: e.target.value })}
                    placeholder="Describe what is visible in the image..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAEAEA] text-sm text-[#181818] outline-none"
                  />
                  <p className="text-[11px] text-[#666666]">
                    Do not use non-descriptive terms like "image" or "photo". Describe what is actually visible.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Accordion 4: SEO Metadata Section */}
          <div className="border border-[#EAEAEA] rounded-2xl bg-white overflow-hidden shadow-xs">
            <button
              type="button"
              onClick={() => toggleAccordion("seo")}
              className="w-full p-4 px-5 bg-[#F6F6F6] hover:bg-[#EAEAEA] flex items-center justify-between font-medium text-[#181818] text-base transition-colors"
            >
              <span>4. Product SEO Metadata</span>
              <ChevronDownIcon size={18} className={activeAccordion === "seo" ? "rotate-180 transition-transform" : ""} />
            </button>
            {activeAccordion === "seo" && (
              <div className="p-5 space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-medium text-[#181818]">SEO Meta Title</label>
                    <span className="text-[11px] text-[#666666]">
                      {(formData.metaTitle || "").length} / 60 chars
                    </span>
                  </div>
                  <input
                    type="text"
                    value={formData.metaTitle || ""}
                    onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAEAEA] text-sm text-[#181818] outline-none"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-medium text-[#181818]">SEO Meta Description</label>
                    <span className="text-[11px] text-[#666666]">
                      {(formData.metaDescription || "").length} / 160 chars
                    </span>
                  </div>
                  <textarea
                    rows={3}
                    value={formData.metaDescription || ""}
                    onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAEAEA] text-sm text-[#181818] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#181818] mb-1">SEO URL Slug</label>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#666666] bg-[#F6F6F6] px-3 py-2.5 rounded-xl border border-[#EAEAEA]">
                      /products/
                    </span>
                    <input
                      type="text"
                      value={formData.slug || ""}
                      onChange={(e) => setFormData({ ...formData, slug: generateSeoSlug(e.target.value) })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAEAEA] text-sm text-[#181818] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#181818] mb-1">Canonical URL</label>
                  <input
                    type="text"
                    value={formData.canonicalUrl || `https://basra.pk/products/${formData.slug || ""}`}
                    onChange={(e) => setFormData({ ...formData, canonicalUrl: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAEAEA] text-sm text-[#181818] outline-none"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: SEO Audit Status Indicator Tool (4 Columns) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-5 rounded-3xl bg-white border border-[#EAEAEA] space-y-4 shadow-xs sticky top-24">
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
              <h2 className="text-base font-medium text-[#181818] flex items-center gap-2">
                <ZapIcon size={18} className="text-[#FF5533]" />
                SEO Health Audit Status
              </h2>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#181818] text-white">
                {seoReport.score}% Score
              </span>
            </div>

            {/* Score Gauge Bar */}
            <div className="w-full h-3 rounded-full bg-[#F6F6F6] overflow-hidden border border-[#EAEAEA]">
              <div
                className="h-full transition-all duration-300 rounded-full"
                style={{
                  width: `${seoReport.score}%`,
                  backgroundColor: seoReport.score > 80 ? "#22C55E" : seoReport.score > 50 ? "#FFE352" : "#FF5533",
                }}
              />
            </div>

            {/* Actionable Checks List */}
            <div className="space-y-2.5 pt-1">
              {seoReport.checks.map((check) => (
                <div key={check.id} className="p-2.5 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-[#181818]">{check.label}</span>
                    {check.passed ? (
                      <span className="text-green-600 font-bold flex items-center gap-1">
                        <Checkmark01Icon size={14} /> OK
                      </span>
                    ) : (
                      <span className="text-[#FF5533] font-bold">Needs Attention</span>
                    )}
                  </div>
                  {check.warning && (
                    <p className="text-[11px] text-[#666666] leading-tight">{check.warning}</p>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => alert(`Product "${formData.title}" SEO settings validated & saved successfully!`)}
              className="w-full py-3 rounded-xl bg-[#FF5533] text-white font-medium text-sm hover:opacity-95 transition-all shadow-xs"
            >
              Save Product &amp; Update SEO
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
