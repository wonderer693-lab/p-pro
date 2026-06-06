interface PricingPlan { name: string; monthly: number; annual: number; note?: string }

export default function PricingCard({
  name,
  tagline,
  pricing,
  website,
  affiliateLink,
  isAlternative,
}: {
  name: string
  tagline: string
  pricing: PricingPlan[]
  website: string
  affiliateLink: string
  isAlternative?: boolean
}) {
  return (
    <div className={`rounded-xl border-2 p-6 ${isAlternative ? "border-emerald-200 bg-gradient-to-br from-emerald-50 to-white" : "border-blue-200 bg-gradient-to-br from-blue-50 to-white"}`}>
      <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">{isAlternative ? "Alternative" : "Expensive"}</div>
      <h2 className="text-xl font-bold text-slate-900">{name}</h2>
      <p className="mt-1 text-sm text-slate-500">{tagline}</p>
      <div className="mt-4 space-y-2">
        {pricing.slice(0, 3).map((plan, i) => (
          <div key={i} className="flex items-center justify-between rounded-lg border border-slate-100 bg-white/80 px-3 py-2 text-sm">
            <span className="font-medium text-slate-700">{plan.name}</span>
            <span>
              <span className="font-semibold text-slate-900">${plan.monthly}</span>
              <span className="text-slate-400">/mo</span>
              {plan.annual > 0 && (
                <span className="ml-1.5 text-xs text-slate-400">(${plan.annual}/mo yr)</span>
              )}
            </span>
          </div>
        ))}
      </div>
      <a
        href={affiliateLink || website}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className={`mt-4 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all ${isAlternative ? "bg-emerald-600 text-white hover:bg-emerald-700" : "bg-blue-600 text-white hover:bg-blue-700"}`}
      >
        {isAlternative ? "Try Alternative →" : "Visit Website →"}
      </a>
    </div>
  );
}
