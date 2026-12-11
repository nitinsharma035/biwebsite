import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Compass,
  Palette,
  MessageSquareQuote,
  BookOpenCheck,
  ShoppingBag,
  Building2,
  GraduationCap,
  HeartPulse,
  Utensils,
  Sparkles,
  Layers,
  PenTool,
  ShieldCheck,
} from "lucide-react";

const itcStyle = {
  fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif",
};

const servicesDatabase = {
  "branding-communication": {
    eyebrow: "BRANDING & COMMUNICATION STRATEGY",
    title: "Build A Brand Identity That\nCommands Trust & Recall",
    tagline:
      "We craft distinctive visual identities, compelling brand stories, packaging systems, and consistent communication frameworks that turn businesses into memorable category leaders.",
    ctaText: "Start Your Brand Transformation",
    processShowcase: {
      eyebrow: "HOW WE BUILD BRANDS",
      title: "From Brand Discovery To Complete Identity System",
      subtitle:
        "A structured, research-led branding workflow engineered for clarity, recall, and market differentiation.",
      steps: [
        {
          step: "01",
          title: "Brand Audit & Positioning",
          desc: "Audience psychology, competitor whitespace mapping, and core value proposition.",
          icon: <Compass size={20} />,
        },
        {
          step: "02",
          title: "Visual Identity & Logo",
          desc: "Logo architecture, custom typography pairings, color psychology, and iconography.",
          icon: <Palette size={20} />,
        },
        {
          step: "03",
          title: "Messaging & Tone of Voice",
          desc: "Brand narrative, taglines, elevator pitch, and verbal communication guidelines.",
          icon: <MessageSquareQuote size={20} />,
        },
        {
          step: "04",
          title: "Brand Book & Rollout",
          desc: "Comprehensive brand guidelines, packaging mockups, social kits, and collateral.",
          icon: <BookOpenCheck size={20} />,
        },
      ],
      deliverablesStrip: [
        "Logo Suite & Monogram",
        "Color & Typography System",
        "Brand Voice & Messaging",
        "Packaging & Label Design",
        "Pitch Decks & Collateral",
        "Social Media Brand Kit",
        "Complete Brand Guidelines",
      ],
    },
    stats: [
      { num: "120+", label: "Brands Built & Rebranded" },
      { num: "35+", label: "Categories Transformed" },
      { num: "4.2x", label: "Stronger Brand Recall" },
      { num: "100%", label: "Vector & Print-Ready Files" },
    ],
    offerings: {
      eyebrow: "OUR OFFERINGS",
      title: "We Offer Two Core Branding & Communication Solutions",
      subtitle:
        "Whether you are launching a new venture from scratch or repositioning an established company, we tailor our scope to your growth stage.",
      cards: [
        {
          option: "OPTION 01",
          title: "Complete Brand Identity & Strategy",
          desc: "End-to-end visual and verbal brand creation designed to give your business a cohesive, premium presence across every touchpoint.",
          features: [
            "Brand positioning, persona & competitor research",
            "Primary logo, secondary marks & scalable favicon",
            "Curated color palette & typography hierarchy",
            "Brand voice, tagline & core messaging framework",
            "Comprehensive Brand Style Guide (PDF & editable)",
          ],
          cta: "Explore Brand Identity",
        },
        {
          option: "OPTION 02",
          title: "Brand Communication & Collateral",
          desc: "High-impact visual and written communication assets that keep your marketing, sales, and packaging aligned and persuasive.",
          features: [
            "Packaging design, labels & unboxing experience",
            "Investor pitch decks, company profiles & brochures",
            "Social media templates & campaign art direction",
            "Website copywriting & ad messaging playbooks",
            "Brand refresh & visual consistency overhaul",
          ],
          cta: "Explore Brand Communication",
        },
      ],
    },
    comparison: {
      eyebrow: "COMPARE OPTIONS",
      title: "New Brand Launch Vs Brand Refresh",
      subtitle:
        "Not sure whether you need a ground-up identity or a strategic refresh? Here is a quick comparison.",
      col1: "Full Brand Creation (0 to 1)",
      col2: "Brand Refresh & Communication",
      rows: [
        { feature: "Brand positioning & target audience strategy", col1: true, col2: true },
        { feature: "New brand naming, tagline & core story", col1: true, col2: "Optional" },
        { feature: "Complete logo system, colors & typography", col1: true, col2: "Refined" },
        { feature: "Tone of voice & campaign messaging playbook", col1: true, col2: true },
        { feature: "Packaging, pitch deck & social media kits", col1: true, col2: true },
        { feature: "Preserves existing customer brand equity", col1: "New", col2: true },
      ],
    },
    industries: {
      eyebrow: "WHO IT'S FOR",
      title: "Built For Ambitious Brands Across Industries",
      subtitle:
        "From consumer D2C labels to B2B enterprises, our branding systems adapt to your audience.",
      items: [
        {
          title: "D2C & Consumer Retail",
          desc: "Shelf-stopping packaging, memorable unboxing, and distinct visual storytelling.",
          icon: <ShoppingBag size={18} />,
          image:
            "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Real Estate & Hospitality",
          desc: "Luxury project branding, coffee-table brochures, signage, and experiential identity.",
          icon: <Building2 size={18} />,
          image:
            "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Food, Beverage & Cafes",
          desc: "Appetizing visual systems, menu design, labels, and quirky brand voice.",
          icon: <Utensils size={18} />,
          image:
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Beauty, Skincare & Lifestyle",
          desc: "Minimalist, trust-driven aesthetics, ingredient storytelling, and editorial art direction.",
          icon: <Sparkles size={18} />,
          image:
            "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Healthcare & Wellness",
          desc: "Warm, credible clinic branding, patient communication collateral, and clear wayfinding.",
          icon: <HeartPulse size={18} />,
          image:
            "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Education & EdTech",
          desc: "Modern institutional rebranding, prospectus design, and student-first messaging.",
          icon: <GraduationCap size={18} />,
          image:
            "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=500&q=80",
        },
      ],
    },
    formOptions: {
      eyebrow: "START YOUR BRAND JOURNEY",
      heading: "Let’s Craft A Brand People Remember",
      subheading:
        "Tell us about your vision. Our brand strategists will share a tailored creative roadmap, timeline, and proposal within 24 hours.",
      highlights: [
        {
          title: "Free Brand Perception & Visual Audit",
          desc: "We review your current brand touchpoints and highlight clear positioning opportunities.",
          icon: <Layers size={17} />,
        },
        {
          title: "Complete Visual + Verbal Playbook",
          desc: "Not just a logo—get typography, colors, tone of voice, and ready-to-use templates.",
          icon: <PenTool size={17} />,
        },
        {
          title: "100% Editable Source & Print Files",
          desc: "Full handover of AI, EPS, SVG, Figma, and print-ready files with commercial ownership.",
          icon: <ShieldCheck size={17} />,
        },
      ],
      requirements: [
        "Complete Brand Identity (Logo + Strategy + Guidelines)",
        "Brand Refresh / Rebranding",
        "Packaging & Label Design System",
        "Brand Messaging, Copywriting & Pitch Deck",
        "Social Media & Marketing Collateral Kit",
      ],
      packages: [
        "Essential Identity Pack (Logo + Colors + Typography)",
        "Growth Brand System (Identity + Voice + Social Kit)",
        "Enterprise 360° Branding (Strategy + Packaging + Full Playbook)",
      ],
    },
    faqs: [
      {
        q: "What is included in a complete Branding & Communication project?",
        a: "It typically includes brand positioning research, primary and secondary logo marks, color and typography systems, brand tone of voice, messaging pillars, key collateral mockups, and a comprehensive Brand Guidelines book.",
      },
      {
        q: "How long does the branding process take?",
        a: "An essential brand identity package takes 2 to 3 weeks, while a full-scale brand strategy, packaging, and communication system usually takes 4 to 6 weeks.",
      },
      {
        q: "How many logo concepts and revisions do we get?",
        a: "We present 2 to 3 distinct, strategy-backed creative directions rather than random sketches, followed by structured refinement rounds until the selected direction feels right.",
      },
      {
        q: "Can you help with brand naming, taglines, and website copy?",
        a: "Yes. Our verbal branding team handles brand naming, taglines, brand story, pitch deck narratives, and conversion-focused website or campaign messaging.",
      },
      {
        q: "Do we get full copyright and source files after completion?",
        a: "Yes, upon final sign-off, you receive complete commercial ownership along with all master vector files (AI, EPS, SVG), PNGs, fonts, and editable Figma/Canva templates.",
      },
      {
        q: "We already have a logo—can you only build our brand guidelines and collateral?",
        a: "Absolutely. Many growing companies come to us to refine their existing mark and build a cohesive typography, color, packaging, and communication system around it.",
      },
    ],
  },
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const service =
    servicesDatabase[slug] || servicesDatabase["branding-communication"];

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
            serviceSlug: slug || "branding-communication",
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
                  Core Brand Deliverables:
                </span>
                <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2">
                  {service.processShowcase.deliverablesStrip.map((item, idx) => (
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
                    <th className="py-4 px-5 sm:px-6">Criteria / Deliverable</th>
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
                Not sure whether your brand needs a full overhaul or a focused refresh?
              </p>
              <a
                href="#quote-form"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-xs font-medium shadow-md hover:opacity-95 transition no-underline"
              >
                <span>Talk To Our Brand Strategists</span>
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
                Everything you need to know about our branding and communication process.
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
                    Get Your Custom Branding Quote
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Share a few details about your brand and our creative team will reach out within 24 hours.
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
                      placeholder="e.g. D2C Skincare, Real Estate, F&B, SaaS"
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
                        Select a package *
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
                        : "Get My Branding Quote"}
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