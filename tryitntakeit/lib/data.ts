import { RootData, SiteInfo, Tool, ComparisonPair, Category } from "./types";
import raw from "@/data/comparisons.json";

const data = raw as unknown as RootData;

export function getSite(): SiteInfo {
  return data.site;
}

export function getTools(): Tool[] {
  return data.tools;
}

export function getTool(slug: string): Tool | undefined {
  return data.tools.find((t) => t.slug === slug);
}

export function getExpensiveTools(): Tool[] {
  return data.tools.filter((t) => t.type === "expensive");
}

export function getAlternativeTools(): Tool[] {
  return data.tools.filter((t) => t.type === "alternative");
}

export function getComparisons(): ComparisonPair[] {
  return data.comparisons;
}

export function getComparison(slug: string): ComparisonPair | undefined {
  return data.comparisons.find((c) => c.slug === slug);
}

export function getCategories(): Category[] {
  return data.categories;
}

export function getCategory(slug: string): Category | undefined {
  return data.categories.find((c) => c.slug === slug);
}

export function getComparisonsByCategory(categorySlug: string): ComparisonPair[] {
  return data.comparisons.filter((c) => c.category === categorySlug);
}

export function getToolsByCategory(categorySlug: string): Tool[] {
  return data.tools.filter((t) => t.category === categorySlug);
}

export function getToolsBySlugs(slugs: string[]): Tool[] {
  return data.tools.filter((t) => slugs.includes(t.slug));
}

export function getRelatedTools(slug: string): Tool[] {
  const tool = getTool(slug);
  if (!tool) return [];
  return data.tools.filter((t) => t.category === tool.category && t.slug !== slug);
}

export function getRelatedComparisons(slug: string): ComparisonPair[] {
  const comparison = getComparison(slug);
  if (!comparison) return [];
  return data.comparisons.filter((c) => c.category === comparison.category && c.slug !== slug);
}

const INTRO_TEMPLATES: string[] = [
  "",
  "If you are trying to decide between {expensive} and {alternative}, you have probably noticed that they serve similar core functions but differ significantly in pricing and approach. {expensive} is the premium, feature-rich option trusted by large organizations, while {alternative} offers a more accessible entry point without sacrificing the essentials. This comparison breaks down their features, pricing, and ideal use cases to help you make the right choice for your specific situation.",
  "Should you stick with the industry-standard tool or switch to a more affordable alternative? This is the question many businesses face when evaluating {expensive} against {alternative}. {expensive} has the brand recognition and comprehensive feature set, while {alternative} has built a loyal following by delivering strong core functionality at a much lower price. Here is how they actually compare in real-world use.",
  "Price is often the deciding factor between {expensive} and {alternative}, but it should not be the only one. {expensive} starts at ${expensivePrice}/month while {alternative} starts at ${alternativePrice}/month. However, the total cost of ownership includes setup time, learning curve, integrations, and scalability. This comparison goes beyond the price tag to evaluate what you actually get for your money with each platform.",
  "{expensive} was built for {expensiveAudience}, while {alternative} excels at serving {alternativeAudience}. Understanding these different design philosophies is key to making the right choice. This comparison examines the strengths and weaknesses of each platform across the criteria that actually matter for your specific use case.",
  "After evaluating both {expensive} and {alternative} across dozens of criteria including features, pricing, user experience, and customer support, here is what we found. Both platforms have their strengths, but they serve different segments of the market. The right choice depends on your budget, technical requirements, and growth plans."
];

export function getIntroText(comparison: ComparisonPair): string {
  const template = INTRO_TEMPLATES[comparison.introTemplate] || INTRO_TEMPLATES[1];
  const expensiveTools = getToolsBySlugs(comparison.expensiveSlugs);
  const alternativeTools = getToolsBySlugs(comparison.alternativeSlugs);
  const expensive = expensiveTools.map((t) => t.name).join(" and ");
  const alternative = alternativeTools.map((t) => t.name).join(" and ");
  const expensivePrice = expensiveTools[0]?.pricing[0]?.monthly || 0;
  const alternativePrice = alternativeTools[0]?.pricing[0]?.monthly || 0;

  return template
    .replace(/{expensive}/g, expensive)
    .replace(/{alternative}/g, alternative)
    .replace(/{expensivePrice}/g, String(expensivePrice))
    .replace(/{alternativePrice}/g, String(alternativePrice))
    .replace(/{expensiveAudience}/g, "enterprise teams and power users")
    .replace(/{alternativeAudience}/g, "small businesses and budget-conscious teams");
}
