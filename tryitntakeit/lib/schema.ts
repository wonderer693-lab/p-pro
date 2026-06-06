interface SchemaOrg {
  "@context": string
  "@type": string
  [key: string]: unknown
}

export function breadcrumbSchema(items: { name: string; url: string }[]): SchemaOrg {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]): SchemaOrg {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

export function productSchema(name: string, description: string, price: number, currency: string): SchemaOrg {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    applicationCategory: "BusinessApplication",
    offers: [
      {
        "@type": "Offer",
        price,
        priceCurrency: currency || "USD",
      },
    ],
  };
}

export function comparisonSchema(
  mainToolName: string,
  mainToolDesc: string,
  comparedTools: { name: string; description: string }[]
): SchemaOrg {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: mainToolName,
    description: mainToolDesc,
    isSimilarTo: comparedTools.map((t) => ({
      "@type": "Product",
      name: t.name,
      description: t.description,
    })),
  };
}

export function articleSchema(
  headline: string,
  description: string,
  dateModified: string,
  image?: string
): SchemaOrg {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    dateModified,
    ...(image ? { image } : {}),
  };
}
