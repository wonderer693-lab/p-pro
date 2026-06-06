import Link from "next/link";
import { getSite, getComparisons, getCategories, getToolsBySlugs } from "@/lib/data";
import TrustBar from "@/components/TrustBar";
import SavingsCalculator from "@/components/SavingsCalculator";
import SchemaMarkup from "@/components/SchemaMarkup";

const site = getSite();
const comparisons = getComparisons();
const categories = getCategories();

const biggestSaver = comparisons
  .map((c) => {
    const expensive = getToolsBySlugs(c.expensiveSlugs);
    const alternative = getToolsBySlugs(c.alternativeSlugs);
    const diff = (expensive[0]?.pricing[0]?.monthly || 0) - (alternative[0]?.pricing[0]?.monthly || 0);
    return { c, expensive: expensive[0], alternative: alternative[0], diff };
  })
  .sort((a, b) => b.diff - a.diff)[0];

export default function HomePage() {
  return (
    <>
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: site.name,
        description: site.tagline,
        url: site.url,
      }} />

      <section className="mb-12 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-medium text-blue-700">
          15+ in-depth comparisons &middot; Updated 2026
        </div>
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Find Affordable <span className="gradient-text">SaaS Alternatives</span>
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-500">
          {site.tagline}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {categories.slice(0, 4).map((cat) => (
            <Link key={cat.slug} href={`/category/${cat.slug}`} className="btn-secondary !py-2 !px-4 text-sm">
              {cat.name}
            </Link>
          ))}
        </div>
      </section>

      <TrustBar />

      {biggestSaver && biggestSaver.diff > 0 && (
        <section className="mb-12">
          <div className="mx-auto max-w-2xl text-center">
            <SavingsCalculator
              expensiveName={biggestSaver.expensive?.name || ""}
              expensivePrice={biggestSaver.expensive?.pricing[0]?.monthly || 0}
              alternativeName={biggestSaver.alternative?.name || ""}
              alternativePrice={biggestSaver.alternative?.pricing[0]?.monthly || 0}
              alternativeLink={biggestSaver.alternative?.affiliateLink || biggestSaver.alternative?.website || ""}
              variant="inline"
            />
          </div>
        </section>
      )}

      <section className="mb-12">
        <h2 className="section-title">Featured Comparisons</h2>
        <p className="section-subtitle">Side-by-side analysis of expensive tools vs affordable alternatives.</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {comparisons.slice(0, 9).map((comp) => {
            const expensive = getToolsBySlugs(comp.expensiveSlugs);
            const alternative = getToolsBySlugs(comp.alternativeSlugs);
            const cat = categories.find((c) => c.slug === comp.category);
            return (
              <Link
                key={comp.slug}
                href={`/compare/${comp.slug}`}
                className="card-solid p-5"
              >
                <div className="mb-3 flex items-center gap-2">
                  <span className="pill pill-blue text-xs">{cat?.name || comp.category}</span>
                </div>
                <h3 className="mb-1 font-semibold text-slate-800">
                  {expensive.map((t) => t.shortName).join(" & ")} vs {alternative.map((t) => t.shortName).join(" & ")}
                </h3>
                <p className="text-xs text-slate-400">
                  Save up to ${Math.round(expensive[0]?.pricing[0]?.monthly - alternative[0]?.pricing[0]?.monthly)}/mo
                </p>
              </Link>
            );
          })}
        </div>
        <div className="mt-6 text-center">
          <Link href={`/compare/${comparisons[0]?.slug}`} className="btn-ghost text-sm font-medium">
            View all 15 comparisons &rarr;
          </Link>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="section-title">Browse by Category</h2>
        <p className="section-subtitle">Explore tools grouped by function and use case.</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="card p-5"
            >
              <h3 className="mb-1 font-semibold text-slate-800">{cat.name}</h3>
              <p className="text-xs text-slate-500">{cat.description.slice(0, 100)}...</p>
              <span className="mt-2 inline-block text-xs font-medium text-blue-600">{cat.tools.length} tools &rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="section-title">Best Picks by Category</h2>
        <p className="section-subtitle">Our top recommended affordable alternatives in each category.</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/best/${cat.slug}`}
              className="card-glass p-5 text-center"
            >
              <h3 className="font-semibold text-slate-800">Best {cat.name}</h3>
              <p className="mt-1 text-xs text-slate-500">Top affordable picks</p>
              <span className="mt-2 inline-block text-sm font-medium text-blue-600">See picks &rarr;</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
