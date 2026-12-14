import type { MetadataRoute } from "next";
import { siteMeta } from "@/data";

export default function robots(): MetadataRoute.Robots {
  const base = siteMeta.url.replace(/\/$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/favorites", "/my-programs", "/dashboard", "/share/"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
