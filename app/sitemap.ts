import { MetadataRoute } from "next";
import { MOCK_PRODUCTS, MOCK_CATEGORIES, MOCK_BRANDS } from "@/data/mockProducts";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://basra.pk";
  const currentDate = new Date().toISOString();

  // Static core pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/categories`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  // Product pages
  const productPages: MetadataRoute.Sitemap = MOCK_PRODUCTS.map((p) => ({
    url: p.canonicalUrl || `${baseUrl}/products/${p.slug}`,
    lastModified: p.updatedAt || currentDate,
    changeFrequency: "weekly",
    priority: p.isFeatured ? 0.9 : 0.8,
  }));

  // Category pages
  const categoryPages: MetadataRoute.Sitemap = MOCK_CATEGORIES.map((c) => ({
    url: `${baseUrl}/categories/${c.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // Brand pages
  const brandPages: MetadataRoute.Sitemap = MOCK_BRANDS.map((b) => ({
    url: `${baseUrl}/brands/${b.slug}`,
    lastModified: currentDate,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...productPages, ...categoryPages, ...brandPages];
}
