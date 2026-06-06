export default function TrustBar() {
  return (
    <div className="my-10 rounded-xl border border-slate-200 bg-white/60 p-6">
      <div className="grid gap-6 text-center sm:grid-cols-3">
        <div>
          <div className="stat-number gradient-text-blue">15+</div>
          <p className="mt-1 text-xs text-slate-500">In-depth tool comparisons</p>
        </div>
        <div>
          <div className="stat-number gradient-text-blue">30+</div>
          <p className="mt-1 text-xs text-slate-500">Tools analyzed and reviewed</p>
        </div>
        <div>
          <div className="stat-number gradient-text-blue">6</div>
          <p className="mt-1 text-xs text-slate-500">Software categories covered</p>
        </div>
      </div>
    </div>
  );
}
