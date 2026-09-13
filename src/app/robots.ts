import type { MetadataRoute } from "next";

// Required for `output: "export"` — robots.txt is generated at build time.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://ddr-2027.vercel.app/sitemap.xml",
  };
}
