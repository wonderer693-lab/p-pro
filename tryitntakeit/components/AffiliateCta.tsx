export default function AffiliateCta({ text, link, className }: { text?: string; link?: string; className?: string }) {
  return (
    <div className={`my-10 overflow-hidden rounded-xl border border-blue-200/50 bg-gradient-to-r from-blue-50 via-white to-blue-50 p-6 text-center sm:p-8 ${className || ""}`}>
      <div className="mx-auto max-w-lg">
        <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
          Affiliate Disclosure
        </div>
        <p className="mb-1 text-xs text-slate-400">
          I may earn a commission if you purchase through links on this page.
        </p>
        <p className="mb-2 text-lg font-semibold text-slate-800">Save money without sacrificing features</p>
        <p className="mb-5 text-sm text-slate-500">Compare pricing, features, and reviews. Make an informed decision that fits your budget.</p>
        <a
          href={link || "#"}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="btn-primary"
        >
          {text || "Check Pricing →"}
        </a>
      </div>
    </div>
  );
}
