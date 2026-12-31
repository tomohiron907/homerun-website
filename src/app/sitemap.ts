import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * Required by `output: "export"`: without it Next treats the route as dynamic
 * and refuses to emit a file. `new Date()` below is therefore evaluated once,
 * at build time. (静的エクスポートでは必須。lastModified はビルド時刻になる)
 */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: `${site.url}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/privacy/`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
