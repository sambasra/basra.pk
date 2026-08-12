import { Product, Category, Brand } from "@/types";

export const SITE_BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://basra.pk";

/**
 * Generate a clean, stable SEO slug from product/category title
 * Rules: lowercase, hyphen-separated, no random IDs, no special characters
 */
export function generateSeoSlug(text: string): string {
  if (!text) return "";
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "") // Remove special characters
    .replace(/\s+/g, "-") // Replace spaces with hyphens
    .replace(/-+/g, "-"); // Replace multiple hyphens with single hyphen
}

/**
 * Suggest a descriptive WebP image filename based on product title & brand
 * Example: "Magnetic Mobile Phone Cooling Fan" -> "magnetic-mobile-phone-cooling-fan.webp"
 */
export function suggestImageFilename(title: string, variantTitle?: string): string {
  const baseSlug = generateSeoSlug(title);
  if (variantTitle) {
    const variantSlug = generateSeoSlug(variantTitle);
    return `${baseSlug}-${variantSlug}.webp`;
  }
  return `${baseSlug}.webp`;
}

/**
 * Generate descriptive ALT text for a product image
 */
export function generateImageAltText(title: string, brand?: string, variantTitle?: string): string {
  let alt = title;
  if (brand && !alt.toLowerCase().includes(brand.toLowerCase())) {
    alt = `${brand} ${alt}`;
  }
  if (variantTitle) {
    alt = `${alt} - ${variantTitle}`;
  }
  return alt;
}

/**
 * Generate schema.org/Product JSON-LD structured data payload
 */
export function generateProductJsonLd(product: Product, baseUrl: string = SITE_BASE_URL) {
  const canonicalUrl = product.canonicalUrl || `${baseUrl}/products/${product.slug}`;
  const mainImage = product.images?.[0] ? (product.images[0].startsWith("http") ? product.images[0] : `${baseUrl}${product.images[0]}`) : undefined;
  
  const availability = product.inStock
    ? "https://schema.org/InStock"
    : product.isPreOrder || product.isPreorder
    ? "https://schema.org/PreOrder"
    : "https://schema.org/OutOfStock";

  const jsonLd: Record<string, any> = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.title,
    "image": product.images?.map((img) => (img.startsWith("http") ? img : `${baseUrl}${img}`)) || [],
    "description": product.shortDescription || product.description,
    "sku": product.sku || product.id,
    "mpn": product.modelNumber || product.model || product.id,
    "brand": {
      "@type": "Brand",
      "name": product.brand,
    },
    "category": product.category,
    "offers": {
      "@type": "Offer",
      "url": canonicalUrl,
      "priceCurrency": product.currency || "PKR",
      "price": product.price,
      "priceValidUntil": "2027-12-31",
      "itemCondition": "https://schema.org/NewCondition",
      "availability": availability,
      "seller": {
        "@type": "Organization",
        "name": "Basra.pk Pakistan",
      },
    },
  };

  // Genuine Customer Aggregate Rating (ONLY include if real ratings exist)
  if (product.rating && product.reviewCount && product.reviewCount > 0) {
    jsonLd.aggregateRating = {
      "@type": "AggregateRating",
      "ratingValue": product.rating,
      "reviewCount": product.reviewCount,
      "bestRating": "5",
      "worstRating": "1",
    };
  }

  return jsonLd;
}

/**
 * Generate schema.org/BreadcrumbList JSON-LD payload
 */
export function generateBreadcrumbJsonLd(
  items: Array<{ name: string; url: string }>,
  baseUrl: string = SITE_BASE_URL
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url.startsWith("http") ? item.url : `${baseUrl}${item.url}`,
    })),
  };
}

/**
 * SEO Health Indicator & Audit Results interface
 */
export interface SeoAuditItem {
  id: string;
  label: string;
  passed: boolean;
  warning?: string;
  severity: "error" | "warning" | "info";
}

export interface SeoAuditReport {
  score: number; // 0 to 100
  checks: SeoAuditItem[];
}

/**
 * Admin Product SEO Status Audit Tool
 */
export function auditProductSeoHealth(product: Partial<Product>): SeoAuditReport {
  const checks: SeoAuditItem[] = [];

  // 1. Meta Title (50-60 chars)
  const metaTitle = product.metaTitle || (product.title ? `${product.title} | Basra.pk` : "");
  if (!metaTitle) {
    checks.push({ id: "metaTitle", label: "SEO Meta Title", passed: false, warning: "Meta title is missing.", severity: "error" });
  } else if (metaTitle.length < 30 || metaTitle.length > 70) {
    checks.push({ id: "metaTitle", label: "SEO Meta Title Length", passed: false, warning: `Meta title length (${metaTitle.length} chars) should ideally be 50-60 characters.`, severity: "warning" });
  } else {
    checks.push({ id: "metaTitle", label: "SEO Meta Title", passed: true, severity: "info" });
  }

  // 2. Meta Description (120-160 chars)
  const metaDesc = product.metaDescription || product.shortDescription || "";
  if (!metaDesc) {
    checks.push({ id: "metaDescription", label: "Meta Description", passed: false, warning: "Meta description is missing.", severity: "error" });
  } else if (metaDesc.length < 80 || metaDesc.length > 170) {
    checks.push({ id: "metaDescription", label: "Meta Description Length", passed: false, warning: `Meta description length (${metaDesc.length} chars) should ideally be 120-160 characters.`, severity: "warning" });
  } else {
    checks.push({ id: "metaDescription", label: "Meta Description", passed: true, severity: "info" });
  }

  // 3. Clean Slug
  if (!product.slug) {
    checks.push({ id: "slug", label: "SEO Slug", passed: false, warning: "SEO URL slug is missing.", severity: "error" });
  } else if (/[^a-z0-9-]/g.test(product.slug)) {
    checks.push({ id: "slug", label: "Clean SEO Slug", passed: false, warning: "Slug contains special characters or uppercase letters.", severity: "warning" });
  } else {
    checks.push({ id: "slug", label: "Clean SEO Slug", passed: true, severity: "info" });
  }

  // 4. Primary Image
  if (!product.images || product.images.length === 0) {
    checks.push({ id: "primaryImage", label: "Primary Product Image", passed: false, warning: "Primary product image is missing.", severity: "error" });
  } else {
    checks.push({ id: "primaryImage", label: "Primary Product Image", passed: true, severity: "info" });
  }

  // 5. Image Alt Text
  if (!product.imageAlt && (!product.title || product.images?.length === 0)) {
    checks.push({ id: "imageAlt", label: "Image ALT Text", passed: false, warning: "Primary image ALT text is missing.", severity: "warning" });
  } else {
    checks.push({ id: "imageAlt", label: "Image ALT Text", passed: true, severity: "info" });
  }

  // 6. Category & Brand Classification
  if (!product.category) {
    checks.push({ id: "category", label: "Category Classification", passed: false, warning: "Product category is not assigned.", severity: "error" });
  } else {
    checks.push({ id: "category", label: "Category Classification", passed: true, severity: "info" });
  }

  if (!product.brand) {
    checks.push({ id: "brand", label: "Brand Classification", passed: false, warning: "Product brand is not assigned.", severity: "warning" });
  } else {
    checks.push({ id: "brand", label: "Brand Classification", passed: true, severity: "info" });
  }

  // 7. SKU & Identifiers
  if (!product.sku) {
    checks.push({ id: "sku", label: "SKU Identifier", passed: false, warning: "Product SKU is missing.", severity: "warning" });
  } else {
    checks.push({ id: "sku", label: "SKU Identifier", passed: true, severity: "info" });
  }

  // 8. Search Keywords & Tags
  if ((!product.searchKeywords || product.searchKeywords.length === 0) && (!product.tags || product.tags.length === 0)) {
    checks.push({ id: "keywords", label: "Search Keywords & Tags", passed: false, warning: "No search keywords or synonyms provided.", severity: "warning" });
  } else {
    checks.push({ id: "keywords", label: "Search Keywords & Tags", passed: true, severity: "info" });
  }

  const passedCount = checks.filter((c) => c.passed).length;
  const score = Math.round((passedCount / checks.length) * 100);

  return { score, checks };
}
