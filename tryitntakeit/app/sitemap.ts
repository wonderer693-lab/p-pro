import type { MetadataRoute } from "next";
import { getComparisons, getTools, getCategories } from "@/lib/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = "https://saascostcut.com";

  const staticPages: MetadataRoute.Sitemap = [
    { url: site, changeFrequency: "monthly", priority: 1.0 },
  ];

  const comparisonPages = getComparisons().map((c) => ({
    url: `${site}/compare/${c.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const toolPages = getTools().map((t) => ({
    url: `${site}/tool/${t.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const categoryPages = getCategories().map((cat) => ({
    url: `${site}/category/${cat.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const bestPages = getCategories().map((cat) => ({
    url: `${site}/best/${cat.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    ...staticPages,
    ...comparisonPages,
    ...toolPages,
    ...categoryPages,
    ...bestPages,
  ];
}
