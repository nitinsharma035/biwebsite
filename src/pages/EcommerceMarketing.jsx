import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ShoppingBag,
  TrendingUp,
  Repeat,
  Store,
  Sparkles,
  Utensils,
  HeartPulse,
  Shirt,
  Smartphone,
  Home,
  Zap,
  ShieldCheck,
  BarChart3,
} from "lucide-react";

const itcStyle = {
  fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif",
};

const servicesDatabase = {
  "ecommerce-marketing": {
    eyebrow: "D2C & E-COMMERCE GROWTH MARKETING",
    title: "Scale Your Online Store With\nHigh-ROAS Ads & Repeat Buyers",
    tagline:
      "We help D2C brands and e-commerce stores acquire profitable customers, lift checkout conversion rates, and maximize customer lifetime value across Meta Ads, Google Shopping, Amazon, and WhatsApp retention flows.",
    ctaText: "Get Your E-Commerce Growth Plan",
    processShowcase: {
      eyebrow: "HOW WE SCALE D2C BRANDS",
      title: "From Store Audit To Profitable ROAS Scaling",
      subtitle:
        "A full-funnel e-commerce growth engine built around MER, contribution margin, and repeat orders.",
      steps: [
        {
          step: "01",
          title: "Unit Economics & Funnel Audit",
          desc: "AOV, CAC, ROAS breakeven analysis, Pixel/CAPI tracking, and product-page drop-off audit.",
          icon: <BarChart3 size={20} />,
        },
        {
          step: "02",
          title: "Creative & Feed Engineering",
          desc: "Scroll-stopping UGC ad hooks, catalog carousel feeds, and high-intent Google Merchant setup.",
          icon: <ShoppingBag size={20} />,
        },
        {
          step: "03",
          title: "Profitable Ad Scaling",
          desc: "Structured Meta Advantage+, Google Shopping/PMax, and marketplace ad scaling.",
          icon: <TrendingUp size={20} />,
        },
        {
          step: "04",
          title: "CRO & Repeat Retention",
          desc: "Abandoned cart WhatsApp flows, email automation, and post-purchase upsells for higher LTV.",
          icon: <Repeat size={20} />,
        },
      ],
      channelsStrip: [
        "Meta Advantage+ & Catalog Ads",
        "Google Shopping & PMax",
        "Shopify CRO & Speed",
        "Amazon & Marketplace Ads",
        "WhatsApp & Email Retention",
        "Meta CAPI & GA4 Tracking",
        "UGC Ad Creative Testing",
      ],
    },
    stats: [
      { num: "4.1x", label: "Average Blended ROAS" },
      { num: "65+", label: "D2C & E-Com Brands Scaled" },
      { num: "+34%", label: "Checkout Conversion Lift" },
      { num: "2.4x", label: "Repeat Customer LTV Growth" },
    ],
    offerings: {
      eyebrow: "OUR OFFERINGS",
      title: "We Offer Two Core E-Commerce Growth Solutions",
      subtitle:
        "Choose between customer acquisition ad scaling or full-funnel retention & marketplace growth tailored to your store stage.",
      cards: [
        {
          option: "OPTION 01",
          title: "Performance Ads & Creative Scaling",
          desc: "Full-funnel customer acquisition across Meta Ads, Google Shopping, and YouTube engineered for predictable daily orders and healthy MER.",
          features: [
            "Meta Advantage+, dynamic catalog & retargeting campaigns",
            "Google Merchant Center, Shopping & Performance Max",
            "Weekly ad creative testing (UGC, static hooks & offers)",
            "Server-side Meta CAPI & GA4 e-commerce event tracking",
            "Daily budget pacing & contribution-margin reporting",
          ],
          cta: "Explore Performance Scaling",
        },
        {
          option: "OPTION 02",
          title: "CRO, Retention & Marketplace Growth",
          desc: "Turn existing traffic into higher-value orders and repeat buyers through store optimization, WhatsApp automation, and marketplace ads.",
          features: [
            "Product page & checkout conversion rate optimization (CRO)",
            "Automated WhatsApp & email cart-recovery + reorder flows",
            "Bundle pricing, AOV boosters & post-purchase upsells",
            "Amazon, Flipkart & quick-commerce sponsored ad management",
            "Cohort retention & customer lifetime value (LTV) tracking",
          ],
          cta: "Explore CRO & Retention",
        },
      ],
    },
    comparison: {
      eyebrow: "COMPARE OPTIONS",
      title: "Paid Acquisition Scaling Vs CRO & Retention",
      subtitle:
        "Understanding how new customer acquisition and repeat revenue systems work together to protect profitability.",
      col1: "Paid Acquisition (Meta & Google Ads)",
      col2: "CRO & Retention (Store + WhatsApp/Email)",
      rows: [
        { feature: "Brings immediate new daily shoppers to your store", col1: true, col2: "Supporting" },
        { feature: "Increases Average Order Value (AOV) & checkout rate", col1: "Moderate", col2: true },
        { feature: "Recovers abandoned carts & drives repeat purchases", col1: "Retargeting", col2: true },
        { feature: "Scales top-line monthly GMV rapidly", col1: true, col2: "Compounding" },
        { feature: "Protects net profit margins when ad CPMs rise", col1: "Moderate", col2: true },
        { feature: "Full-funnel attribution & cohort analytics", col1: true, col2: true },
      ],
    },
    industries: {
      eyebrow: "WHO IT'S FOR",
      title: "Built For Ambitious D2C & Online Retail Brands",
      subtitle:
        "From emerging Shopify stores to multi-crore D2C category leaders, our playbooks adapt to your AOV and repeat cycle.",
      items: [
        {
          title: "Beauty, Skincare & Personal Care",
          desc: "Routine-based bundles, UGC transformation ads, and high-repeat subscription/reorder flows.",
          icon: <Sparkles size={18} />,
          image:
            "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Fashion, Apparel & Footwear",
          desc: "Dynamic catalog carousels, seasonal drop campaigns, and size/fit CRO improvements.",
          icon: <Shirt size={18} />,
          image:
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Health, Nutrition & Supplements",
          desc: "Trust-led educational funnels, doctor/creator proof, and 30-day replenishment reminders.",
          icon: <HeartPulse size={18} />,
          image:
            "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Food, Beverages & Gourmet D2C",
          desc: "Tasting-pack acquisition offers, quick-commerce visibility, and high-frequency reorders.",
          icon: <Utensils size={18} />,
          image:
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Home Decor, Furnishings & Lifestyle",
          desc: "High-ticket Google Shopping campaigns, room-inspiration visuals, and COD-to-prepaid nudges.",
          icon: <Home size={18} />,
          image:
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Consumer Electronics & Gadgets",
          desc: "Feature-comparison landing pages, launch campaigns, and Amazon + D2C omnichannel scaling.",
          icon: <Smartphone size={18} />,
          image:
            "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=500&q=80",
        },
      ],
    },
    formOptions: {
      eyebrow: "SCALE YOUR STORE",
      heading: "Get A Custom E-Commerce Growth & ROAS Plan",
      subheading:
        "Share your store URL and monthly revenue goals. Our D2C growth strategists will audit your ad account, funnel leaks, and scaling roadmap within 24 hours.",
      highlights: [
        {
          title: "Free Store & Ad Account ROAS Audit",
          desc: "We identify wasted ad spend, checkout friction points, and missed AOV/LTV opportunities.",
          icon: <Zap size={17} />,
        },
        {
          title: "Creative + Performance + Retention Under One Roof",
          desc: "Aligned UGC ad creatives, media buying, and WhatsApp/email flows working toward net profit.",
          icon: <Store size={17} />,
        },
        {
          title: "100% Account Ownership & Live MER Tracking",
          desc: "All campaigns run inside your ad accounts with transparent daily revenue and ROAS dashboards.",
          icon: <ShieldCheck size={17} />,
        },
      ],
      requirements: [
        "Full-Funnel D2C Growth (Meta + Google Ads + CRO + Retention)",
        "Meta Ads (Facebook & Instagram) E-Commerce Scaling",
        "Google Shopping, Search & Performance Max Campaigns",
        "Shopify / Website CRO & WhatsApp/Email Retention Flows",
        "Amazon / Marketplace Ads & Omnichannel Growth",
      ],
      packages: [
        "Launch & Validate (Up to ₹2L Monthly Ad Spend)",
        "Growth Accelerator (₹2L – ₹10L Monthly Ad Spend)",
        "Scale Partner (₹10L+ Monthly Ad Spend / Custom Retainer)",
      ],
    },
    faqs: [
      {
        q: "How do you improve ROAS without sacrificing order volume?",
        a: "We pair structured Meta Advantage+ and Google Shopping campaigns with continuous creative hook testing, product-bundle AOV optimization, and abandoned-cart WhatsApp recovery so your blended MER improves as spend scales.",
      },
      {
        q: "Do you also create the ad creatives and UGC videos for our products?",
        a: "Yes. Creative fatigue is the biggest bottleneck in e-commerce scaling, so our team plans and produces static offer cards, product demo reels, and creator UGC hooks tailored to your top SKUs.",
      },
      {
        q: "Can you help reduce COD RTO (Return to Origin) losses?",
        a: "Yes. We implement prepaid incentive nudges, automated WhatsApp order confirmations, and high-intent audience filtering to improve prepaid share and lower RTO rates.",
      },
      {
        q: "Which e-commerce platforms do you work with?",
        a: "We work extensively with Shopify, WooCommerce, custom React/Next.js storefronts, as well as Amazon and Flipkart marketplace ad accounts.",
      },
      {
        q: "Is our ad spend paid directly to Meta and Google?",
        a: "Yes, 100% of your media budget goes directly from your own ad account to Meta, Google, or marketplaces—giving you full billing transparency and ownership of all pixel data.",
      },
      {
        q: "How quickly can we launch or restructure our campaigns?",
        a: "After the initial store and tracking audit, new campaign structures, feed optimizations, and initial creative batches typically go live within 5 to 7 business days.",
      },
    ],
  },
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const service =
    servicesDatabase[slug] || servicesDatabase["ecommerce-marketing"];

  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    storeUrl: "",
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
            serviceSlug: slug || "ecommerce-marketing",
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
          storeUrl: "",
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
                  E-Commerce Growth Stack:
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
                    <th className="py-4 px-5 sm:px-6">Criteria / Growth Lever</th>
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
                Want to know where your store is losing revenue or ad efficiency?
              </p>
              <a
                href="#quote-form"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-xs font-medium shadow-md hover:opacity-95 transition no-underline"
              >
                <span>Request Free Store & ROAS Audit</span>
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
                Everything you need to know about scaling your D2C brand and e-commerce revenue.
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
                    Get Your E-Commerce Growth Quote
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Share your store details below — our D2C growth team will reach out within 24 hours.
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
                        Brand / Store Name
                      </label>
                      <input
                        type="text"
                        placeholder="Your D2C brand name"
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
                        placeholder="you@yourbrand.com"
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
                      Store URL / Category *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="https://yourstore.com (e.g. Skincare, Apparel, Food)"
                      value={formData.storeUrl}
                      onChange={(e) =>
                        setFormData({ ...formData, storeUrl: e.target.value })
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
                          <option key={idx} value={req} className="text-slate-900">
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
                          <option key={idx} value={pkg} className="text-slate-900">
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
                        : "Get My E-Commerce Plan"}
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