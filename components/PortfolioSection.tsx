import React, { useState, useMemo } from 'react';
import {
  Globe,
  Smartphone,
  ExternalLink,
  Search,
  Layers,
  CheckCircle2,
  ArrowRight,
  FileText,
  Mail,
  Briefcase,
  Sparkles,
  Code2,
  X
} from 'lucide-react';
import {
  PORTFOLIO_STATS,
  STUDIO_LEAD_NOTE,
  STUDIO_CAPABILITIES,
  FEATURED_PORTFOLIO_WORK,
  ANDROID_APP_CATEGORIES,
  ANDROID_FLUTTER_EXPERTISE,
  WEBSITE_PORTFOLIO_CATEGORIES,
  PORTFOLIO_DISCLAIMER,
  PORTFOLIO_PDF_PATH
} from '../data/portfolioData';
import { SITE_INFO } from '../data/siteData';

const PortfolioSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    return WEBSITE_PORTFOLIO_CATEGORIES.filter((cat) => {
      if (selectedCategory !== 'all' && cat.id !== selectedCategory) {
        return false;
      }
      return true;
    })
      .map((cat) => {
        if (!normalizedQuery) {
          return cat;
        }
        const catMatches = cat.title.toLowerCase().includes(normalizedQuery);
        const matchingWebsites = catMatches
          ? cat.websites
          : cat.websites.filter(
              (site) =>
                site.name.toLowerCase().includes(normalizedQuery) ||
                site.domain.toLowerCase().includes(normalizedQuery) ||
                String(site.number) === normalizedQuery.replace(/^#/, '')
            );
        return {
          ...cat,
          websites: matchingWebsites
        };
      })
      .filter((cat) => cat.websites.length > 0);
  }, [selectedCategory, normalizedQuery]);

  const totalMatchedWebsites = useMemo(
    () => filteredCategories.reduce((acc, cat) => acc + cat.websites.length, 0),
    [filteredCategories]
  );

  return (
    <div className="space-y-20 pb-20">
      {/* KPI Metrics & Studio Overview */}
      <section
        aria-label="Portfolio Summary Metrics"
        className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {PORTFOLIO_STATS.map((stat, idx) => (
            <div
              key={idx}
              className="p-7 rounded-2xl bg-[#F5FAFF]/80 border border-sky-100 shadow-2xs flex flex-col justify-between text-left"
            >
              <div className="text-4xl sm:text-5xl font-black text-blue-600 font-display tracking-tight">
                {stat.value}
              </div>
              <div className="mt-3">
                <div className="text-base font-bold text-slate-900 font-display">
                  {stat.label}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  {stat.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Studio Lead & Capabilities */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-2xs">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-slate-100">
            <div className="max-w-2xl text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2">
                About Our Delivery Studio
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-display">
                One studio for your website and your app
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                {STUDIO_LEAD_NOTE}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={PORTFOLIO_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-50 hover:bg-sky-100 text-blue-700 border border-sky-200 text-xs font-bold uppercase tracking-wider transition-all"
              >
                <FileText className="w-4 h-4" />
                <span>View PDF Portfolio</span>
              </a>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8 text-left">
            {STUDIO_CAPABILITIES.map((cap, cIdx) => {
              const icons = [Globe, Smartphone, Code2, Briefcase];
              const Icon = icons[cIdx % icons.length];
              return (
                <div key={cap.id} className="space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 text-blue-600 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 font-display">
                    {cap.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Work (4 Flagship Builds) */}
      <section
        id="featured-portfolio-work"
        aria-labelledby="featured-work-heading"
        className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC]/80 border-y border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-100 text-blue-600 text-xs font-bold uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Featured Work</span>
            </span>
            <h2
              id="featured-work-heading"
              className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-display"
            >
              Flagship Web & Mobile Builds
            </h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              Highlighted multi-platform deployments pairing native-grade Android & Flutter applications with high-converting web platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {FEATURED_PORTFOLIO_WORK.map((project) => (
              <article
                key={project.id}
                className="group p-7 sm:p-9 rounded-3xl bg-white border border-slate-200/90 hover:border-blue-400 transition-all duration-300 flex flex-col justify-between text-left hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-1"
              >
                <div>
                  <div
                    className={`h-36 rounded-2xl bg-gradient-to-br ${project.gradient} mb-6 p-6 flex flex-col justify-between border border-white/40 shadow-inner`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-white/95 text-[11px] font-bold text-slate-800 uppercase tracking-wider shadow-xs">
                        {project.category}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-white/95 flex items-center justify-center text-blue-600 shadow-xs">
                        <Layers className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white tracking-tight font-display">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                  {project.links.map((link, lIdx) => (
                    <a
                      key={lIdx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                        lIdx === 0
                          ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                          : 'bg-sky-50 hover:bg-sky-100 text-blue-700 border border-sky-200'
                      }`}
                    >
                      {link.type === 'app' ? (
                        <Smartphone className="w-3.5 h-3.5" />
                      ) : (
                        <Globe className="w-3.5 h-3.5" />
                      )}
                      <span>{link.label}</span>
                      <ExternalLink className="w-3 h-3 opacity-80" />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Android App Portfolio (All 12 Published Apps) */}
      <section
        id="android-apps-portfolio"
        aria-labelledby="android-apps-heading"
        className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 text-left">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-100 text-blue-600 text-xs font-bold uppercase tracking-widest mb-3">
              <Smartphone className="w-3.5 h-3.5" />
              <span>Google Play Store</span>
            </span>
            <h2
              id="android-apps-heading"
              className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-display"
            >
              12 Published Android Applications
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-2xl">
              Production mobile applications engineered with Flutter and Android across marketplaces, dining, on-demand home services, offline POS, and AI-assisted messaging.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 5 App Categories Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {ANDROID_APP_CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-2xs text-left flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-100">
                    <h3 className="text-base font-bold text-slate-900 font-display">
                      {category.title}
                    </h3>
                    <span className="text-xs font-bold text-blue-600 tabular-nums shrink-0">
                      {category.count} {category.count === 1 ? 'App' : 'Apps'}
                    </span>
                  </div>

                  <ul className="space-y-3">
                    {category.apps.map((app) => (
                      <li key={app.id}>
                        <a
                          href={app.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-start justify-between gap-3 p-3 rounded-xl bg-[#F8FAFC] hover:bg-sky-50 border border-slate-100 hover:border-sky-200 transition-all"
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span className="w-6 h-6 rounded-lg bg-white border border-slate-200 text-blue-600 flex items-center justify-center shrink-0 text-[11px] font-bold mt-0.5">
                              {app.id}
                            </span>
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-slate-900 group-hover:text-blue-700 transition-colors leading-snug">
                                {app.name}
                              </div>
                              <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                                Google Play Store
                              </div>
                            </div>
                          </div>
                          <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 shrink-0 mt-1 transition-colors" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Android & Flutter Expertise Sidebar */}
          <aside className="lg:col-span-4 p-7 rounded-2xl bg-[#F5FAFF] border border-sky-200/80 text-left space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2">
                Mobile Engineering Stack
              </span>
              <h3 className="text-xl font-black text-slate-900 font-display">
                Android & Flutter Expertise
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Every mobile product is built for smooth daily performance, clean UI responsiveness, and reliable backend sync.
              </p>
            </div>

            <ul className="space-y-3">
              {ANDROID_FLUTTER_EXPERTISE.map((point, pIdx) => (
                <li key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span className="leading-snug">{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-sky-200/70">
              <a
                href="/contact?service=Mobile%20App%20Development"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
              >
                <span>Discuss a Mobile App</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Website Portfolio Directory (All 100 Websites across 16 Categories) */}
      <section
        id="website-portfolio-directory"
        aria-labelledby="websites-directory-heading"
        className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC]/60 border-y border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 text-left">
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-100 text-blue-600 text-xs font-bold uppercase tracking-widest mb-3">
                <Globe className="w-3.5 h-3.5" />
                <span>Complete Web Directory</span>
              </span>
              <h2
                id="websites-directory-heading"
                className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-display"
              >
                100 Delivered Websites Across 16 Industries
              </h2>
              <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-2xl">
                Browse the complete archive of 100 client websites. Filter by industry sector or search by brand name, domain, or project number.
              </p>
            </div>

            {/* Search Input */}
            <div className="w-full lg:w-80 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 100 websites or domains..."
                aria-label="Search delivered websites"
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all shadow-2xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* 16 Industry Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter websites by category"
            className="flex flex-wrap gap-2 pb-8 mb-8 border-b border-slate-200/80"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all border ${
                selectedCategory === 'all'
                  ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-blue-600'
              }`}
            >
              All Categories (100)
            </button>
            {WEBSITE_PORTFOLIO_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all border ${
                    active
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-blue-600'
                  }`}
                >
                  {cat.title.replace('E-commerce Websites: ', '')} ({cat.count})
                </button>
              );
            })}
          </div>

          {/* Results Summary */}
          <div className="mb-6 flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>
              Showing <strong className="text-slate-900">{totalMatchedWebsites}</strong>{' '}
              {totalMatchedWebsites === 1 ? 'website' : 'websites'} across{' '}
              <strong className="text-slate-900">{filteredCategories.length}</strong>{' '}
              {filteredCategories.length === 1 ? 'category' : 'categories'}
            </span>
            {(selectedCategory !== 'all' || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="text-blue-600 hover:text-blue-700 font-bold"
              >
                Reset Filters
              </button>
            )}
          </div>

          {/* Categorized Website Cards */}
          {filteredCategories.length > 0 ? (
            <div className="space-y-10">
              {filteredCategories.map((category) => (
                <div
                  key={category.id}
                  className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-2xs text-left"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-100">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-display">
                      {category.title}
                    </h3>
                    <span className="text-xs font-bold text-blue-600 bg-sky-50 border border-sky-100 px-3 py-1 rounded-lg tabular-nums">
                      {category.websites.length}{' '}
                      {category.websites.length === 1 ? 'Website' : 'Websites'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
                    {category.websites.map((site) => (
                      <a
                        key={`${category.id}-${site.number}`}
                        href={site.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#F8FAFC]/80 hover:bg-sky-50/90 border border-slate-200/70 hover:border-blue-300 transition-all"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="text-[11px] font-mono font-bold text-slate-400 group-hover:text-blue-600 tabular-nums shrink-0 w-7">
                            #{String(site.number).padStart(2, '0')}
                          </span>
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-slate-900 group-hover:text-blue-700 truncate transition-colors">
                              {site.name}
                            </div>
                            <div className="text-xs text-slate-500 truncate">
                              {site.domain}
                            </div>
                          </div>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 shrink-0 transition-colors" />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
              <p className="text-slate-700 font-semibold text-base mb-2">
                No websites match "{searchQuery}"
              </p>
              <p className="text-slate-500 text-sm mb-5">
                Try another keyword or clear the active category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider transition-all"
              >
                Show All 100 Websites
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Partnership / White-Label CTA + Disclaimer */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-sky-50/90 via-white to-blue-50/90 border border-sky-200 flex flex-col lg:flex-row items-center justify-between gap-8 text-left shadow-sm">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block">
              Agency & Direct Engagements
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-display">
              Direct projects, or white-label under your brand
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Need a reliable web or mobile engineering partner for an upcoming launch, store migration, Flutter build, or white-label agency overflow? Reach out with your brief.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0">
            <a
              href="/contact"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm flex items-center justify-center gap-2"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4 text-blue-600" />
              <span>{SITE_INFO.email}</span>
            </a>
          </div>
        </div>

        {/* Exact PDF Disclaimer */}
        <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200/80 text-left">
          <p className="text-xs text-slate-500 leading-relaxed">
            {PORTFOLIO_DISCLAIMER}
          </p>
        </div>
      </section>
    </div>
  );
};

export default PortfolioSection;
