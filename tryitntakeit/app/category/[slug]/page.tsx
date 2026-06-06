import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCategories, getComparisonsByCategory, getToolsByCategory, getToolsBySlugs } from "@/lib/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import SchemaMarkup from "@/components/SchemaMarkup";
import { breadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return getCategories().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategories().find((c) => c.slug === slug);
  if (!cat) return {};
  return {
    title: `Best ${cat.name}: Tools, Comparisons, and Pricing (2026)`,
    description: cat.description,
    openGraph: { title: `Best ${cat.name} Tools 2026`, description: cat.description.slice(0, 160) },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = getCategories().find((c) => c.slug === slug);
  if (!cat) notFound();

  const comparisons = getComparisonsByCategory(slug);
  const tools = getToolsByCategory(slug);

  return (
    <>
      <SchemaMarkup schema={breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: cat.name, url: `/category/${cat.slug}` },
      ])} />

      <Breadcrumbs items={[
        { name: "Home", url: "/" },
        { name: cat.name, url: `/category/${cat.slug}` },
      ]} />

      <div className="mb-4">
        <span className="pill pill-purple">Category</span>
      </div>

      <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Best {cat.name}: Tools & Comparisons
      </h1>
      <p className="mb-8 text-lg leading-relaxed text-slate-500">{cat.description}</p>

      <section className="mb-10">
        <h2 className="section-title">Tool Comparisons in {cat.name}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {comparisons.map((comp) => {
            const expensive = getToolsBySlugs(comp.expensiveSlugs);
            const alternative = getToolsBySlugs(comp.alternativeSlugs);
            return (
              <a key={comp.slug} href={`/compare/${comp.slug}`} className="card-solid p-5">
                <h3 className="font-semibold text-slate-800">
                  {expensive.map((t) => t.shortName).join(" & ")} vs {alternative.map((t) => t.shortName).join(" & ")}
                </h3>
                <p className="mt-1 text-sm text-slate-500">{comp.overview.slice(0, 120)}...</p>
                <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
                  <span>Save up to ${Math.round(expensive[0]?.pricing[0]?.monthly - alternative[0]?.pricing[0]?.monthly)}/mo</span>
                  <span>&middot;</span>
                  <span>{comp.faq.length} FAQs</span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="section-title">All Tools in {cat.name}</h2>
        <p className="section-subtitle">{tools.length} tools analyzed and compared.</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <a key={tool.slug} href={`/tool/${tool.slug}`} className="card p-4 text-center">
              <span className={`pill text-xs ${tool.type === "expensive" ? "pill-blue" : "pill-green"}`}>
                {tool.type === "expensive" ? "Premium" : "Affordable"}
              </span>
              <h3 className="mt-2 font-semibold text-slate-800">{tool.name}</h3>
              <p className="mt-1 text-xs text-slate-500">From ${tool.pricing[0]?.monthly}/mo</p>
              <span className="mt-2 inline-block text-xs text-blue-600">View profile &rarr;</span>
            </a>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="section-title">Best {cat.name} Picks</h2>
        <p className="section-subtitle">Our recommended affordable alternatives in this category.</p>
        <div className="rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-6 text-center">
          <p className="text-sm text-slate-600">
            See our top picks for the best affordable {cat.name.toLowerCase()} tools.
          </p>
          <a href={`/best/${cat.slug}`} className="btn-primary mt-4 inline-flex">
            View Best Picks &rarr;
          </a>
        </div>
      </section>
    </>
  );
}
