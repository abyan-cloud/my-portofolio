import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const isProductionDeployment = process.env.VERCEL_ENV === "production";
  const siteUrl = process.env.SITE_URL;
  const sitemap =
    isProductionDeployment && siteUrl
      ? new URL("/sitemap.xml", siteUrl).toString()
      : undefined;

  return {
    rules: isProductionDeployment
      ? { userAgent: "*", allow: "/" }
      : { userAgent: "*", disallow: "/" },
    ...(sitemap ? { sitemap } : {}),
  };
}
