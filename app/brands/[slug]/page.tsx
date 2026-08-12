import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { MOCK_BRANDS, MOCK_PRODUCTS } from "@/data/mockProducts";
import { ProductCard } from "@/components/product/ProductCard";
import { generateBreadcrumbJsonLd, SITE_BASE_URL } from "@/lib/utils/seo";
import Link from "next/link";
import { ChevronRightIcon } from "@/components/ui/Icons";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const brand = MOCK_BRANDS.find((b) => b.slug === slug);

  if (!brand) return { title: "Brand Not Found | Basra.pk", robots: { index: false, follow: false } };

  const title = brand.metaTitle || `Original ${brand.name} Electronics in Pakistan | Basra.pk`;
  const description = brand.metaDescription || brand.description || `Shop genuine ${brand.name} products with official warranty.`;
  const canonical = `${SITE_BASE_URL}/brands/${brand.slug}`;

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
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function BrandDetailPage({ params }: Props) {
  const { slug } = await params;
  const brand = MOCK_BRANDS.find((b) => b.slug === slug);

  if (!brand) notFound();

  const brandProducts = MOCK_PRODUCTS.filter(
    (p) => (p.brandSlug || p.brand.toLowerCase()) === slug
  );

  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Brands", url: "/brands" },
    { name: brand.name, url: `/brands/${brand.slug}` },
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
          <span className="text-[#181818] font-medium">Brand: {brand.name}</span>
        </nav>

        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#EAEAEA] space-y-2 shadow-xs">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h1 className="text-3xl font-medium text-[#181818]">{brand.name}</h1>
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#FFE352] text-[#181818] border border-[#FFDC3A]">
              Official Partner Brand
            </span>
          </div>
          <p className="text-sm sm:text-base text-[#666666] font-normal max-w-2xl">{brand.description}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {brandProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </>
  );
}
