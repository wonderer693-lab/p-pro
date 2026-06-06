import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { getSite, getCategories } from "@/lib/data";
import "./globals.css";

const site = getSite();
const categories = getCategories();

export const metadata: Metadata = {
  title: { default: site.name, template: `%s - ${site.name}` },
  description: site.tagline,
  metadataBase: new URL(site.url),
  openGraph: {
    title: site.name,
    description: site.tagline,
    siteName: site.name,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="sticky-nav">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
            <a href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight gradient-text-blue">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="shrink-0">
                <rect x="2" y="2" width="24" height="24" rx="6" fill="#3B82F6" />
                <path d="M8 14L12 18L20 10" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {site.name}
            </a>
            <nav className="hidden items-center gap-1 sm:flex">
              <div className="group relative">
                <button className="nav-link flex items-center gap-1 px-3 py-2 text-sm">
                  Categories
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </button>
                <div className="invisible absolute right-0 top-full z-50 w-56 rounded-xl border border-blue-100 bg-white/95 p-2 opacity-0 shadow-lg backdrop-blur-xl transition-all group-hover:visible group-hover:opacity-100">
                  {categories.map((cat) => (
                    <a key={cat.slug} href={`/category/${cat.slug}`} className="block rounded-lg px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-700">{cat.name}</a>
                  ))}
                </div>
              </div>
              <a href="/compare/semrush-vs-se-ranking" className="nav-link px-3 py-2 text-sm">Compare</a>
              <a href="/tool/se-ranking" className="nav-link px-3 py-2 text-sm">Tools</a>
              <a href={`/best/${categories[0]?.slug}`} className="nav-link px-3 py-2 text-sm">Best Picks</a>
            </nav>
            <details className="sm:hidden">
              <summary className="flex cursor-pointer items-center gap-2 rounded-lg p-2 text-slate-600">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              </summary>
              <div className="absolute left-0 right-0 top-full z-50 border-b border-blue-100 bg-white/95 p-4 shadow-lg backdrop-blur-xl">
                <div className="space-y-1">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Categories</p>
                  {categories.map((cat) => (
                    <a key={cat.slug} href={`/category/${cat.slug}`} className="block rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-blue-50">{cat.name}</a>
                  ))}
                  <hr className="my-2 border-blue-100" />
                  <a href="/compare/semrush-vs-se-ranking" className="block rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-blue-50">Compare Tools</a>
                  <a href="/tool/se-ranking" className="block rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-blue-50">Tool Profiles</a>
                  <a href={`/best/${categories[0]?.slug}`} className="block rounded-lg px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50">Best Picks</a>
                </div>
              </div>
            </details>
          </div>
        </div>

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <main className="py-8 sm:py-12">{children}</main>
        </div>

        <footer className="border-t border-blue-100 bg-white/50">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid gap-8 sm:grid-cols-3">
              <div>
                <div className="mb-2 flex items-center gap-2 text-lg font-bold gradient-text-blue">
                  <svg width="24" height="24" viewBox="0 0 28 28" fill="none" className="shrink-0">
                    <rect x="2" y="2" width="24" height="24" rx="6" fill="#3B82F6" />
                    <path d="M8 14L12 18L20 10" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {site.name}
                </div>
                <p className="text-sm leading-relaxed text-slate-500">{site.tagline}</p>
              </div>
              <div>
                <h3 className="mb-3 text-sm font-semibold text-slate-800">Categories</h3>
                <div className="space-y-2 text-sm text-slate-500">
                  {categories.map((cat) => (
                    <a key={cat.slug} href={`/category/${cat.slug}`} className="block transition-colors hover:text-blue-600">{cat.name}</a>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-3 text-sm font-semibold text-slate-800">Quick Links</h3>
                <div className="space-y-2 text-sm text-slate-500">
                  <a href="/" className="block transition-colors hover:text-blue-600">Home</a>
                  {categories.map((cat) => (
                    <a key={cat.slug} href={`/best/${cat.slug}`} className="block transition-colors hover:text-blue-600">Best {cat.name} Tools</a>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-10 border-t border-blue-100 pt-6 text-center text-sm text-slate-400">
              <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
              <p className="mt-1">This site contains affiliate links. We may earn a commission if you purchase through these links.</p>
            </div>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
