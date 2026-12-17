import React, { useState, useMemo } from 'react';
import {
  Globe,
  Smartphone,
  ExternalLink,
  Search,
  ArrowRight,
  Mail,
  X
} from 'lucide-react';
import {
  PORTFOLIO_STATS,
  DELIVERED_CLIENT_APPS,
  WEBSITE_CATEGORY_GROUPS,
  MARKET_REFERENCE_CATEGORIES,
  MARKET_REFERENCE_APPS
} from '../data/portfolioData';
import { SITE_INFO } from '../data/siteData';

const PortfolioSection: React.FC = () => {
  const [selectedRefCategory, setSelectedRefCategory] = useState<string>('All');
  const [refSearchQuery, setRefSearchQuery] = useState<string>('');

  const normalizedRefQuery = refSearchQuery.trim().toLowerCase();

  const filteredReferenceApps = useMemo(() => {
    return MARKET_REFERENCE_APPS.filter((app) => {
      if (selectedRefCategory !== 'All' && app.category !== selectedRefCategory) {
        return false;
      }
      if (!normalizedRefQuery) {
        return true;
      }
      return (
        app.name.toLowerCase().includes(normalizedRefQuery) ||
        app.category.toLowerCase().includes(normalizedRefQuery) ||
        app.downloads.toLowerCase().includes(normalizedRefQuery)
      );
    });
  }, [selectedRefCategory, normalizedRefQuery]);

  const refCategoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const app of MARKET_REFERENCE_APPS) {
      counts[app.category] = (counts[app.category] || 0) + 1;
    }
    return counts;
  }, []);

  return (
    <div id="our-projects-section" className="space-y-20 pb-20">
      {/* Stats Row (90+ Android Apps Published · 110+ Websites Delivered · 6+ Years Experience) */}
      <section
        aria-label="Portfolio Summary Statistics"
        className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PORTFOLIO_STATS.map((stat, idx) => (
            <div
              key={idx}
              className="p-7 rounded-2xl bg-[#F5FAFF] border border-sky-200/80 shadow-2xs text-left transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="text-4xl sm:text-5xl font-black text-blue-600 font-display tracking-tight tabular-nums">
                <strong>{stat.value}</strong>
              </div>
              <div className="mt-2 text-base font-bold text-slate-900 font-display">
                <strong>{stat.label}</strong>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs sm:text-sm font-bold text-slate-600">
          <strong className="text-slate-900">90+ Android Apps Published</strong>
          <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
          <strong className="text-slate-900">110+ Websites Delivered</strong>
          <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
          <strong className="text-slate-900">6+ Years Experience</strong>
        </p>
      </section>

      {/* SECTION A: Delivered Client Apps (12 featured) */}
      <section
        id="delivered-client-apps"
        aria-labelledby="delivered-apps-heading"
        className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC]/80 border-y border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-10 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2">
              Delivered Client Work · Flutter &amp; Android
            </span>
            <h2
              id="delivered-apps-heading"
              className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-display"
            >
              <strong>Android Apps — 90+ Published on Google Play Store</strong>
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              Featured apps below; <strong className="text-slate-900">90+ Android apps published</strong> in total. Cross-platform mobile applications engineered with <strong className="text-slate-900">Flutter for Android &amp; iOS</strong> from one codebase.
            </p>
          </div>

          {/* 12 App Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DELIVERED_CLIENT_APPS.map((app) => (
              <article
                key={app.id}
                className="group p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-400 shadow-2xs hover:shadow-lg hover:shadow-blue-500/5 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between text-left"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      {app.category}
                    </span>
                    <Smartphone className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0 transition-colors" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 font-display leading-snug mb-5">
                    {app.name}
                  </h3>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <a
                    href={app.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-2xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  >
                    <span>View on Google Play</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Section A Ownership Disclaimer (Exact Wording with Bold Key Phrases) */}
          <div className="mt-10 p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 text-left">
            <h3 className="text-sm font-bold text-slate-900 mb-2">
              <strong>Ownership Disclaimer</strong>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              These projects were <strong className="text-slate-800">built and delivered for clients during my freelancing work</strong>. The applications listed above are publicly available Google Play Store projects. <strong className="text-slate-800">App ownership, branding, contents, trademarks, and intellectual property remain with their respective owners/clients.</strong> I <strong className="text-slate-800">claim no ownership over them</strong>; they are shared here only as examples of my design and development experience.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION B: Websites Delivered (110+) */}
      <section
        id="websites-delivered-directory"
        aria-labelledby="websites-delivered-heading"
        className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <div className="max-w-3xl mb-10 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2">
            Web Engineering Archive
          </span>
          <h2
            id="websites-delivered-heading"
            className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-display"
          >
            <strong>Websites Delivered — 110+ Projects</strong>
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Custom websites and e-commerce platforms delivered across diverse industries.
          </p>
        </div>

        {/* Two-column layout on desktop, single column on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WEBSITE_CATEGORY_GROUPS.map((group) => (
            <div
              key={group.id}
              className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/90 shadow-2xs text-left"
            >
              <div className="flex items-center justify-between gap-3 pb-3.5 mb-4 border-b border-slate-100">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 font-display">
                  <strong>{group.title}</strong>
                </h3>
                <span className="text-xs font-semibold text-slate-500 tabular-nums shrink-0">
                  {group.projects.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.projects.map((project) =>
                  project.url ? (
                    <a
                      key={project.name}
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                      <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{project.name}</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      key={project.name}
                      className="inline-block px-3 py-1.5 rounded-lg bg-[#F5FAFF] border border-sky-100 text-slate-800 text-xs sm:text-sm font-medium"
                    >
                      {project.name}
                    </span>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION C: Market Reference Apps (47) — CLEARLY SEPARATE & NOT OUR WORK */}
      <section
        id="market-reference-apps"
        aria-labelledby="market-reference-heading"
        className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-100/80 border-y-2 border-slate-300"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 text-left space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-block px-3 py-1 rounded-md bg-amber-100 border border-amber-300 text-amber-900 text-xs font-extrabold uppercase tracking-wider">
                Market Reference — Not Our Work
              </span>
              <span className="text-xs font-semibold text-slate-600">
                47 Public Play Store Examples
              </span>
            </div>

            <h2
              id="market-reference-heading"
              className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-display"
            >
              <strong>Pakistani App Market Reference — Apps Like These, We Can Build for You</strong>
            </h2>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl">
              Notable Pakistani Play Store apps by category, shared as market examples of app types we design and develop.{' '}
              <strong className="text-slate-900">
                These apps were published by their own brand/product companies and are NOT Novexa Solutions&apos; work.
              </strong>
            </p>
          </div>

          {/* Search & Category Filter Bar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 mb-8 space-y-5 shadow-2xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="w-full md:w-96 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                <input
                  type="text"
                  value={refSearchQuery}
                  onChange={(e) => setRefSearchQuery(e.target.value)}
                  placeholder="Search 47 market reference apps..."
                  aria-label="Search market reference apps"
                  className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-300 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 text-sm text-slate-900 placeholder:text-slate-500 outline-none transition-all"
                />
                {refSearchQuery && (
                  <button
                    type="button"
                    onClick={() => setRefSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="text-xs font-semibold text-slate-600 tabular-nums">
                Showing <strong className="text-slate-900">{filteredReferenceApps.length}</strong> of{' '}
                <strong className="text-slate-900">{MARKET_REFERENCE_APPS.length}</strong> market reference apps
              </div>
            </div>

            {/* Category Filter Buttons */}
            <div
              role="group"
              aria-label="Filter market reference apps by category"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                onClick={() => setSelectedRefCategory('All')}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  selectedRefCategory === 'All'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:border-slate-500'
                }`}
              >
                All Categories ({MARKET_REFERENCE_APPS.length})
              </button>
              {MARKET_REFERENCE_CATEGORIES.map((category) => {
                const isSelected = selectedRefCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedRefCategory(category)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      isSelected
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-slate-500'
                    }`}
                  >
                    {category} ({refCategoryCounts[category] || 0})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Text-Only Market Reference Cards (NO app logos, icons, or screenshots) */}
          {filteredReferenceApps.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredReferenceApps.map((app) => (
                <article
                  key={`${app.category}-${app.name}`}
                  className="p-5 rounded-xl bg-white border border-slate-200 hover:border-slate-400 transition-colors flex flex-col justify-between text-left"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                      <span className="text-amber-900 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
                        Market Reference — Not Our Work
                      </span>
                      <span className="text-slate-600 tabular-nums shrink-0">
                        {app.downloads}
                      </span>
                    </div>

                    <div className="text-xs font-bold text-slate-500 pt-1">
                      <strong>{app.category}</strong>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 font-display leading-snug">
                      {app.name}
                    </h3>

                    <p className="text-[11px] text-slate-500 tabular-nums">
                      {app.downloads} · Downloads as checked Oct 2026
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100">
                    <a
                      href={app.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                    >
                      <span>View on Google Play</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
              <p className="text-slate-800 font-bold text-sm mb-2">
                No market reference apps match &ldquo;{refSearchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedRefCategory('All');
                  setRefSearchQuery('');
                }}
                className="mt-2 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
              >
                Reset Filter &amp; Show All 47
              </button>
            </div>
          )}

          {/* Section C Ownership Disclaimer (Exact Wording with Bold Key Phrases) */}
          <div className="mt-10 p-5 sm:p-6 rounded-2xl bg-white border border-slate-300 text-left">
            <h3 className="text-sm font-bold text-slate-900 mb-2">
              <strong>Ownership Disclaimer</strong>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              The applications listed in this market reference section are publicly available Google Play Store projects published by their own brand/product companies. They are{' '}
              <strong className="text-slate-900">NOT Novexa Solutions&apos; work</strong>, and we{' '}
              <strong className="text-slate-900">did not build or deliver them</strong>.{' '}
              <strong className="text-slate-900">
                App ownership, branding, contents, trademarks, and intellectual property remain with their respective owners/clients.
              </strong>{' '}
              We <strong className="text-slate-900">claim no ownership over them</strong>; they are shared here{' '}
              <strong className="text-slate-900">only as market examples</strong> of the kinds of apps we can design and develop for clients. Download figures are Play Store buckets as checked in October 2026 and may have changed.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-sky-50/90 via-white to-blue-50/90 border border-sky-200 flex flex-col lg:flex-row items-center justify-between gap-8 text-left shadow-sm">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-display">
              <strong>Have a project in mind? Let&apos;s build it.</strong>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Discuss your web platform or Flutter mobile application (Android &amp; iOS from one codebase) with our team.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0">
            <a
              href="/contact"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold tracking-wider transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <Mail className="w-4 h-4 text-blue-600" aria-hidden="true" />
              <span>{SITE_INFO.email}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PortfolioSection;
