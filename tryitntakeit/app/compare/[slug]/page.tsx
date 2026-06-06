import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getComparisons, getToolsBySlugs, getCategories, getIntroText } from "@/lib/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProsCons from "@/components/ProsCons";
import ComparisonTable from "@/components/ComparisonTable";
import PriceCard from "@/components/PricingCard";
import FaqSection from "@/components/FaqSection";
import SchemaMarkup from "@/components/SchemaMarkup";
import CategoryComparisons from "@/components/CategoryComparisons";
import SavingsCalculator from "@/components/SavingsCalculator";
import { breadcrumbSchema, faqSchema, comparisonSchema } from "@/lib/schema";

export function generateStaticParams() {
  return getComparisons().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const comp = getComparisons().find((c) => c.slug === slug);
  if (!comp) return {};
  const expensive = getToolsBySlugs(comp.expensiveSlugs);
  const alternative = getToolsBySlugs(comp.alternativeSlugs);
  const title = `${expensive.map((t) => t.name).join(" & ")} vs ${alternative.map((t) => t.name).join(" & ")} (2026) — Which Is Better?`;
  const desc = `Compare ${expensive.map((t) => t.name).join(" & ")} vs ${alternative.map((t) => t.name).join(" & ")}. Features, pricing, pros & cons. Find out which is right for your business.`;
  return { title, description: desc, openGraph: { title, description: desc } };
}

export default async function ComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const comp = getComparisons().find((c) => c.slug === slug);
  if (!comp) notFound();

  const expensive = getToolsBySlugs(comp.expensiveSlugs);
  const alternative = getToolsBySlugs(comp.alternativeSlugs);
  const cat = getCategories().find((c) => c.slug === comp.category);
  const introText = getIntroText(comp);

  const comparisonItems = expensive[0]?.features.map((f, i) => ({
    feature: f,
    expensive: "Available",
    alternative: alternative[0]?.features[i] || alternative[0]?.features.includes(f) ? "Available" : "Limited",
  })) || [];

  return (
    <div className="pb-24">
      <SchemaMarkup schema={comparisonSchema(
        expensive.map((t) => t.name).join(" & "),
        expensive.map((t) => t.description.slice(0, 100)).join(" "),
        alternative.map((t) => ({ name: t.name, description: t.description.slice(0, 100) }))
      )} />
      <SchemaMarkup schema={breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: `${expensive.map((t) => t.shortName).join(" & ")} vs ${alternative.map((t) => t.shortName).join(" & ")}`, url: `/compare/${comp.slug}` },
      ])} />
      <SchemaMarkup schema={faqSchema(comp.faq)} />

      <Breadcrumbs items={[
        { name: "Home", url: "/" },
        { name: cat?.name || "Comparisons", url: `/category/${comp.category}` },
        { name: `${expensive.map((t) => t.shortName).join("/")} vs ${alternative.map((t) => t.shortName).join("/")}`, url: `/compare/${comp.slug}` },
      ]} />

      <div className="mb-4 flex items-center gap-2">
        <span className="pill pill-purple">Comparison</span>
        {cat && <span className="pill pill-blue">{cat.name}</span>}
        <span className="text-xs text-slate-400">Updated 2026</span>
      </div>

      <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        {expensive.map((t) => t.name).join(" & ")} vs {alternative.map((t) => t.name).join(" & ")}
      </h1>
      <p className="mb-2 text-lg text-slate-500">Which platform is right for your business?</p>

      <div className="mb-8 text-sm leading-relaxed text-slate-600">
        <p>{introText}</p>
      </div>

      <div className="mb-10 grid gap-5 sm:grid-cols-2">
        {expensive.map((t) => (
          <PriceCard key={t.slug} name={t.name} tagline={t.tagline} pricing={t.pricing} website={t.website} affiliateLink={t.affiliateLink} />
        ))}
        {alternative.map((t) => (
          <PriceCard key={t.slug} name={t.name} tagline={t.tagline} pricing={t.pricing} website={t.website} affiliateLink={t.affiliateLink} isAlternative />
        ))}
      </div>

      <section className="mb-10">
        <h2 className="section-title">Quick Verdict</h2>
        <div className="card-glass p-6">
          <p className="leading-relaxed text-slate-600">{comp.verdict}</p>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="section-title">About {expensive.map((t) => t.name).join(" & ")}</h2>
        <div className="space-y-4">
          {expensive.map((t) => (
            <div key={t.slug} className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="mb-1 font-semibold text-slate-800">{t.name}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{t.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="section-title">About {alternative.map((t) => t.name).join(" & ")}</h2>
        <div className="space-y-4">
          {alternative.map((t) => (
            <div key={t.slug} className="rounded-xl border border-emerald-200 bg-emerald-50/30 p-5">
              <h3 className="mb-1 font-semibold text-emerald-800">{t.name}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{t.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="section-title">Pros & Cons</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {expensive.map((t) => (
            <ProsCons key={t.slug} pros={t.pros} cons={t.cons} />
          ))}
          {alternative.map((t) => (
            <ProsCons key={t.slug} pros={t.pros} cons={t.cons} />
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="section-title">Feature Comparison</h2>
        <ComparisonTable items={comparisonItems} title={`${expensive.map((t) => t.shortName).join(" & ")} vs ${alternative.map((t) => t.shortName).join(" & ")}`} />
      </section>

      <section className="mb-10">
        <h2 className="section-title">Who Should Choose What</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-5">
            <h3 className="font-semibold text-blue-800">Choose {expensive.map((t) => t.shortName).join(" or ")} if you need:</h3>
            <ul className="mt-3 space-y-2">
              <li className="flex items-start gap-2 text-sm text-blue-700">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                Industry-leading features and data depth
              </li>
              <li className="flex items-start gap-2 text-sm text-blue-700">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                Enterprise-grade support and reliability
              </li>
              <li className="flex items-start gap-2 text-sm text-blue-700">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                The largest dataset and most integrations
              </li>
            </ul>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
            <h3 className="font-semibold text-emerald-800">Choose {alternative.map((t) => t.shortName).join(" or ")} if you need:</h3>
            <ul className="mt-3 space-y-2">
              <li className="flex items-start gap-2 text-sm text-emerald-700">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                Affordable pricing without sacrificing features
              </li>
              <li className="flex items-start gap-2 text-sm text-emerald-700">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                Simple setup and easier learning curve
              </li>
              <li className="flex items-start gap-2 text-sm text-emerald-700">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                Better value for small teams and startups
              </li>
            </ul>
          </div>
        </div>
      </section>

      <CategoryComparisons currentSlug={comp.slug} />
      <SavingsCalculator
        expensiveName={expensive[0]?.name || ""}
        expensivePrice={expensive[0]?.pricing[0]?.monthly || 0}
        alternativeName={alternative[0]?.name || ""}
        alternativePrice={alternative[0]?.pricing[0]?.monthly || 0}
        alternativeLink={alternative[0]?.affiliateLink || alternative[0]?.website || ""}
      />

      {comp.contextual_phrasing && comp.contextual_phrasing.length > 0 && (
        <section className="mb-10">
          <h2 className="section-title">Contextual Comparison</h2>
          <div className="space-y-4">
            {comp.contextual_phrasing.map((text, i) => (
              <div key={i} className="card-glass border-l-4 border-l-emerald-500 p-5">
                <p className="leading-relaxed text-slate-600 text-sm [&>strong]:font-semibold [&>strong]:text-emerald-700" dangerouslySetInnerHTML={{ __html: text }} />
              </div>
            ))}
          </div>
        </section>
      )}

      {comp.decision_matrix && comp.decision_matrix.length > 0 && (
        <section className="mb-10">
          <h2 className="section-title">Decision Matrix: Side-by-Side Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-3 pr-4 font-semibold text-slate-700">Feature Differentiator</th>
                  <th className="py-3 pr-4 font-semibold text-slate-700">{expensive.map((t) => t.shortName).join(" / ")}</th>
                  <th className="py-3 pr-4 font-semibold text-slate-700">{alternative.map((t) => t.shortName).join(" / ")}</th>
                  <th className="py-3 pr-4 font-semibold text-slate-700">Winner</th>
                  <th className="py-3 font-semibold text-slate-700">Why</th>
                </tr>
              </thead>
              <tbody>
                {comp.decision_matrix.map((row, i) => (
                  <tr key={i} className="border-b border-slate-100">
                    <td className="py-3 pr-4 text-slate-800 font-medium">{row.feature_differentiator}</td>
                    <td className="py-3 pr-4 text-slate-600">{row.tool_a_capability}</td>
                    <td className="py-3 pr-4 text-slate-600">{row.tool_b_capability}</td>
                    <td className="py-3 pr-4">
                      <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${row.winner === "Tie" ? "bg-slate-100 text-slate-600" : row.winner === alternative.map((t) => t.shortName).join(" / ") || row.winner === alternative[0]?.shortName ? "bg-emerald-100 text-emerald-700" : "bg-blue-100 text-blue-700"}`}>{row.winner}</span>
                    </td>
                    <td className="py-3 text-slate-500 text-xs leading-relaxed">{row.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section id="faq">
        <FaqSection items={comp.faq} />
      </section>
    </div>
  );
}
