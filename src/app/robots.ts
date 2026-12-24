import type { MetadataRoute } from "next";
import { tamAdres } from "@/data/seo";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: tamAdres("/sitemap.xml") };
}
