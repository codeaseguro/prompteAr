import type { MetadataRoute } from "next";
import { getAllGuides, getAllPrompts } from "@/lib/content";
import { CATEGORIES } from "@/lib/schema";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return [
    "",
    "/guias",
    "/about",
    ...CATEGORIES.map((c) => `/prompts/${c}`),
    ...getAllPrompts().map((p) => `/prompts/${p.category}/${p.slug}`),
    ...getAllGuides().map((g) => `/guias/${g.slug}`),
  ].map((path) => ({ url: `${base}${path}` }));
}
