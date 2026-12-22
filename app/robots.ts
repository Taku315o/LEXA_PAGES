import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://lexa-learn.com";
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/s/", "/shared-deck/", "/invite", "/referral-invite/"],
    },
    sitemap: `${siteUrl.replace(/\/$/, "")}/sitemap.xml`,
  };
}
