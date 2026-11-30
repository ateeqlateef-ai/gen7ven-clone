import React, { useState, useEffect } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle, RefreshCw, Clock, Globe, ShieldCheck } from 'lucide-react';
import CustomDropdown from './CustomDropdown';
import { SITE_INFO } from '../data/siteData';
import { ContactFormData } from '../types';
import { trackMetaLead } from '../utils/metaPixel';

const SERVICE_OPTIONS = [
  'UI/UX Design',
  'Web Development',
  'Mobile App Development',
  'Brand Identity',
  'SEO Marketing',
  'AI Solutions',
  'Full-Stack Architecture (Multiple Services)',
  'General Consultation'
];

const BUDGET_OPTIONS = [
  'Less than £5,000',
  '£5,000 – £15,000',
  '£15,000 – £30,000',
  '£30,000+',
  'Flexible / To be discussed'
];

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    company: '',
    service: '',
    budget: '',
    message: ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [selectedPackage, setSelectedPackage] = useState<{
    id: string;
    name: string;
    price: string;
    scope: string;
  } | null>(null);

  const handleSelectPackage = (key: string) => {
    const pKey = key.toLowerCase();
    if (pKey === 'audit' || pKey === 'website-app-audit') {
      setSelectedPackage({
        id: 'audit',
        name: 'Website/App Audit',
        price: '$499',
        scope: 'Performance, SEO & UX Audit'
      });
      setFormData(prev => ({
        ...prev,
        service: prev.service || 'Web Development',
        budget: prev.budget || 'Less than £5,000',
        message: prev.message || 'I am interested in booking a Website/App Audit ($499, Performance, SEO & UX). Fee adjustable against a full project.'
      }));
    } else if (pKey === 'launch') {
      setSelectedPackage({
        id: 'launch',
        name: 'Launch Package',
        price: '$799',
        scope: 'Up to 5 Pages'
      });
      setFormData(prev => ({
        ...prev,
        service: prev.service || 'Web Development',
        budget: prev.budget || 'Less than £5,000',
        message: prev.message || 'I am interested in getting started with the Launch Package ($799, Up to 5 pages).'
      }));
    } else if (pKey === 'business') {
      setSelectedPackage({
        id: 'business',
        name: 'Business Package',
        price: '$1,799 (Most Popular)',
        scope: 'Up to 10 Pages'
      });
      setFormData(prev => ({
        ...prev,
        service: prev.service || 'Web Development',
        budget: prev.budget || 'Less than £5,000',
        message: prev.message || 'I would like to inquire about the Business Package ($1,799, Most Popular, Up to 10 pages).'
      }));
    } else if (pKey === 'professional') {
      setSelectedPackage({
        id: 'professional',
        name: 'Professional Package',
        price: '$3,499',
        scope: 'Up to 15 Pages'
      });
      setFormData(prev => ({
        ...prev,
        service: prev.service || 'Web Development',
        budget: prev.budget || 'Less than £5,000',
        message: prev.message || 'I would like to inquire about the Professional Package ($3,499, Up to 15 pages).'
      }));
    } else if (pKey === 'custom') {
      setSelectedPackage({
        id: 'custom',
        name: 'Custom Package',
        price: 'Custom Quote',
        scope: 'Bespoke & Enterprise Scope'
      });
      setFormData(prev => ({
        ...prev,
        service: prev.service || 'Full-Stack Architecture (Multiple Services)',
        budget: prev.budget || 'Flexible / To be discussed',
        message: prev.message || 'I would like to request a custom quote for our enterprise project requirements.'
      }));
    }
  };

  // Pre-fill service & package from URL parameters (e.g., /contact?package=business) or fallback
  useEffect(() => {
    const parseUrlParams = () => {
      try {
        const hash = window.location.hash || '';
        const search = window.location.search || '';
        let serviceParam: string | null = null;
        let packageParam: string | null = null;

        if (hash.includes('?')) {
          const queryParams = new URLSearchParams(hash.split('?')[1]);
          serviceParam = queryParams.get('service');
          packageParam = queryParams.get('package');
        } else if (search) {
          const queryParams = new URLSearchParams(search);
          serviceParam = queryParams.get('service');
          packageParam = queryParams.get('package');
        }

        if (packageParam) {
          handleSelectPackage(packageParam);
        }

        if (serviceParam) {
          const matched = SERVICE_OPTIONS.find(
            s => s.toLowerCase() === serviceParam!.toLowerCase() || s.toLowerCase().includes(serviceParam!.toLowerCase())
          );
          if (matched) {
            setFormData(prev => ({ ...prev, service: matched }));
          }
        }
      } catch {
        // Ignore URL parsing errors
      }
    };

    parseUrlParams();
    window.addEventListener('popstate', parseUrlParams);
    return () => window.removeEventListener('popstate', parseUrlParams);
  }, []);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ContactFormData, string>> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required.';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter a valid full name.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid business email address.';
    }

    if (!formData.service || formData.service === 'Select an option') {
      newErrors.service = 'Please select a service of interest.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide an outline of your project or requirements.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e?: React.FormEvent | React.MouseEvent) => {
    // Strictly prevent default browser form submission and navigation
    if (e) {
      if (typeof e.preventDefault === 'function') e.preventDefault();
      if (typeof e.stopPropagation === 'function') e.stopPropagation();
    }

    if (isSubmitting) return;

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setStatusMessage('');

    try {
      const apiResponse = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          company: formData.company?.trim() || '',
          service: formData.service.trim(),
          budget: formData.budget?.trim() || '',
          message: formData.message.trim()
        })
      });

      const data = await apiResponse.json().catch(() => null);

      if (apiResponse.ok && data?.success) {
        trackMetaLead({ email: formData.email.trim() });
        setSubmitStatus('success');
        setStatusMessage(
          data.message || "Message sent successfully. We'll get back to you soon."
        );
        setFormData({
          fullName: '',
          email: '',
          company: '',
          service: '',
          budget: '',
          message: ''
        });
        setErrors({});
      } else {
        const errorMsg =
          data?.error ||
          `Unable to transmit your message via SMTP at this moment. Please reach out to us directly at ${SITE_INFO.email}.`;
        setSubmitStatus('error');
        setStatusMessage(errorMsg);
      }
    } catch (error) {
      console.error('[Novexa Contact Form] Submission network error:', error);
      setSubmitStatus('error');
      setStatusMessage(
        `Network error encountered. Your inquiry could not be submitted. Please contact us directly at ${SITE_INFO.email}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      company: '',
      service: '',
      budget: '',
      message: ''
    });
    setErrors({});
    setSubmitStatus('idle');
    setStatusMessage('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start text-left">
      
      {/* Contact Details & Agency Info Card (Appears second on mobile so form is immediately visible) */}
      <div className="lg:col-span-5 order-2 lg:order-1 space-y-6">
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-blue-600 text-xs font-bold uppercase tracking-widest mb-3">
            Direct Technical Scoping
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight font-display">
            Let's Discuss Your Project Goals
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
            Fill in your project requirements in the form. Our technical leads and design directors will review your brief and respond with an actionable timeline and initial scope proposal.
          </p>
        </div>

        {/* Info Cards */}
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-white border border-blue-200/80 hover:border-blue-400 shadow-sm transition-colors flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 text-blue-600 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                Primary Inquiries
              </span>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="text-slate-900 font-bold text-sm hover:text-blue-600 transition-colors break-all"
              >
                {SITE_INFO.email}
              </a>
              <p className="text-slate-500 text-xs mt-0.5">
                Target response: Within 24 business hours
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-blue-200/80 hover:border-blue-400 shadow-sm transition-colors flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center shrink-0">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                Digital Presence & Registered Agency
              </span>
              <p className="text-slate-900 font-bold text-sm">
                {SITE_INFO.domain}
              </p>
              <p className="text-slate-500 text-xs mt-0.5">
                Operating across the United Kingdom and globally
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-blue-200/80 hover:border-blue-400 shadow-sm transition-colors flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 text-indigo-600 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                Consultation Hours
              </span>
              <p className="text-slate-900 font-bold text-sm">
                {SITE_INFO.operatingHours}
              </p>
              <p className="text-slate-500 text-xs mt-0.5">
                {SITE_INFO.status}
              </p>
            </div>
          </div>
        </div>

        {/* Security & Confidentiality Guarantee */}
        <div className="p-4 rounded-xl bg-sky-50/80 border border-sky-200 text-xs text-slate-700 flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0" />
          <span>Non-Disclosure & Confidentiality: All inquiries and architecture briefs are kept strictly confidential under UK standard NDA protocols.</span>
        </div>
      </div>

      {/* Main Form Container (Prominent Colored Border & Immediate Visibility) */}
      <div className="lg:col-span-7 order-1 lg:order-2">
        <div className="rounded-2xl bg-white border-2 border-blue-600 ring-4 ring-blue-100/80 shadow-xl shadow-blue-900/10 overflow-hidden relative">
          
          {/* Distinct Branded Top Accent Bar & Header Strip */}
          <div className="h-1.5 w-full bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600" aria-hidden="true" />

          {submitStatus === 'success' ? (
            <div className="p-6 sm:p-10 py-12 text-center space-y-6 animate-fade-in" id="contact-success-container">
              <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2 max-w-md mx-auto">
                <h3 className="text-2xl font-black text-slate-900 tracking-tight font-display">
                  Message Sent Successfully
                </h3>
                <p className="text-emerald-700 font-semibold text-sm bg-emerald-50 py-2 px-4 rounded-lg border border-emerald-200 inline-block">
                  {statusMessage}
                </p>
                <p className="text-slate-600 text-sm leading-relaxed pt-2">
                  Your inquiry has been dispatched to <span className="text-blue-600 font-semibold">{SITE_INFO.email}</span>. A technology director will review your specifications and reply to you directly.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 max-w-md mx-auto text-left space-y-1">
                <p className="font-bold text-slate-800">Dispatch Details:</p>
                <p className="text-slate-700">Recipient: <span className="text-blue-600 font-mono font-semibold">{SITE_INFO.email}</span></p>
                <p className="text-slate-500 text-[11px] pt-1">
                  Confirmation logged via secure server SMTP connection.
                </p>
              </div>

              <div className="pt-4 flex items-center justify-center">
                <button
                  type="button"
                  id="send-another-inquiry-button"
                  onClick={handleReset}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-xs rounded-xl transition-all inline-flex items-center gap-2 shadow-sm hover:shadow-md hover:shadow-blue-600/20"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Send Another Inquiry</span>
                </button>
              </div>
            </div>
          ) : (
            <form
              action="javascript:void(0);"
              method="POST"
              onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleSubmit(e);
              }}
              noValidate
              id="project-consultation-form"
            >
              {/* Clearly Framed Form Header */}
              <div className="bg-gradient-to-r from-[#EFF6FF] via-[#F0F9FF] to-[#EFF6FF] border-b-2 border-blue-100 px-6 sm:px-9 py-5 flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display">
                    Project Consultation Form
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm mt-1">
                    Fields marked with <span className="text-blue-600 font-bold">*</span> are required for scoping.
                  </p>
                </div>
                <div className="hidden sm:flex w-11 h-11 rounded-xl bg-white border border-blue-200 text-blue-600 items-center justify-center shrink-0 shadow-sm">
                  <Send className="w-5 h-5" />
                </div>
              </div>

              <div className="p-6 sm:p-9">
                {selectedPackage ? (
                  <div 
                    id="selected-package-badge" 
                    className="mb-6 p-4 rounded-xl bg-sky-50 border-2 border-blue-200 text-slate-800 text-xs flex items-center justify-between gap-3 animate-fade-in"
                  >
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
                      <div>
                        <span className="text-slate-500 font-semibold uppercase tracking-wider text-[10px] block">
                          Selected Package
                        </span>
                        <span className="font-bold text-slate-900 text-sm">{selectedPackage.name}</span>
                        <span className="text-blue-700 font-bold ml-2">({selectedPackage.price})</span>
                        <span className="text-slate-500 text-xs ml-2 hidden sm:inline">• {selectedPackage.scope}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedPackage(null)}
                      className="text-slate-600 hover:text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:border-blue-400 transition-colors shrink-0 cursor-pointer"
                      title="Clear selected package"
                    >
                      Change
                    </button>
                  </div>
                ) : (
                  <div className="mb-6 p-4 rounded-xl bg-[#F8FAFF] border border-blue-200/80 text-xs">
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="font-bold text-slate-700 uppercase tracking-wider text-[10px]">
                        Select Package (Optional):
                      </span>
                      <a href="/pricing" className="text-blue-600 hover:underline font-semibold text-[11px]">
                        Compare Packages →
                      </a>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {[
                        { id: 'audit', name: 'Audit', price: '$499', badge: 'New' },
                        { id: 'launch', name: 'Launch', price: '$799' },
                        { id: 'business', name: 'Business', price: '$1,799', badge: 'Popular' },
                        { id: 'professional', name: 'Professional', price: '$3,499' },
                        { id: 'custom', name: 'Custom', price: 'Quote' }
                      ].map(pkg => (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => handleSelectPackage(pkg.id)}
                          className="p-2.5 bg-white hover:bg-sky-50 border border-slate-300 hover:border-blue-500 rounded-lg text-slate-800 text-left transition-all cursor-pointer shadow-sm"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-[11px] text-slate-900">{pkg.name}</span>
                            {pkg.badge && (
                              <span className={`text-[9px] font-bold px-1 py-0.5 rounded ${pkg.badge === 'Popular' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'}`}>
                                {pkg.badge}
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] font-bold text-blue-700 block mt-0.5">{pkg.price}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div 
                    id="contact-error-alert"
                    className="mb-6 p-4 rounded-xl bg-rose-50 border-2 border-rose-200 text-rose-800 text-xs flex items-start gap-3 animate-fade-in"
                  >
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block mb-0.5">Submission Error:</span>
                      <span>{statusMessage}</span>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-bold text-slate-800 mb-2">
                      Full Name <span className="text-blue-600">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => {
                        setFormData({ ...formData, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                      }}
                      placeholder="e.g. Alex Morgan"
                      className={`w-full bg-[#F8FAFC] hover:bg-white focus:bg-white border-2 ${
                        errors.fullName ? 'border-rose-500 ring-4 ring-rose-500/15' : 'border-slate-300 hover:border-blue-400 focus:border-blue-600'
                      } rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-4 focus:ring-blue-500/15 transition-all shadow-sm`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold text-slate-800 mb-2">
                      Work Email <span className="text-blue-600">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="alex@company.com"
                      className={`w-full bg-[#F8FAFC] hover:bg-white focus:bg-white border-2 ${
                        errors.email ? 'border-rose-500 ring-4 ring-rose-500/15' : 'border-slate-300 hover:border-blue-400 focus:border-blue-600'
                      } rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-4 focus:ring-blue-500/15 transition-all shadow-sm`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-2">
                  {/* Company Name (Optional) */}
                  <div>
                    <label htmlFor="company" className="block text-xs font-bold text-slate-800 mb-2">
                      Company / Organization <span className="text-slate-500 font-normal text-[11px]">(Optional)</span>
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="e.g. Apex Dynamics Ltd"
                      className="w-full bg-[#F8FAFC] hover:bg-white focus:bg-white border-2 border-slate-300 hover:border-blue-400 focus:border-blue-600 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-4 focus:ring-blue-500/15 transition-all shadow-sm"
                    />
                  </div>

                  {/* Estimated Budget (Optional) */}
                  <div>
                    <CustomDropdown
                      id="budget"
                      label="Estimated Budget (Optional)"
                      options={BUDGET_OPTIONS}
                      value={formData.budget}
                      onChange={(val) => setFormData({ ...formData, budget: val })}
                      placeholder="Select budget range"
                    />
                  </div>
                </div>

                {/* Service Selection */}
                <div className="mb-2">
                  <CustomDropdown
                    id="service"
                    label="Service of Interest *"
                    options={SERVICE_OPTIONS}
                    value={formData.service}
                    onChange={(val) => {
                      setFormData({ ...formData, service: val });
                      if (errors.service) setErrors({ ...errors, service: undefined });
                    }}
                    error={errors.service}
                    placeholder="Select one of the 6 core services"
                  />
                </div>

                {/* Message / Project Outline */}
                <div className="mb-6">
                  <label htmlFor="message" className="block text-xs font-bold text-slate-800 mb-2">
                    Project Outline & Objectives <span className="text-blue-600">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Describe your project, desired deliverables, target timeline, or technical challenges..."
                    className={`w-full bg-[#F8FAFC] hover:bg-white focus:bg-white border-2 ${
                      errors.message ? 'border-rose-500 ring-4 ring-rose-500/15' : 'border-slate-300 hover:border-blue-400 focus:border-blue-600'
                    } rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-4 focus:ring-blue-500/15 transition-all shadow-sm`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="button"
                  id="contact-form-submit-button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleSubmit(e);
                  }}
                  disabled={isSubmitting}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-300 disabled:cursor-not-allowed text-white font-bold text-sm rounded-xl transition-all shadow-md hover:shadow-lg hover:shadow-blue-600/25 flex items-center justify-center gap-2 group uppercase tracking-wider cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-white" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Inquiry</span>
                      <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>

                <div className="mt-4 text-center">
                  <p className="text-xs text-slate-500">
                    Prefer direct email? Reach us at{' '}
                    <a href={`mailto:${SITE_INFO.email}`} className="text-blue-600 hover:underline font-semibold">
                      {SITE_INFO.email}
                    </a>
                  </p>
                </div>
              </div>
            </form>
          )}

        </div>
      </div>

    </div>
  );
};

export default ContactForm;
