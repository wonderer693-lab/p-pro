import { getRelatedComparisons, getToolsBySlugs } from "@/lib/data";

export default function CategoryComparisons({ currentSlug }: { currentSlug: string }) {
  const comparisons = getRelatedComparisons(currentSlug);
  if (comparisons.length === 0) return null;

  return (
    <section className="mb-10">
      <h2 className="section-title">More Comparisons in This Category</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {comparisons.map((c) => {
          const expensive = getToolsBySlugs(c.expensiveSlugs);
          const alternative = getToolsBySlugs(c.alternativeSlugs);
          return (
            <a key={c.slug} href={`/compare/${c.slug}`} className="card-solid p-4 text-sm">
              <span className="font-medium text-slate-800">
                {expensive.map((t) => t.shortName).join(" & ")} vs {alternative.map((t) => t.shortName).join(" & ")}
              </span>
              <span className="mt-1 block text-xs text-slate-400">View comparison &rarr;</span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
