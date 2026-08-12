import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://basra.pk";

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/products/", "/categories/", "/brands/"],
        disallow: [
          "/cart",
          "/checkout",
          "/account",
          "/wishlist",
          "/compare",
          "/search",
          "/admin",
          "/api/",
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
