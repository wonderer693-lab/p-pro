import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getTools, getComparisons, getCategories } from "@/lib/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProsCons from "@/components/ProsCons";
import PriceCard from "@/components/PricingCard";
import SchemaMarkup from "@/components/SchemaMarkup";
import RelatedTools from "@/components/RelatedTools";
import { breadcrumbSchema, productSchema } from "@/lib/schema";

export function generateStaticParams() {
  return getTools().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTools().find((t) => t.slug === slug);
  if (!tool) return {};
  return {
    title: `${tool.name} Review, Pricing, Features & Alternatives (2026)`,
    description: `Learn about ${tool.name}: pricing from $${tool.pricing[0]?.monthly}/mo, key features, pros & cons, and the best alternatives.`,
    openGraph: { title: `${tool.name} Review 2026`, description: `${tool.name} pricing, features, pros, cons, and alternatives.` },
  };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getTools().find((t) => t.slug === slug);
  if (!tool) notFound();

  const cat = getCategories().find((c) => c.slug === tool.category);
  const comparisons = getComparisons().filter((c) =>
    c.expensiveSlugs.includes(tool.slug) || c.alternativeSlugs.includes(tool.slug)
  );

  return (
    <>
      <SchemaMarkup schema={productSchema(tool.name, tool.description, tool.pricing[0]?.monthly || 0, "USD")} />
      <SchemaMarkup schema={breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: cat?.name || "Tools", url: `/category/${tool.category}` },
        { name: tool.name, url: `/tool/${tool.slug}` },
      ])} />

      <Breadcrumbs items={[
        { name: "Home", url: "/" },
        { name: cat?.name || "Tools", url: `/category/${tool.category}` },
        { name: tool.name, url: `/tool/${tool.slug}` },
      ]} />

      <div className="mb-4 flex items-center gap-2">
        <span className="pill pill-blue">{tool.type === "expensive" ? "Premium" : "Budget-Friendly"}</span>
        {cat && <span className="pill pill-purple">{cat.name}</span>}
      </div>

      <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        {tool.name}: Review, Pricing & Features
      </h1>
      <p className="mb-8 text-lg text-slate-500">{tool.tagline}</p>

      <div className="mb-8 text-sm leading-relaxed text-slate-600">
        <p>{tool.description}</p>
      </div>

      <div className="mb-10 max-w-sm">
        <PriceCard
          name={tool.name}
          tagline={tool.tagline}
          pricing={tool.pricing}
          website={tool.website}
          affiliateLink={tool.affiliateLink}
          isAlternative={tool.type === "alternative"}
        />
      </div>

      <section className="mb-10">
        <h2 className="section-title">Key Features</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {tool.features.map((f, i) => (
            <div key={i} className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4">
              <svg className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" /></svg>
              <span className="text-sm text-slate-700">{f}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="section-title">Pricing</h2>
        <div className="space-y-2">
          {tool.pricing.map((plan, i) => (
            <div key={i} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4">
              <div>
                <span className="font-medium text-slate-800">{plan.name}</span>
                {plan.note && <span className="ml-2 text-xs text-slate-400">({plan.note})</span>}
              </div>
              <div className="text-right">
                <span className="text-lg font-bold text-slate-900">${plan.monthly}</span>
                <span className="text-sm text-slate-500">/mo</span>
                {plan.annual > 0 && (
                  <div className="text-xs text-slate-400">${plan.annual}/mo billed annually</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="section-title">Pros & Cons</h2>
        <ProsCons pros={tool.pros} cons={tool.cons} />
      </section>

      {comparisons.length > 0 && (
        <section className="mb-10">
          <h2 className="section-title">Comparisons</h2>
          <p className="section-subtitle">See how {tool.name} stacks up against alternatives.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {comparisons.map((c) => {
              const isExpensive = c.expensiveSlugs.includes(tool.slug);
              const otherSlugs = isExpensive ? c.alternativeSlugs : c.expensiveSlugs;
              const otherTools = getTools().filter((t) => otherSlugs.includes(t.slug));
              return (
                <a key={c.slug} href={`/compare/${c.slug}`} className="card-solid p-4 text-sm">
                  <span className="text-slate-800 font-medium">
                    {isExpensive ? `${tool.shortName} vs ${otherTools.map((t) => t.shortName).join(" & ")}` : `${otherTools.map((t) => t.shortName).join(" & ")} vs ${tool.shortName}`}
                  </span>
                  <span className="block text-xs text-slate-400 mt-1">View full comparison &rarr;</span>
                </a>
              );
            })}
          </div>
        </section>
      )}

      <RelatedTools currentSlug={tool.slug} />
    </>
  );
}
