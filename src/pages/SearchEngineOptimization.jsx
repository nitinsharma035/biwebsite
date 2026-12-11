import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  SearchCheck,
  Code2,
  Bot,
  BarChart3,
  ShoppingBag,
  Building2,
  GraduationCap,
  HeartPulse,
  Briefcase,
  MapPin,
  Sparkles,
  FileSearch,
  ShieldCheck,
} from "lucide-react";

const itcStyle = {
  fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif",
};

const servicesDatabase = {
  "seo-aeo-geo": {
    eyebrow: "SEO, AEO & GEO SEARCH VISIBILITY",
    title: "Rank Across Google Search,\nAI Overviews & LLM Answers",
    tagline:
      "Search has evolved beyond ten blue links. We combine technical SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) so your brand ranks on Google and gets cited inside ChatGPT, Perplexity, Gemini, and AI Overviews.",
    ctaText: "Get Your Free Search & AI Audit",
    processShowcase: {
      eyebrow: "HOW WE RANK YOUR BRAND",
      title: "From Technical Foundation To AI Citation Dominance",
      subtitle:
        "A unified search engineering workflow built for traditional search engines, featured snippets, and generative AI models.",
      steps: [
        {
          step: "01",
          title: "Technical & AI Crawl Audit",
          desc: "Core Web Vitals, site architecture, indexing health, and LLM crawler accessibility checks.",
          icon: <SearchCheck size={20} />,
        },
        {
          step: "02",
          title: "Entity & Schema Architecture",
          desc: "Structured JSON-LD schema markup, knowledge graph signals, and clean semantic entities.",
          icon: <Code2 size={20} />,
        },
        {
          step: "03",
          title: "AEO & GEO Content Clusters",
          desc: "Question-led answer hubs, citation-worthy stats, and conversational query optimization.",
          icon: <Bot size={20} />,
        },
        {
          step: "04",
          title: "Authority & Citation Tracking",
          desc: "Digital PR backlinks, local GMB dominance, and live rank + AI mention monitoring.",
          icon: <BarChart3 size={20} />,
        },
      ],
      platformsStrip: [
        "Google Search & Maps",
        "Google AI Overviews",
        "ChatGPT Search",
        "Perplexity AI",
        "Google Gemini",
        "JSON-LD Schema Markup",
        "Local GMB SEO",
      ],
    },
    stats: [
      { num: "3.8x", label: "Organic Traffic Growth" },
      { num: "Top 3", label: "High-Intent Keyword & Local Pack" },
      { num: "45+", label: "Schema & Entity Signals Deployed" },
      { num: "24/7", label: "Search & AI Citation Tracking" },
    ],
    offerings: {
      eyebrow: "OUR OFFERINGS",
      title: "We Offer Two Core Search & AI Optimization Solutions",
      subtitle:
        "Choose between foundational search dominance or next-gen AI visibility—or combine both for complete category ownership.",
      cards: [
        {
          option: "OPTION 01",
          title: "Technical, Local & Organic SEO",
          desc: "Comprehensive on-page, off-page, and technical SEO engineered to capture high-intent commercial searches and local Google Business rankings.",
          features: [
            "Deep technical audit, speed & crawl-budget fixes",
            "High-intent commercial & transactional keyword clusters",
            "Google Business Profile (GMB) & local geo-page SEO",
            "Editorial link building & authoritative digital PR",
            "Monthly organic traffic, rankings & lead attribution",
          ],
          cta: "Explore Organic & Local SEO",
        },
        {
          option: "OPTION 02",
          title: "AEO & GEO (AI Search Optimization)",
          desc: "Future-proof your brand visibility so AI assistants and answer engines recommend, cite, and trust your business in zero-click responses.",
          features: [
            "Featured snippet & voice-search answer structuring (AEO)",
            "LLM brand mention & citation optimization (GEO)",
            "Advanced Organization, FAQ, Product & Service JSON-LD",
            "Brand authority seeding across trusted third-party sources",
            "Prompt visibility tracking across ChatGPT, Gemini & Perplexity",
          ],
          cta: "Explore AEO & GEO",
        },
      ],
    },
    comparison: {
      eyebrow: "COMPARE OPTIONS",
      title: "Traditional SEO Vs AEO & GEO",
      subtitle:
        "Understanding how classic search rankings and AI answer engines work together for modern buyer journeys.",
      col1: "Traditional SEO (Google & Local)",
      col2: "AEO & GEO (AI Overviews & LLMs)",
      rows: [
        { feature: "Captures high-intent Google Search clicks", col1: true, col2: "Indirect" },
        { feature: "Wins Featured Snippets & People Also Ask", col1: "Partial", col2: true },
        { feature: "Gets brand cited inside ChatGPT, Gemini & Perplexity", col1: "Limited", col2: true },
        { feature: "Drives local map pack calls & store/site visits", col1: true, col2: "Supporting" },
        { feature: "Structured JSON-LD entity & knowledge graph signals", col1: "Basic", col2: true },
        { feature: "Compounds long-term organic customer acquisition", col1: true, col2: true },
      ],
    },
    industries: {
      eyebrow: "WHO IT'S FOR",
      title: "Built For Brands Competing In High-Intent Markets",
      subtitle:
        "Whether buyers search on Google Maps or ask AI tools for top recommendations, we make sure your brand shows up first.",
      items: [
        {
          title: "D2C & E-Commerce Stores",
          desc: "Category page rankings, product schema rich snippets, and AI shopping recommendations.",
          icon: <ShoppingBag size={18} />,
          image:
            "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Real Estate & Developers",
          desc: "Location-specific project SEO, Google Maps dominance, and property comparison queries.",
          icon: <Building2 size={18} />,
          image:
            "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Healthcare, Clinics & Hospitals",
          desc: "E-E-A-T compliant medical content, doctor entity schema, and local patient searches.",
          icon: <HeartPulse size={18} />,
          image:
            "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "B2B SaaS & Tech Enterprises",
          desc: "Bottom-of-funnel comparison pages and direct citations when buyers ask AI for top tools.",
          icon: <Briefcase size={18} />,
          image:
            "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Education & EdTech",
          desc: "Course discovery searches, career Q&A hubs, and admission-season organic traffic.",
          icon: <GraduationCap size={18} />,
          image:
            "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Multi-Location Retail & Franchises",
          desc: "Hyper-local city landing pages, review velocity, and 'near me' search dominance.",
          icon: <MapPin size={18} />,
          image:
            "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=500&q=80",
        },
      ],
    },
    formOptions: {
      eyebrow: "AUDIT YOUR VISIBILITY",
      heading: "Get A Custom SEO, AEO & AI Visibility Roadmap",
      subheading:
        "Share your website URL and target markets. Our search engineers will benchmark your current Google rankings, technical gaps, and AI citation visibility within 24 hours.",
      highlights: [
        {
          title: "Free Technical SEO & AI Mention Audit",
          desc: "See how your website currently performs across Google Search, Schema validation, and LLM prompts.",
          icon: <FileSearch size={17} />,
        },
        {
          title: "Complete JSON-LD & Entity Implementation",
          desc: "We write and deploy clean structured data so search engines and AI bots understand your brand.",
          icon: <Sparkles size={17} />,
        },
        {
          title: "White-Hat, Penalty-Safe Growth Strategy",
          desc: "100% transparent reporting, real editorial authority links, and sustainable organic compounding.",
          icon: <ShieldCheck size={17} />,
        },
      ],
      requirements: [
        "Full-Stack SEO + AEO & GEO Retainer",
        "Technical SEO & Schema Markup Overhaul",
        "AEO & GEO (AI Overviews, ChatGPT & Perplexity Visibility)",
        "Local SEO & Google Business Profile (GMB) Growth",
        "E-Commerce / Multi-Location Programmatic SEO",
      ],
      packages: [
        "Local & Emerging Brand Pack (Foundational SEO + AEO)",
        "Growth Engine (Full SEO + GEO Content & Authority)",
        "Enterprise / Multi-Region Search Dominance",
      ],
    },
    faqs: [
      {
        q: "What is the difference between SEO, AEO, and GEO?",
        a: "SEO focuses on ranking your web pages in traditional search results like Google. AEO (Answer Engine Optimization) structures your content and schema to win featured snippets and voice answers. GEO (Generative Engine Optimization) optimizes your brand entities and citations so AI models like ChatGPT, Gemini, Perplexity, and Google AI Overviews recommend your brand.",
      },
      {
        q: "How long does it take to see measurable results from SEO & GEO?",
        a: "Technical fixes, schema deployment, and local GMB improvements typically show early movement within 4 to 6 weeks, while competitive organic keyword rankings and AI citation authority usually compound significantly over 3 to 6 months.",
      },
      {
        q: "How do you optimize a website so AI tools like ChatGPT and Perplexity mention us?",
        a: "AI models rely heavily on clear entity definitions, structured JSON-LD schema, factual question-and-answer formatting, consistent brand mentions across authoritative third-party sites, and clean crawler access—all of which we implement systematically.",
      },
      {
        q: "Do you handle content writing and technical schema implementation?",
        a: "Yes. Our team handles keyword and prompt research, E-E-A-T compliant content creation, technical on-page optimization, and custom JSON-LD schema markup.",
      },
      {
        q: "Can you optimize our existing React, Next.js, Shopify, or WordPress website?",
        a: "Yes. We work across React, Next.js, Shopify, WordPress, Webflow, and custom PHP stacks, resolving JavaScript rendering, meta tag, sitemap, and Core Web Vitals bottlenecks.",
      },
      {
        q: "How do you track and report SEO and AI visibility progress?",
        a: "You receive monthly reports covering organic traffic, keyword rankings, local GMB actions, technical health improvements, and brand citation checks across major AI answer engines.",
      },
    ],
  },
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const service =
    servicesDatabase[slug] || servicesDatabase["seo-aeo-geo"];

  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    websiteUrl: "",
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
            serviceSlug: slug || "seo-aeo-geo",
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
          websiteUrl: "",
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
        className="w-full min-h-screen bg-[#FAFBFD] text-slate-900 overflow-x-hidden pt-20 sm:pt-24"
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
                  Search & AI Ecosystems Covered:
                </span>
                <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2">
                  {service.processShowcase.platformsStrip.map((item, idx) => (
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
                    <th className="py-4 px-5 sm:px-6">Criteria / Visibility Layer</th>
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
                Want to see how your brand currently appears in Google AI Overviews & ChatGPT?
              </p>
              <a
                href="#quote-form"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-xs font-medium shadow-md hover:opacity-95 transition no-underline"
              >
                <span>Request Free AI Visibility Check</span>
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
                Everything you need to know about our SEO, AEO, and Generative Engine Optimization methodology.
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
                    Request Your Free SEO, AEO & GEO Audit
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Enter your website details below — our search specialists will send your custom growth roadmap within 24 hours.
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
                      Website URL *
                    </label>
                    <input
                      type="url"
                      required
                      placeholder="https://yourwebsite.com"
                      value={formData.websiteUrl}
                      onChange={(e) =>
                        setFormData({ ...formData, websiteUrl: e.target.value })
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
                        Select a plan tier *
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
                        : "Get My Free Search & AI Audit"}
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