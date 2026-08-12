import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { MOCK_PRODUCTS } from "@/data/mockProducts";
import { generateProductJsonLd, generateBreadcrumbJsonLd, SITE_BASE_URL } from "@/lib/utils/seo";
import ProductDetailClient from "./ProductDetailClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = MOCK_PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: "Product Not Found | Basra.pk",
      robots: { index: false, follow: false },
    };
  }

  const title = product.metaTitle || `${product.title} | Basra.pk`;
  const description = product.metaDescription || product.shortDescription;
  const canonical = product.canonicalUrl || `${SITE_BASE_URL}/products/${product.slug}`;
  const mainImage = product.ogImage || product.images?.[0] || "/images/cooling-fans/piva_x30_cooling_fan-removebg-preview.webp";

  return {
    title,
    description,
    keywords: product.seoKeywords || product.searchKeywords || [product.title, product.brand, product.category],
    alternates: {
      canonical,
    },
    openGraph: {
      title: product.ogTitle || title,
      description: product.ogDescription || description,
      url: canonical,
      siteName: "Basra.pk Pakistan",
      images: [
        {
          url: mainImage.startsWith("http") ? mainImage : `${SITE_BASE_URL}${mainImage}`,
          alt: product.imageAlt || product.title,
        },
      ],
      locale: "en_PK",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: product.ogTitle || title,
      description: product.ogDescription || description,
      images: [mainImage.startsWith("http") ? mainImage : `${SITE_BASE_URL}${mainImage}`],
    },
    robots: {
      index: product.isActive !== false,
      follow: true,
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = MOCK_PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  // Generate JSON-LD Structured Data
  const productJsonLd = generateProductJsonLd(product);
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Categories", url: "/categories" },
    { name: product.category, url: `/categories/${product.categorySlug}` },
    { name: product.title, url: `/products/${product.slug}` },
  ]);

  return (
    <>
      {/* Schema.org Product JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      {/* Schema.org BreadcrumbList JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProductDetailClient product={product} />
    </>
  );
}
