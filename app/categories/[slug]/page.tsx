import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from "@/data/mockProducts";
import { ProductCard } from "@/components/product/ProductCard";
import { generateBreadcrumbJsonLd, SITE_BASE_URL } from "@/lib/utils/seo";
import Link from "next/link";
import { ChevronRightIcon } from "@/components/ui/Icons";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = MOCK_CATEGORIES.find((c) => c.slug === slug);

  if (!category) return { title: "Category Not Found | Basra.pk", robots: { index: false, follow: false } };

  const title = category.metaTitle || `${category.name} Accessories & Gear | Basra.pk`;
  const description = category.metaDescription || `Shop authentic ${category.name} in Pakistan with fast nationwide delivery.`;
  const canonical = `${SITE_BASE_URL}/categories/${category.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Basra.pk Pakistan",
      images: [
        {
          url: category.ogImage ? `${SITE_BASE_URL}${category.ogImage}` : `${SITE_BASE_URL}/images/cooling-fans/piva_x30_cooling_fan-removebg-preview.webp`,
          alt: category.name,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function CategoryDetailPage({ params }: Props) {
  const { slug } = await params;
  const category = MOCK_CATEGORIES.find((c) => c.slug === slug);

  if (!category) notFound();

  const categoryProducts = MOCK_PRODUCTS.filter((p) => p.categorySlug === slug);

  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Categories", url: "/categories" },
    { name: category.name, url: `/categories/${category.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="space-y-6">
        <nav className="text-[15px] font-normal text-[#666666] flex items-center gap-2">
          <Link href="/" className="hover:text-[#FF5533]">Home</Link>
          <ChevronRightIcon size={14} />
          <Link href="/categories" className="hover:text-[#FF5533]">Categories</Link>
          <ChevronRightIcon size={14} />
          <span className="text-[#181818] font-medium">{category.name}</span>
        </nav>

        {/* Primary Coral Red (#FF5533) Category Header Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#FF5533] text-white space-y-2 shadow-xs">
          <span className="px-3 py-1 rounded-full bg-[#FFE352] text-[#FF5533] text-xs font-medium border border-[#FFDC3A] inline-block">
            ELECTRONICS CATEGORY
          </span>
          <h1 className="text-3xl font-medium text-white">{category.name}</h1>
          <p className="text-base text-white/90 font-normal">
            {category.description || `Showing ${categoryProducts.length} verified authentic products in Pakistan.`}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {categoryProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </>
  );
}
