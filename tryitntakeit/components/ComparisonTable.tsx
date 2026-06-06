interface ComparisonItem { feature: string; expensive: string; alternative: string }

export default function ComparisonTable({ items, title }: { items: ComparisonItem[]; title?: string }) {
  return (
    <div className="my-10 overflow-hidden rounded-xl border border-slate-200">
      {title && (
        <div className="border-b border-slate-200 bg-gradient-to-r from-blue-50 to-white px-5 py-4">
          <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="bg-slate-50">
              <th className="px-5 py-3.5 font-semibold text-slate-700">Feature</th>
              <th className="px-5 py-3.5 font-semibold text-blue-700">Expensive Tool</th>
              <th className="px-5 py-3.5 font-semibold text-emerald-700">Alternative</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr key={i} className={`${i % 2 === 0 ? "bg-white" : "bg-slate-50/50"}`}>
                <td className="px-5 py-3.5 font-medium text-slate-700">{item.feature}</td>
                <td className="px-5 py-3.5 text-blue-700">{item.expensive}</td>
                <td className="px-5 py-3.5 text-emerald-700">{item.alternative}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
