import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCategories, getComparisonsByCategory, getToolsByCategory, getToolsBySlugs } from "@/lib/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import SchemaMarkup from "@/components/SchemaMarkup";
import SavingsCalculator from "@/components/SavingsCalculator";
import { breadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return getCategories().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategories().find((c) => c.slug === slug);
  if (!cat) return {};
  return {
    title: `Best Affordable ${cat.name} Tools (2026): Top Alternatives Compared`,
    description: `Find the best affordable ${cat.name.toLowerCase()} tools. Compare features, pricing, and find the perfect alternative to expensive software.`,
    openGraph: { title: `Best ${cat.name} Tools 2026`, description: `Top affordable ${cat.name.toLowerCase()} tools compared.` },
  };
}

export default async function BestPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = getCategories().find((c) => c.slug === slug);
  if (!cat) notFound();

  const comparisons = getComparisonsByCategory(slug);
  const tools = getToolsByCategory(slug);
  const alternatives = tools.filter((t) => t.type === "alternative");
  const expensiveTools = tools.filter((t) => t.type === "expensive");

  return (
    <>
      <SchemaMarkup schema={breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: `Best ${cat.name}`, url: `/best/${cat.slug}` },
      ])} />

      <Breadcrumbs items={[
        { name: "Home", url: "/" },
        { name: `Best ${cat.name} Tools`, url: `/best/${cat.slug}` },
      ]} />

      <div className="mb-4">
        <span className="pill pill-amber">Best Picks</span>
        <span className="ml-2 pill pill-blue">{cat.name}</span>
      </div>

      <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Best Affordable {cat.name} Tools (2026)
      </h1>
      <p className="mb-8 text-lg text-slate-500">{cat.description}</p>

      <section className="mb-10">
        <h2 className="section-title">Top Affordable Alternatives</h2>
        <div className="space-y-5">
          {comparisons.map((comp, idx) => {
            const alternative = getToolsBySlugs(comp.alternativeSlugs);
            const expensive = getToolsBySlugs(comp.expensiveSlugs);
            const altTool = alternative[0];
            if (!altTool) return null;
            return (
              <div key={comp.slug} className="card-solid overflow-hidden">
                <div className="flex items-start gap-4 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700">
                    {idx + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-slate-800">{altTool.name}</h3>
                        <p className="mt-0.5 text-sm text-slate-500">{altTool.tagline}</p>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="text-lg font-bold text-slate-900">${altTool.pricing[0]?.monthly}</div>
                        <div className="text-xs text-slate-400">/mo</div>
                      </div>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {altTool.description.slice(0, 200)}...
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {altTool.features.slice(0, 4).map((f, i) => (
                        <span key={i} className="feature-badge text-xs">{f}</span>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <a href={altTool.affiliateLink || altTool.website} target="_blank" rel="noopener noreferrer nofollow" className="btn-primary !py-1.5 !px-3 text-xs">
                        Visit {altTool.shortName} →
                      </a>
                      <a href={`/compare/${comp.slug}`} className="btn-ghost !py-1.5 !px-3 text-xs">
                        vs {expensive.map((t) => t.shortName).join(" & ")} →
                      </a>
                      <a href={`/tool/${altTool.slug}`} className="btn-ghost !py-1.5 !px-3 text-xs">
                        Full review →
                      </a>
                    </div>
                    <div className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-400">
                      Instead of <span className="font-medium text-slate-600">{expensive.map((t) => t.name).join(" & ")}</span>
                      {expensive[0] && altTool.pricing[0] && (
                        <span> — Save up to ${Math.round(expensive[0].pricing[0].monthly - altTool.pricing[0].monthly)}/month</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="border-t border-slate-100 px-5 py-4">
                  <SavingsCalculator
                    expensiveName={expensive[0]?.name || ""}
                    expensivePrice={expensive[0]?.pricing[0]?.monthly || 0}
                    alternativeName={altTool?.name || ""}
                    alternativePrice={altTool?.pricing[0]?.monthly || 0}
                    alternativeLink={altTool?.affiliateLink || altTool?.website || ""}
                    variant="inline"
                    showHeading={false}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="section-title">Comparison Table</h2>
        <p className="section-subtitle">Quick overview of all tools in this category.</p>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-4 py-3 font-semibold text-slate-700">Tool</th>
                <th className="px-4 py-3 font-semibold text-slate-700">Type</th>
                <th className="px-4 py-3 font-semibold text-slate-700">Starting Price</th>
                <th className="px-4 py-3 font-semibold text-slate-700">Key Features</th>
              </tr>
            </thead>
            <tbody>
              {tools.map((tool, i) => (
                <tr key={tool.slug} className={i % 2 === 0 ? "bg-white" : "bg-slate-50/50"}>
                  <td className="px-4 py-3 font-medium text-slate-800">
                    <a href={`/tool/${tool.slug}`} className="hover:text-blue-600">{tool.name}</a>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`pill text-xs ${tool.type === "expensive" ? "pill-blue" : "pill-green"}`}>
                      {tool.type === "expensive" ? "Premium" : "Affordable"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    ${tool.pricing[0]?.monthly}/mo
                    {tool.pricing[0]?.annual > 0 && <span className="text-xs text-slate-400"> (${tool.pricing[0]?.annual}/mo yr)</span>}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">
                    {tool.features.slice(0, 3).join(", ")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mb-10 text-center">
        <a href={`/category/${cat.slug}`} className="btn-secondary">
          View all {cat.name} comparisons →
        </a>
      </div>
    </>
  );
}
