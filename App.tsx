import React, { Component, useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import WhyChooseUs from './components/WhyChooseUs';
import ProcessSection from './components/ProcessSection';
import ProjectShowcaseSection from './components/ProjectShowcaseSection';
import TechCapabilitiesSection from './components/TechCapabilitiesSection';
import CTASection from './components/CTASection';
import ClientTrustSection from './components/ClientTrustSection';
import PricingSection from './components/PricingSection';
import PortfolioSection from './components/PortfolioSection';
import ContactForm from './components/ContactForm';
import { SITE_INFO } from './data/siteData';
import { PageType } from './types';
import { getPageFromPath, navigate } from './utils/navigation';
import { updatePageSEO } from './utils/seo';
import { trackMetaPageView, trackMetaContact } from './utils/metaPixel';
import { Shield, Sparkles, Code2, Globe, Cpu } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public override state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  public override componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('[Novexa Solutions] React render error:', error, errorInfo);
  }

  public override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[50vh] flex items-center justify-center p-6 text-center">
          <div className="max-w-md p-8 bg-white border border-slate-200 rounded-2xl shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-2">Something went wrong</h2>
            <p className="text-slate-600 text-sm mb-6">
              We encountered an issue rendering this section. Please click below to return to the home page.
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false });
                window.location.href = '/';
              }}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all shadow-sm"
            >
              Return to Home
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash || '';
      if (hash.startsWith('#/')) {
        return getPageFromPath(hash.replace(/^#/, ''));
      }
      return getPageFromPath(window.location.pathname);
    }
    return 'HOME';
  });

  const lastTrackedUrlRef = useRef<string | null>(null);

  useEffect(() => {
    const handleRoute = () => {
      const hash = window.location.hash || '';
      // Backward compatibility: upgrade legacy hash bookmarks to clean paths
      if (hash.startsWith('#/')) {
        const cleanPath = hash.replace(/^#/, '');
        window.history.replaceState({}, '', cleanPath);
      }

      const pathname = window.location.pathname || '/';
      const currentUrl = `${pathname}${window.location.search}${window.location.hash}`;

      if (lastTrackedUrlRef.current === null) {
        // Initial PageView is already fired by the Meta Pixel base code in index.html
        lastTrackedUrlRef.current = currentUrl;
      } else if (lastTrackedUrlRef.current !== currentUrl) {
        lastTrackedUrlRef.current = currentUrl;
        trackMetaPageView();
      }

      setCurrentPage(getPageFromPath(pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    handleRoute();
    window.addEventListener('popstate', handleRoute);
    window.addEventListener('hashchange', handleRoute);

    // Global click interceptor for clean internal links and Meta Contact click tracking
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;
      const href = target.getAttribute('href');
      if (!href) return;

      const lowerHref = href.toLowerCase();
      if (
        lowerHref.startsWith('mailto:') ||
        lowerHref.includes('wa.me/') ||
        lowerHref.includes('whatsapp.com')
      ) {
        trackMetaContact();
      }

      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) {
        return;
      }

      // Ignore external links, mailto, tel, javascript, API routes, or protocol-relative links
      if (
        href.startsWith('http://') ||
        href.startsWith('https://') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('javascript:') ||
        href.startsWith('/api/') ||
        href.startsWith('//')
      ) {
        return;
      }

      // Handle clean internal paths starting with /
      if (href.startsWith('/')) {
        e.preventDefault();
        navigate(href);
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      window.removeEventListener('popstate', handleRoute);
      window.removeEventListener('hashchange', handleRoute);
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  // Synchronize document title, meta descriptions, canonicals, and structured data with current route
  useEffect(() => {
    updatePageSEO(currentPage);
  }, [currentPage]);

  return (
    <div className="min-h-screen bg-white text-slate-700 flex flex-col font-sans selection:bg-[#BFDBFE] selection:text-[#0F172A]">
      <Navbar />

      <ErrorBoundary>
        <main className="flex-grow pt-16">
        {currentPage === 'HOME' && (
          <div className="animate-fade-in">
            <Hero />
            <ServicesSection />
            <WhyChooseUs />
            <ProcessSection />
            <PricingSection />
            <ProjectShowcaseSection />
            <ClientTrustSection />
            <TechCapabilitiesSection />
            <CTASection />
          </div>
        )}

        {currentPage === 'SERVICES' && (
          <div className="animate-fade-in pt-8">
            <header className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center py-12 md:py-16">
              {/* Semantic Breadcrumb Navigation */}
              <nav aria-label="Breadcrumb" className="mb-5 flex items-center justify-center gap-2 text-xs font-medium text-slate-500">
                <a href="/" className="hover:text-blue-600 transition-colors">Home</a>
                <span className="text-slate-300" aria-hidden="true">/</span>
                <span className="text-slate-900 font-semibold" aria-current="page">Services</span>
              </nav>

              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-100 text-blue-600 text-xs font-bold uppercase tracking-widest mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Novexa Solutions Capabilities</span>
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight font-display">
                Specialized Digital Services Engineered for Impact
              </h1>
              <p className="mt-5 text-slate-600 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto font-normal">
                Explore our six core disciplines. From high-fidelity UI/UX design and scalable web development to native mobile apps, brand identities, technical SEO marketing, and custom AI solutions.
              </p>
            </header>

            <ServicesSection isFullPage={true} />
            <ProcessSection />
            <PricingSection />
            <ClientTrustSection />
            <TechCapabilitiesSection />
            <CTASection />
          </div>
        )}

        {currentPage === 'PORTFOLIO' && (
          <div className="animate-fade-in pt-8">
            <header className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center py-12 md:py-16">
              {/* Semantic Breadcrumb Navigation */}
              <nav aria-label="Breadcrumb" className="mb-5 flex items-center justify-center gap-2 text-xs font-medium text-slate-500">
                <a href="/" className="hover:text-blue-600 transition-colors">Home</a>
                <span className="text-slate-300" aria-hidden="true">/</span>
                <span className="text-slate-900 font-semibold" aria-current="page">Portfolio</span>
              </nav>

              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-100 text-blue-600 text-xs font-bold uppercase tracking-widest mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Verified Track Record</span>
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight font-display">
                Websites & Mobile Apps Portfolio
              </h1>
              <p className="mt-5 text-slate-600 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto font-normal">
                Explore 100 delivered websites across 16 industries and 12 published Android applications live on Google Play — engineered for performance, scalability, and commercial results.
              </p>
            </header>

            <PortfolioSection />
          </div>
        )}

        {currentPage === 'PRICING' && (
          <div className="animate-fade-in pt-8">
            <header className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center py-12 md:py-16">
              {/* Semantic Breadcrumb Navigation */}
              <nav aria-label="Breadcrumb" className="mb-5 flex items-center justify-center gap-2 text-xs font-medium text-slate-500">
                <a href="/" className="hover:text-blue-600 transition-colors">Home</a>
                <span className="text-slate-300" aria-hidden="true">/</span>
                <span className="text-slate-900 font-semibold" aria-current="page">Pricing</span>
              </nav>

              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-100 text-blue-600 text-xs font-bold uppercase tracking-widest mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Transparent Packages & Investment</span>
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight font-display">
                Simple Packages. Powerful Digital Solutions.
              </h1>
              <p className="mt-5 text-slate-600 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto font-normal">
                Choose the package that fits your current goals, or let us create a custom solution around your requirements. Transparent deliverables, fixed milestone scopes, and scalable technology.
              </p>
            </header>

            <PricingSection isFullPage={true} />
            <ClientTrustSection />
            <ProcessSection />
            <WhyChooseUs />
            <CTASection />
          </div>
        )}

        {currentPage === 'ABOUT' && (
          <div className="animate-fade-in pt-8">
            <header className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center py-12 md:py-16">
              {/* Semantic Breadcrumb Navigation */}
              <nav aria-label="Breadcrumb" className="mb-5 flex items-center justify-center gap-2 text-xs font-medium text-slate-500">
                <a href="/" className="hover:text-blue-600 transition-colors">Home</a>
                <span className="text-slate-300" aria-hidden="true">/</span>
                <span className="text-slate-900 font-semibold" aria-current="page">About Us</span>
              </nav>

              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-100 text-blue-600 text-xs font-bold uppercase tracking-widest mb-4">
                <Shield className="w-3.5 h-3.5" />
                <span>About Novexa Solutions</span>
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight font-display">
                Architecting Modern Technology Without Compromise
              </h1>
              <p className="mt-5 text-slate-600 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto font-normal">
                Novexa Solutions is an independent digital technology agency based in the United Kingdom. We partner with ambitious enterprises and emerging ventures to engineer resilient software, elevate brand perception, and deploy purposeful artificial intelligence across our <a href="/services" className="text-blue-600 font-semibold hover:underline">six core digital disciplines</a>.
              </p>
            </header>

            {/* Philosophy and Ethos Section with Proper H2 Hierarchy */}
            <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" aria-labelledby="about-values-heading">
              <div className="text-center max-w-3xl mx-auto mb-12">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-100 text-blue-600 text-xs font-bold uppercase tracking-widest mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Foundational Values</span>
                </span>
                <h2 id="about-values-heading" className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
                  Core Engineering Principles
                </h2>
                <p className="mt-4 text-slate-600 text-base leading-relaxed font-normal">
                  Our agency philosophy centers around zero-compromise architectural standards, direct communication, and concrete business ROI.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-8 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 shadow-2xs transition-all">
                  <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-100 text-blue-600 flex items-center justify-center mb-6 shadow-2xs">
                    <Code2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight font-display">
                    Pristine Craftsmanship
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed font-normal">
                    We write software that stands the test of production traffic. Zero technical debt accumulation, strict TypeScript coverage, and modular components designed for multi-year lifespan.
                  </p>
                </div>

                <div className="p-8 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 shadow-2xs transition-all">
                  <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-100 text-sky-600 flex items-center justify-center mb-6 shadow-2xs">
                    <Cpu className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight font-display">
                    Commercial Pragmatism
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed font-normal">
                    Technology succeeds only when it drives measurable enterprise outcomes. Whether optimizing conversion paths, cutting cloud operational costs, or automating workflows, business impact is our compass.
                  </p>
                </div>

                <div className="p-8 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 shadow-2xs transition-all">
                  <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-100 text-indigo-600 flex items-center justify-center mb-6 shadow-2xs">
                    <Globe className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight font-display">
                    Direct Partnership
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed font-normal">
                    Our clients work directly with senior software architects and design leads. We maintain transparent sprint backlogs, staging review links, and clear milestone progress without bureaucratic layers.
                  </p>
                </div>
              </div>
            </section>

            <WhyChooseUs />
            <ProjectShowcaseSection />
            <ClientTrustSection />
            <TechCapabilitiesSection />
            <CTASection />
          </div>
        )}

        {currentPage === 'CONTACT' && (
          <div className="animate-fade-in bg-gradient-to-b from-[#F5FAFF] via-white to-white pt-6 pb-24">
            <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <header className="max-w-4xl mx-auto text-center py-6 md:py-10">
                {/* Semantic Breadcrumb Navigation */}
                <nav aria-label="Breadcrumb" className="mb-4 flex items-center justify-center gap-2 text-xs font-medium text-slate-500">
                  <a href="/" className="hover:text-blue-600 transition-colors">Home</a>
                  <span className="text-slate-300" aria-hidden="true">/</span>
                  <span className="text-slate-900 font-semibold" aria-current="page">Contact</span>
                </nav>

                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-blue-600 text-xs font-bold uppercase tracking-widest mb-3">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Direct Inquiries</span>
                </span>
                <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight font-display">
                  Initiate Your Project Scoping
                </h1>
                <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-normal">
                  Tell us about your digital product requirements using the form below. Submissions are reviewed directly by our leadership team and delivered to <span className="text-blue-600 font-semibold">{SITE_INFO.email}</span>.
                </p>
              </header>

              <ContactForm />

              <div className="mt-16 pt-12 border-t border-slate-200">
                <PricingSection isFullPage={true} />
              </div>
            </div>
          </div>
        )}
        </main>
      </ErrorBoundary>

      <Footer />
    </div>
  );
};

export default App;
