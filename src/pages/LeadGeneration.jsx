import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Target,
  LayoutTemplate,
  Filter,
  TrendingUp,
  ShoppingBag,
  Building2,
  GraduationCap,
  HeartPulse,
  Briefcase,
  Car,
  Zap,
  ShieldCheck,
  PhoneCall,
} from "lucide-react";

const itcStyle = {
  fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif",
};

const servicesDatabase = {
  "lead-generation": {
    eyebrow: "PERFORMANCE & B2B/B2C LEAD GENERATION",
    title: "High-Intent Leads That Turn\nAd Spend Into Predictable Sales",
    tagline:
      "We build full-funnel lead generation engines combining Meta & Google Ads, conversion-engineered landing pages, OTP verification, and instant CRM routing so your sales team speaks only to qualified prospects.",
    ctaText: "Get Your Lead Gen Plan",
    processShowcase: {
      eyebrow: "HOW WE GENERATE LEADS",
      title: "From Targeted Click To Sales-Qualified Lead",
      subtitle:
        "A data-backed acquisition and qualification pipeline designed to lower CPL and boost site-visit or demo conversions.",
      steps: [
        {
          step: "01",
          title: "ICP & Channel Mapping",
          desc: "Buyer intent research, geo-targeting, and budget allocation across Meta, Google & LinkedIn.",
          icon: <Target size={20} />,
        },
        {
          step: "02",
          title: "High-Converting Funnels",
          desc: "Fast-loading landing pages, multi-step lead forms, and persuasive ad creatives.",
          icon: <LayoutTemplate size={20} />,
        },
        {
          step: "03",
          title: "Lead Filtering & CRM Sync",
          desc: "UTM tracking, phone formatting, WhatsApp auto-responders, and instant CRM webhook push.",
          icon: <Filter size={20} />,
        },
        {
          step: "04",
          title: "CPL & ROAS Optimization",
          desc: "Daily A/B hook testing, negative keyword pruning, and conversion-rate scaling.",
          icon: <TrendingUp size={20} />,
        },
      ],
      channelsStrip: [
        "Meta Lead & Conversion Ads",
        "Google Search & PMax",
        "LinkedIn B2B Outreach",
        "High-ROAS Landing Pages",
        "WhatsApp Click-to-Chat",
        "TeleCRM / Zoho Webhooks",
        "UTM Attribution Tracking",
      ],
    },
    stats: [
      { num: "2.5L+", label: "Verified Leads Delivered" },
      { num: "42%", label: "Lower Cost Per Qualified Lead" },
      { num: "3.4x", label: "Average Pipeline ROI" },
      { num: "<5s", label: "Real-Time CRM & WhatsApp Sync" },
    ],
    offerings: {
      eyebrow: "OUR OFFERINGS",
      title: "We Offer Two Core Lead Generation Solutions",
      subtitle:
        "Choose between high-velocity B2C/local acquisition or account-based B2B pipeline generation tailored to your sales cycle.",
      cards: [
        {
          option: "OPTION 01",
          title: "B2C & High-Ticket Consumer Leads",
          desc: "Full-funnel Meta Ads, Google Search, and landing page campaigns built for real estate, education, clinics, and local franchises.",
          features: [
            "Dedicated conversion-focused landing pages",
            "Meta Instant Forms + Landing Page split testing",
            "Automated WhatsApp & SMS instant follow-up",
            "Real-time TeleCRM, Google Sheets & email alerts",
            "Weekly CPL, lead quality & site-visit reporting",
          ],
          cta: "Explore B2C Lead Generation",
        },
        {
          option: "OPTION 02",
          title: "B2B & Enterprise Demand Generation",
          desc: "Precision decision-maker targeting across LinkedIn, Google Intent Search, and outbound funnels to book qualified sales demos.",
          features: [
            "Job-title, industry & company-size targeting",
            "High-intent Google Search & competitor conquesting",
            "Lead magnets, case study funnels & demo booking",
            "HubSpot, Zoho & Salesforce CRM integration",
            "SQL (Sales-Qualified Lead) scoring & attribution",
          ],
          cta: "Explore B2B Demand Gen",
        },
      ],
    },
    comparison: {
      eyebrow: "COMPARE OPTIONS",
      title: "Native Lead Forms Vs Landing Page Funnels",
      subtitle:
        "Not sure which capture flow fits your campaign? Here is how both perform.",
      col1: "Custom Landing Page Funnel",
      col2: "Meta / LinkedIn Native Forms",
      rows: [
        { feature: "Lead intent & qualification quality", col1: "Higher", col2: "Moderate" },
        { feature: "Fast campaign launch within 48–72 hours", col1: "3–5 Days", col2: true },
        { feature: "Custom calculators, brochures & social proof", col1: true, col2: "Limited" },
        { feature: "Real-time CRM, UTM & WhatsApp automation", col1: true, col2: true },
        { feature: "Lower initial Cost Per Lead (CPL)", col1: "Moderate", col2: true },
        { feature: "Higher final sales / site-visit closure rate", col1: true, col2: "Moderate" },
      ],
    },
    industries: {
      eyebrow: "WHO IT'S FOR",
      title: "Built For Businesses That Rely On Qualified Inquiries",
      subtitle:
        "From real estate developers to B2B SaaS teams, our lead engines adapt to your ticket size.",
      items: [
        {
          title: "Real Estate & Developers",
          desc: "Project launch campaigns, brochure downloads, and verified site-visit bookings.",
          icon: <Building2 size={18} />,
          image:
            "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Education & EdTech",
          desc: "Admission inquiries, webinar registrations, and counsellor call bookings.",
          icon: <GraduationCap size={18} />,
          image:
            "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Healthcare, Dental & Clinics",
          desc: "Local patient acquisition, consultation bookings, and treatment inquiries.",
          icon: <HeartPulse size={18} />,
          image:
            "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "B2B Services & SaaS",
          desc: "Decision-maker demo requests, enterprise RFPs, and qualified sales pipelines.",
          icon: <Briefcase size={18} />,
          image:
            "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "D2C Wholesale & Franchises",
          desc: "Distributor inquiries, franchise partner applications, and bulk order leads.",
          icon: <ShoppingBag size={18} />,
          image:
            "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Automobile & Solar / Home Services",
          desc: "Test-drive bookings, rooftop solar assessments, and interior design consultations.",
          icon: <Car size={18} />,
          image:
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=500&q=80",
        },
      ],
    },
    formOptions: {
      eyebrow: "SCALE YOUR PIPELINE",
      heading: "Get A Custom Lead Generation Blueprint",
      subheading:
        "Share your target market and monthly lead goals. Our growth strategists will prepare a channel plan, estimated CPL range, and funnel audit within 24 hours.",
      highlights: [
        {
          title: "Free Ad Account & Funnel Audit",
          desc: "We analyze wasted ad spend, landing page drop-offs, and competitor targeting gaps.",
          icon: <Zap size={17} />,
        },
        {
          title: "Instant CRM & WhatsApp Lead Routing",
          desc: "Every lead lands in your CRM and sales team's WhatsApp within seconds with full UTM tags.",
          icon: <PhoneCall size={17} />,
        },
        {
          title: "100% Transparent Ad Spend & Ownership",
          desc: "Campaigns run directly from your ad accounts with live ROI and lead-quality dashboards.",
          icon: <ShieldCheck size={17} />,
        },
      ],
      requirements: [
        "Full-Funnel Lead Generation (Ads + Landing Page + CRM)",
        "Meta Ads (Facebook & Instagram) Lead Campaigns",
        "Google Search & Performance Max Lead Ads",
        "B2B LinkedIn & Enterprise Demand Generation",
        "High-Converting Landing Page & CRM Automation",
      ],
      packages: [
        "Growth Starter (Up to ₹1L Monthly Ad Spend)",
        "Scale Engine (₹1L – ₹5L Monthly Ad Spend)",
        "Enterprise Multi-Location / Custom Retainer",
      ],
    },
    faqs: [
      {
        q: "How do you ensure lead quality and reduce junk or fake inquiries?",
        a: "We use high-intent keyword filtering, conditional multi-step forms, phone number validation, and landing page qualification questions so only genuine, high-intent prospects reach your sales team.",
      },
      {
        q: "Do you build the landing pages and ad creatives too?",
        a: "Yes. A high-converting landing page and strong ad hooks are critical for low CPL, so our team designs, writes, and deploys both landing pages and static/video ad creatives end-to-end.",
      },
      {
        q: "Can leads be sent directly to our CRM or Google Sheets?",
        a: "Yes. We connect your forms directly with TeleCRM, Zoho, HubSpot, LeadSquared, Google Sheets, and instant WhatsApp/email alerts with full UTM source tracking.",
      },
      {
        q: "How soon can we start receiving leads after onboarding?",
        a: "Typically within 4 to 6 business days—covering audience research, ad copy/creative production, landing page deployment, pixel setup, and campaign launch.",
      },
      {
        q: "Is the ad budget included in your management fee?",
        a: "No, ad spend is paid directly to Meta, Google, or LinkedIn from your own ad account so you retain complete billing transparency and account ownership.",
      },
      {
        q: "How do you report campaign performance?",
        a: "You get access to live lead tracking along with weekly performance reviews covering spend, CPL, lead-to-meeting ratio, and creative optimization steps.",
      },
    ],
  },
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const service =
    servicesDatabase[slug] || servicesDatabase["lead-generation"];

  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    industry: "",
    requirement: "",
    packageType: "",
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      requirement: "",
      packageType: "",
    }));
  }, [service]);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch(
        "https://www.beingingenious.in/api/services-mail.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            serviceSlug: slug || "lead-generation",
          }),
        }
      );

      const result = await response.json();

      if (response.ok && result.status === "success") {
        setFormData({
          name: "",
          company: "",
          phone: "",
          email: "",
          industry: "",
          requirement: "",
          packageType: "",
        });

        // Redirect to Thank You page
        window.location.href = "/thankyou/";
      } else {
        setSubmitError(
          result.message || "Something went wrong. Please try again."
        );
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitError(
        "Network error. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>{`${service.title.replace("\n", " ")} | Being Ingenious`}</title>
        <meta name="description" content={service.tagline} />
      </Helmet>

      <main
        style={itcStyle}
        className="w-full min-h-screen bg-[#f4f7ff] text-slate-900 overflow-x-hidden pt-20 sm:pt-24"
      >
        {/* Hero Section */}
        <section className="relative w-full pt-12 pb-16 sm:pt-16 sm:pb-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-b from-[#F4F7FF] via-white to-[#FAFBFD]">
          <div className="max-w-5xl mx-auto text-center space-y-5">
            <span className="inline-block text-[11px] font-semibold tracking-[0.22em] uppercase text-[#5B4FE9]">
              {service.eyebrow}
            </span>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#0F172A] leading-[1.12] whitespace-pre-line">
              {service.title}
            </h1>

            <p className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              {service.tagline}
            </p>

            <div className="pt-3">
              <a
                href="#quote-form"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-xs sm:text-sm font-medium shadow-lg shadow-indigo-500/25 hover:opacity-95 transition-all active:scale-95 no-underline"
              >
                <span>{service.ctaText}</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </div>

          {/* Process Showcase */}
          <div className="max-w-7xl mx-auto mt-12 sm:mt-16">
            <div className="bg-white rounded-[2rem] p-6 sm:p-10 shadow-[0_20px_60px_rgba(15,23,42,0.06)] border border-slate-100 space-y-8">
              <div className="text-center max-w-2xl mx-auto space-y-1.5">
                <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#5B4FE9]">
                  {service.processShowcase.eyebrow}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                  {service.processShowcase.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  {service.processShowcase.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {service.processShowcase.steps.map((item) => (
                  <div
                    key={item.step}
                    className="group relative rounded-2xl p-5 bg-[#FAFBFD] border border-slate-200/80 hover:border-indigo-200 hover:bg-indigo-50/20 transition-all space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-slate-100 text-[#5B4FE9] flex items-center justify-center group-hover:scale-105 transition-transform">
                        {item.icon}
                      </div>
                      <span className="text-xs font-bold tracking-widest text-slate-300 group-hover:text-[#5B4FE9] transition-colors">
                        STEP {item.step}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-[#0F172A] pt-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400 shrink-0">
                  Acquisition & CRM Stack:
                </span>
                <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2">
                  {service.processShowcase.channelsStrip.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 rounded-full bg-slate-100/80 text-slate-700 text-xs font-medium border border-slate-200/60"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="w-full py-10 sm:py-14 px-4 sm:px-6 lg:px-10 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {service.stats.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-2xl sm:text-4xl font-bold text-[#2563EB]">
                  {stat.num}
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Offerings Section */}
        <section className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5B4FE9]">
                {service.offerings.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#0F172A]">
                {service.offerings.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                {service.offerings.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {service.offerings.cards.map((card, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-8"
                >
                  <div className="space-y-4">
                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#2563EB]">
                      {card.option}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                      {card.desc}
                    </p>

                    <ul className="space-y-3 pt-3">
                      {card.features.map((feat, fIdx) => (
                        <li
                          key={fIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                        >
                          <span className="w-5 h-5 rounded-full bg-indigo-50 text-[#5B4FE9] flex items-center justify-center shrink-0 mt-0.5">
                            <Check size={12} strokeWidth={3} />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#quote-form"
                    className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-xs sm:text-sm font-medium text-center hover:opacity-95 transition no-underline"
                  >
                    {card.cta}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-white">
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="text-center space-y-2">
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5B4FE9]">
                {service.comparison.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#0F172A]">
                {service.comparison.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                {service.comparison.subtitle}
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs sm:text-sm font-semibold text-slate-700">
                    <th className="py-4 px-5 sm:px-6">Criteria / Metric</th>
                    <th className="py-4 px-5 text-center">
                      {service.comparison.col1}
                    </th>
                    <th className="py-4 px-5 text-center">
                      {service.comparison.col2}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {service.comparison.rows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/60 transition">
                      <td className="py-4 px-5 sm:px-6 text-slate-700 font-medium">
                        {row.feature}
                      </td>
                      <td className="py-4 px-5 text-center">
                        {row.col1 === true ? (
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-50 text-emerald-600">
                            <Check size={14} strokeWidth={3} />
                          </span>
                        ) : (
                          <span className="text-xs text-slate-500 font-medium">
                            {row.col1}
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-5 text-center">
                        {row.col2 === true ? (
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-50 text-emerald-600">
                            <Check size={14} strokeWidth={3} />
                          </span>
                        ) : (
                          <span className="text-xs text-slate-500 font-medium">
                            {row.col2}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="text-center space-y-3 pt-2">
              <p className="text-xs text-slate-500">
                Not sure which funnel structure fits your cost-per-lead target?
              </p>
              <a
                href="#quote-form"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-xs font-medium shadow-md hover:opacity-95 transition no-underline"
              >
                <span>Talk To Our Growth Team</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </section>

        {/* Industries Section */}
        <section className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5B4FE9]">
                {service.industries.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#0F172A]">
                {service.industries.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                {service.industries.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {service.industries.items.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition-shadow grid grid-cols-12 items-stretch"
                >
                  <div className="col-span-7 p-5 sm:p-6 flex flex-col justify-center space-y-2.5">
                    <div className="w-9 h-9 rounded-xl bg-indigo-50 text-[#5B4FE9] flex items-center justify-center">
                      {item.icon}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="col-span-5 relative min-h-[140px]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-white">
          <div className="max-w-5xl mx-auto space-y-10">
            <div className="text-center space-y-2">
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5B4FE9]">
                GOT QUESTIONS?
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#0F172A]">
                Frequently Addressed Inquiries
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Everything you need to know about our lead generation campaigns and CRM integrations.
              </p>
            </div>

            <div className="space-y-3">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className={`rounded-2xl border transition-colors cursor-pointer px-5 sm:px-6 py-4 sm:py-5 ${
                      isOpen
                        ? "border-indigo-200 bg-indigo-50/30"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-sm sm:text-base font-semibold text-[#0F172A]">
                        {faq.q}
                      </h3>
                      <ChevronDown
                        size={18}
                        className={`text-slate-500 shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[#5B4FE9]" : ""
                        }`}
                      />
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-3">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Quote Form Section */}
        <section
          id="quote-form"
          className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[#F8FAFC] border-t border-slate-100"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <span className="inline-block text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5B4FE9]">
                  {service.formOptions.eyebrow}
                </span>
                <h2 className="text-2xl sm:text-4xl font-bold text-[#0F172A] leading-tight">
                  {service.formOptions.heading}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {service.formOptions.subheading}
                </p>
              </div>

              <div className="space-y-3.5 pt-1">
                {service.formOptions.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm"
                  >
                    <div className="w-9 h-9 rounded-xl bg-indigo-50 text-[#5B4FE9] flex items-center justify-center shrink-0 mt-0.5">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#0F172A]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
                <div className="mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                    Get Your Custom Lead Gen Quote
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Tell us about your target audience and monthly lead goals — our team will reply within 24 hours.
                  </p>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-[#FAFBFD] border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4FE9] focus:bg-white transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Company / Brand Name
                      </label>
                      <input
                        type="text"
                        placeholder="Your brand or company"
                        value={formData.company}
                        onChange={(e) =>
                          setFormData({ ...formData, company: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-[#FAFBFD] border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4FE9] focus:bg-white transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-[#FAFBFD] border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4FE9] focus:bg-white transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-[#FAFBFD] border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4FE9] focus:bg-white transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Industry / Category
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Real Estate, Education, Healthcare, B2B SaaS"
                      value={formData.industry}
                      onChange={(e) =>
                        setFormData({ ...formData, industry: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-[#FAFBFD] border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4FE9] focus:bg-white transition"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        What do you need? *
                      </label>
                      <select
                        required
                        value={formData.requirement}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            requirement: e.target.value,
                          })
                        }
                        className={`w-full px-4 py-3 rounded-xl bg-[#FAFBFD] border border-slate-200 text-sm focus:outline-none focus:border-[#5B4FE9] focus:bg-white transition ${
                          formData.requirement === ""
                            ? "text-slate-400"
                            : "text-slate-900"
                        }`}
                      >
                        <option value="" disabled>
                          Select an option
                        </option>
                        {service.formOptions.requirements.map((req, idx) => (
                          <option
                            key={idx}
                            value={req}
                            className="text-slate-900"
                          >
                            {req}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Monthly Ad Budget / Tier *
                      </label>
                      <select
                        required
                        value={formData.packageType}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            packageType: e.target.value,
                          })
                        }
                        className={`w-full px-4 py-3 rounded-xl bg-[#FAFBFD] border border-slate-200 text-sm focus:outline-none focus:border-[#5B4FE9] focus:bg-white transition ${
                          formData.packageType === ""
                            ? "text-slate-400"
                            : "text-slate-900"
                        }`}
                      >
                        <option value="" disabled>
                          Select an option
                        </option>
                        {service.formOptions.packages.map((pkg, idx) => (
                          <option
                            key={idx}
                            value={pkg}
                            className="text-slate-900"
                          >
                            {pkg}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {submitError && (
                    <div className="p-3.5 rounded-xl text-xs sm:text-sm font-medium bg-red-50 text-red-700 border border-red-200">
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-2 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-sm font-semibold shadow-lg shadow-indigo-500/25 hover:opacity-95 transition active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <span>
                      {isSubmitting
                        ? "Submitting Request..."
                        : "Get My Lead Gen Plan"}
                    </span>
                    {!isSubmitting && <ArrowRight size={16} />}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}