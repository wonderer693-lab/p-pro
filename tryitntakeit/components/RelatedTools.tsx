import { getRelatedTools } from "@/lib/data";

export default function RelatedTools({ currentSlug }: { currentSlug: string }) {
  const tools = getRelatedTools(currentSlug);
  if (tools.length === 0) return null;

  return (
    <section className="mb-10">
      <h2 className="section-title">Related Tools</h2>
      <p className="section-subtitle">Other tools in the same category.</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((t) => (
          <a key={t.slug} href={`/tool/${t.slug}`} className="card-solid p-4 text-sm">
            <span className="text-slate-800 font-medium">{t.name}</span>
            <span className="block text-xs text-slate-400 mt-0.5">{t.tagline}</span>
            <span className="block text-xs text-slate-500 mt-1">From ${t.pricing[0]?.monthly}/mo</span>
          </a>
        ))}
      </div>
    </section>
  );
}
