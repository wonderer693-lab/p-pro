export interface SiteInfo {
  name: string
  url: string
  tagline: string
}

export interface PricingPlan {
  name: string
  monthly: number
  annual: number
  note?: string
}

export interface Tool {
  slug: string
  name: string
  shortName: string
  type: "expensive" | "alternative"
  category: string
  tagline: string
  description: string
  website: string
  affiliateLink: string
  pricing: PricingPlan[]
  features: string[]
  pros: string[]
  cons: string[]
}

export interface DecisionMatrixRow {
  feature_differentiator: string
  tool_a_capability: string
  tool_b_capability: string
  winner: string
  why: string
}

export interface ComparisonPair {
  slug: string
  expensiveSlugs: string[]
  alternativeSlugs: string[]
  category: string
  overview: string
  verdict: string
  faq: { q: string; a: string }[]
  introTemplate: number
  contextual_phrasing?: string[]
  decision_matrix?: DecisionMatrixRow[]
}

export interface Category {
  slug: string
  name: string
  description: string
  tools: string[]
}

export interface RootData {
  site: SiteInfo
  tools: Tool[]
  comparisons: ComparisonPair[]
  categories: Category[]
}
