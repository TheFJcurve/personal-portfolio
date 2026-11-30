import type { MetadataRoute } from "next";
import { content } from "@/content";

const { profile } = content;

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${profile.siteUrl}/`, changeFrequency: "monthly", priority: 1 }];
}
