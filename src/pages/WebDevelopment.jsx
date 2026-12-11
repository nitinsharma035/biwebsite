import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Compass,
  PenTool,
  Code2,
  Rocket,
  ShoppingBag,
  Building2,
  GraduationCap,
  HeartPulse,
  Briefcase,
  ShieldCheck,
  Zap,
} from "lucide-react";

const itcStyle = {
  fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif",
};

const servicesDatabase = {
  "web-development": {
    eyebrow: "CUSTOM WEB & E-COMMERCE DEVELOPMENT",
    title: "High-Converting Websites Built\nFor Speed, Scale & Growth",
    tagline:
      "We design and engineer blazing-fast, responsive, and SEO-ready websites, web apps, and e-commerce stores crafted to turn visitors into loyal customers.",
    ctaText: "Get Your Website Quote",
    processShowcase: {
      eyebrow: "HOW WE BUILD",
      title: "From Wireframe To High-Speed Launch",
      subtitle:
        "A transparent, conversion-focused engineering workflow built for modern brands.",
      steps: [
        {
          step: "01",
          title: "Discovery & Strategy",
          desc: "Competitor audit, user journey mapping, and conversion-focused sitemap planning.",
          icon: <Compass size={20} />,
        },
        {
          step: "02",
          title: "UI/UX & Prototyping",
          desc: "Mobile-first Figma designs crafted around your brand identity and clear CTAs.",
          icon: <PenTool size={20} />,
        },
        {
          step: "03",
          title: "Clean Code & Integrations",
          desc: "Frontend, backend, CRM webhooks, WhatsApp API, and payment gateway setup.",
          icon: <Code2 size={20} />,
        },
        {
          step: "04",
          title: "Speed QA & Launch",
          desc: "Core Web Vitals optimization, technical SEO schema, and zero-downtime deployment.",
          icon: <Rocket size={20} />,
        },
      ],
      techStack: [
        "React.js",
        "Next.js",
        "Tailwind CSS",
        "Node.js",
        "Shopify",
        "WordPress",
        "Framer Motion",
        "PHP & REST APIs",
      ],
    },
    stats: [
      { num: "150+", label: "Websites Launched" },
      { num: "99%", label: "PageSpeed & Core Web Vitals" },
      { num: "3x", label: "Average Conversion Lift" },
      { num: "24/7", label: "Security & Uptime Support" },
    ],
    offerings: {
      eyebrow: "OUR OFFERINGS",
      title: "We Offer Two Core Web Development Solutions",
      subtitle:
        "Choose between bespoke custom-coded web applications or rapid CMS & e-commerce storefronts tailored to your business goals.",
      cards: [
        {
          option: "OPTION 01",
          title: "Custom React & Full-Stack Web",
          desc: "Tailor-made, ultra-fast websites and web applications built with modern frameworks, custom animations, and CRM integrations.",
          features: [
            "Custom UI/UX design in Figma & React / Next.js",
            "Interactive GSAP & Framer Motion animations",
            "Custom API, CRM, WhatsApp & webhook integrations",
            "Technical SEO, schema markup & 95+ speed score",
            "Scalable architecture with zero template bloat",
          ],
          cta: "Explore Custom Development",
        },
        {
          option: "OPTION 02",
          title: "E-Commerce & CMS Websites",
          desc: "Conversion-optimized Shopify, WordPress, and Webflow stores engineered for quick launch and effortless content management.",
          features: [
            "High-converting product & checkout flows",
            "Payment gateway, shipping & inventory setup",
            "Easy drag-and-drop admin panel for your team",
            "Mobile-first responsive design across all devices",
            "Built-in analytics, Meta Pixel & Google Ads tracking",
          ],
          cta: "Explore E-Commerce & CMS",
        },
      ],
    },
    comparison: {
      eyebrow: "COMPARE OPTIONS",
      title: "Custom Web Development Vs CMS / Shopify",
      subtitle:
        "Not sure which tech stack fits your business stage? Here is a quick breakdown.",
      col1: "Custom Code (React / Full-Stack)",
      col2: "CMS / Shopify / WordPress",
      rows: [
        { feature: "Mobile-first responsive & SEO-ready", col1: true, col2: true },
        { feature: "Bespoke UI/UX & scroll animations", col1: true, col2: "Limited" },
        { feature: "Rapid launch in 7–14 days", col1: "Limited", col2: true },
        { feature: "Custom CRM, portals & complex workflows", col1: true, col2: "Limited" },
        { feature: "Easy non-technical content editing", col1: "Optional", col2: true },
        { feature: "Peak Core Web Vitals & load speed", col1: true, col2: true },
      ],
    },
    industries: {
      eyebrow: "WHO IT'S FOR",
      title: "Built For Brands That Want A Stronger Digital Presence",
      subtitle:
        "From high-growth D2C stores to enterprise B2B portals, our engineering adapts to your niche.",
      items: [
        {
          title: "D2C & E-Commerce Brands",
          desc: "Fast-loading storefronts, custom product configurators, and friction-free checkouts.",
          icon: <ShoppingBag size={18} />,
          image:
            "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Real Estate & Construction",
          desc: "Interactive project showcases, floor-plan galleries, and instant CRM lead capture.",
          icon: <Building2 size={18} />,
          image:
            "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "SaaS & Tech Startups",
          desc: "Modern product websites, interactive demos, and high-converting waitlist funnels.",
          icon: <Rocket size={18} />,
          image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Healthcare & Clinics",
          desc: "Trust-focused medical websites with appointment booking and patient portals.",
          icon: <HeartPulse size={18} />,
          image:
            "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Education & EdTech",
          desc: "Course catalogs, student registration portals, and counsellor inquiry funnels.",
          icon: <GraduationCap size={18} />,
          image:
            "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "B2B & Corporate Enterprises",
          desc: "Authority-building corporate websites, case study hubs, and multi-region portals.",
          icon: <Briefcase size={18} />,
          image:
            "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=500&q=80",
        },
      ],
    },
    formOptions: {
      eyebrow: "START YOUR PROJECT",
      heading: "Let’s Build A Website That Grows Your Revenue",
      subheading:
        "Tell us about your goals. Our web architects will send a tailored roadmap, timeline, and transparent quote within 24 hours.",
      highlights: [
        {
          title: "Free Wireframe & UX Audit",
          desc: "Get a structured sitemap and conversion blueprint before writing a single line of code.",
          icon: <Zap size={17} />,
        },
        {
          title: "95+ Speed & SEO Architecture",
          desc: "Clean semantic markup, schema tags, and Core Web Vitals optimization built in.",
          icon: <Rocket size={17} />,
        },
        {
          title: "100% Source Code Ownership",
          desc: "Full repository, hosting, and design asset handover with zero vendor lock-in.",
          icon: <ShieldCheck size={17} />,
        },
      ],
      requirements: [
        "Custom Website Design & Development",
        "E-Commerce Store (Shopify / Custom)",
        "High-Converting Landing Page",
        "Website Redesign & Speed Optimization",
        "Custom Web App / CRM Integration",
      ],
      packages: [
        "Landing Page / Starter Site (5–7 Pages)",
        "Business Growth Website (8–15 Pages + SEO)",
        "Full E-Commerce / Custom Web Application",
      ],
    },
    faqs: [
      {
        q: "How does your web development process work?",
        a: "We follow a 4-step workflow: Discovery & Wireframing, Custom UI/UX Design, Frontend & Backend Development with CRM/SEO setup, and thorough QA Testing before live deployment.",
      },
      {
        q: "How long does it take to build a website?",
        a: "High-converting landing pages take 5 to 7 business days, standard business or e-commerce websites take 2 to 3 weeks, and custom full-stack web applications take 4 to 6 weeks.",
      },
      {
        q: "Will my website be mobile-friendly and SEO-optimized?",
        a: "Yes. Every website is built mobile-first with clean semantic code, fast loading speeds, meta tags, schema markup, and Google Analytics / Pixel tracking ready out of the box.",
      },
      {
        q: "Can you integrate our CRM, WhatsApp, and payment gateways?",
        a: "Absolutely. We regularly integrate TeleCRM, Zoho, HubSpot, Google Sheets webhooks, Razorpay/Stripe, and instant WhatsApp lead routing.",
      },
      {
        q: "Do we get full ownership of the source code and domain?",
        a: "Yes, once the project is completed, you get 100% ownership of all design files, source code, repositories, and hosting credentials.",
      },
      {
        q: "Do you provide post-launch maintenance and support?",
        a: "Yes, every project includes free post-launch technical support, and we also offer ongoing maintenance plans for updates, backups, and security monitoring.",
      },
    ],
  },
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const service =
    servicesDatabase[slug] || servicesDatabase["web-development"];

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
            serviceSlug: slug || "web-development",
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
                  Core Technologies We Use:
                </span>
                <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2">
                  {service.processShowcase.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 rounded-full bg-slate-100/80 text-slate-700 text-xs font-medium border border-slate-200/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section> 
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
                    <th className="py-4 px-5 sm:px-6">Criteria / Feature</th>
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
                Still confused which tech stack suits your brand?
              </p>
              <a
                href="#quote-form"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-xs font-medium shadow-md hover:opacity-95 transition no-underline"
              >
                <span>Talk To Our Tech Team</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </section> 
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
                Everything you need to know about our web design and development workflow.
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
                    Request Your Custom Quote
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Fill in your project details below — no obligation, 100% confidential.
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
                        Company Name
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
                      placeholder="e.g. D2C E-Commerce, Real Estate, SaaS, Healthcare"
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
                      {isSubmitting ? "Submitting Request..." : "Get My Website Quote"}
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
