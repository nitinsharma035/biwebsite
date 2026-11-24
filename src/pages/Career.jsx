import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion"; 
import { Helmet, HelmetProvider } from "react-helmet-async";
import { ArrowUpRight, Plus, Minus, Briefcase, MapPin, Clock, Sparkles } from "lucide-react";
 

const itcStyle = { fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif" };

const AnimatedCounter = ({ value }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);

  useEffect(() => {
    const numericValue = parseInt(value.replace(/[^0-9]/g, ""), 10);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const duration = 1.5; 
          const end = numericValue;
          if (start === end) return;

          const totalMiliseconds = duration * 1000;
          const stepTime = Math.max(Math.floor(totalMiliseconds / end), 15);
          
          const timer = setInterval(() => {
            start += Math.ceil(end / 60); 
            if (start >= end) {
              clearInterval(timer);
              setCount(end);
            } else {
              setCount(start);
            }
          }, stepTime);

          observer.disconnect(); 
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={elementRef} className="text-3xl md:text-5xl font-normal text-[#003142] block tracking-tight">
      {count}
      {value.includes("+") && "+"}
      {value.includes("%") && "%"}
    </span>
  );
};

export default function CareerPage() {
  const [expandedJob, setExpandedJob] = useState("01");
  const [hoveredJobImg, setHoveredJobImg] = useState(null);

  const fadeInUp = {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 1 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
  };

  const openingsData = [
    {
      id: "01",
      role: "Performance Marketing Executive",
      dept: "MARKETING GROWTH",
      type: "Full-Time",
      loc: "On-Site",
      accent: "#0A95DC",
      previewImg: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
      applyUrl: "/jobs/performance-marketing-apply", 
      desc: "We're looking for a Performance Marketing Executive with 1.5–3 years of hands-on experience in managing Google Ads campaigns. You'll be responsible for planning, executing, optimizing, and scaling paid campaigns.",
      requirements: [
        "1.5–3 years of hands-on experience managing Google Ads campaigns.",
        "Strong expertise in Search, Display, Performance Max, YouTube, and Remarketing campaigns.",
        "Proficiency in GA4, Google Tag Manager (GTM), conversion tracking, and campaign analytics.",
        "Good understanding of keyword research, audience targeting, bidding strategies, and A/B testing.",
        "Ability to optimize campaigns based on CTR, CPC, CPA, ROAS, and conversion metrics."
      ]
    },
    {
      id: "02",
      role: "Sales Intern / Sales Executive",
      dept: "BUSINESS DEVELOPMENT",
      type: "Full-Time / Intern",
      loc: "On-Site",
      accent: "#830FBC",
      previewImg: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=800&auto=format&fit=crop",
      applyUrl: "/jobs/sales-executive-apply", 
      desc: "We're looking for a Sales Intern / Sales Executive with a passion for communication and relationship building. This role is ideal for freshers who are eager to learn, generate leads, and engage with potential clients.",
      requirements: [
        "Freshers are welcome to apply.",
        "Excellent verbal and written communication skills.",
        "Strong interpersonal, negotiation, and relationship-building abilities.",
        "Confident in handling client interactions via calls, emails, and meetings.",
        "Basic knowledge of MS Office, CRM tools, and lead management is a plus."
      ]
    },
    {
      id: "03",
      role: "Social Media & Content Marketing Executive",
      dept: "SOCIAL BRANDING",
      type: "Full-Time",
      loc: "On-Site",
      accent: "#0A95DC",
      previewImg: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=800&auto=format&fit=crop",
      applyUrl: "/jobs/social-media-apply", 
      desc: "We're looking for a Social Media & Content Marketing Executive who is creative, trend-aware, and passionate about digital storytelling. Perfect for freshers wanting to grow brand presence across digital channels.",
      requirements: [
        "Freshers are welcome to apply.",
        "Strong writing, editing, and communication skills.",
        "Basic understanding of social media platforms, content creation, and digital marketing.",
        "Creative mindset with an eye for trends, design, and audience engagement.",
        "Familiarity with Canva, ChatGPT, Meta Business Suite, or similar tools is a plus."
      ]
    },
    {
      id: "04",
      role: "Graphic Designer",
      dept: "CREATIVE EXPERIENCE",
      type: "Full-Time",
      loc: "On-Site",
      accent: "#830FBC",
      previewImg: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop",
      applyUrl: "/jobs/graphic-designer-apply", 
      desc: "We're looking for a Graphic Designer with 1–3 years of professional experience who can transform ideas into visually compelling designs for digital campaigns, social media, and branding materials.",
      requirements: [
        "1–3 years of experience in graphic design (agency or in-house).",
        "Strong proficiency in Adobe Photoshop, Illustrator, InDesign, and/or Canva.",
        "Good understanding of branding, typography, color theory, and layout design.",
        "Experience creating social media creatives, banners, ads, posters, and marketing collaterals.",
        "Portfolio showcasing previous design work is mandatory."
      ]
    }
  ];

  return (
    <HelmetProvider> 
      <div className="w-full bg-[#FAFBFD] flex flex-col min-h-screen select-none overflow-x-hidden relative font-avant" style={itcStyle}>
        <Helmet>
          <title>Careers & Opportunities | Being Ingenious</title>
          <meta
            name="description"
            content="Join Being Ingenious. Explore open opportunities across Performance Marketing, Sales, Social Media, and Graphic Design."
          />
          <meta property="og:title" content="Careers & Opportunities | Being Ingenious" />
          <meta
            property="og:description"
            content="Join a collaborative digital studio where visionary ideas and refined engineering shape brand futures."
          />
        </Helmet>

        {/* Ambient Gradient Flares */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-[10%] right-[-8%] w-[50vw] h-[50vw] bg-gradient-to-br from-[#0A95DC]/10 to-[#830FBC]/10 rounded-full blur-[140px] animate-[pulse_9s_infinite_alternate]" />
          <div className="absolute top-[55%] left-[-12%] w-[60vw] h-[60vw] bg-gradient-to-tr from-[#830FBC]/10 to-[#0A95DC]/10 rounded-full blur-[160px] animate-[pulse_11s_infinite_alternate]" />
          <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:28px_28px] opacity-35" />
        </div>
 

        {/* ================= HERO HEADER ================= */}
        <motion.header 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="w-full pt-36 sm:pt-40 md:pt-44 pb-16 px-6 md:px-16 max-w-7xl mx-auto text-center relative z-10"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 text-[11px] font-normal tracking-[0.25em] uppercase text-[#830FBC] shadow-sm mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#830FBC] animate-ping" />
            We Are Hiring
          </span>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-[#003142] uppercase leading-[1.03] max-w-5xl mx-auto">
            YOUR TALENT <br />
            <span className="text-[#0A95DC] font-normal">
              BELONGS HERE.
            </span>
          </h1>

          <p className="text-slate-500 text-xs sm:text-sm md:text-base max-w-xl mx-auto mt-6 leading-relaxed font-normal">
            Join a workplace where bold ideas, strategic creative execution, and limitless curiosity come together to shape next-gen digital experiences.
          </p>

          <div className="relative w-full max-w-5xl mx-auto mt-12 rounded-[2.2rem] overflow-hidden bg-slate-100 border border-slate-200 shadow-[0_20px_60px_rgba(0,0,0,0.04)] aspect-[16/8]">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80" 
              alt="Being Ingenious Culture"
              className="w-full h-full object-cover object-center filter saturate-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#003142]/40 via-transparent to-transparent pointer-events-none" />
          </div>
        </motion.header>

        {/* ================= STATS STRIP ================= */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-5xl mx-auto px-6 mb-24 grid grid-cols-2 md:grid-cols-4 gap-6 text-center relative z-10"
        >
          {[
            { label: "Global Talents", val: "24+" },
            { label: "Design Awards", val: "12" },
            { label: "Success Projects", val: "180+" },
            { label: "Studio Unity", val: "100%" }
          ].map((stat, sIdx) => (
            <div key={sIdx} className="bg-white/80 backdrop-blur-md border border-slate-200/80 p-6 sm:p-8 rounded-[1.8rem] shadow-sm">
              <AnimatedCounter value={stat.val} />
              <span className="text-xs uppercase text-slate-400 font-normal tracking-widest mt-2 block">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.section>

        {/* ================= CULTURE & EXTRAS ================= */}
        <section className="w-full max-w-7xl mx-auto px-6 sm:px-12 md:px-16 mb-28 relative z-10">
          <div className="w-full text-center mb-16 space-y-2">
            <span className="text-xs font-normal tracking-[0.25em] text-[#0A95DC] uppercase block">
              OUR CULTURE
            </span>
            <h2 className="text-3xl sm:text-5xl font-normal text-[#003142] uppercase tracking-tight">
              The Extras You Deserve
            </h2>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { 
                tag: "01",
                title: "Autonomous Freedom", 
                body: "No micromanagement loops. You own your layout strategies, design tokens, and core production pipelines with full creative ownership." 
              },
              { 
                tag: "02",
                title: "Cinematic Setup Hardware", 
                body: "High-spec Apple Silicon workstations, calibrated 4K displays, and top-tier licensed software kits designed for zero friction." 
              },
              { 
                tag: "03",
                title: "People-First Environment", 
                body: "Work in a supportive, transparent studio where individual perspectives are valued and collective milestones are celebrated openly." 
              }
            ].map((perk, pIdx) => (
              <motion.div 
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
                key={pIdx} 
                className="bg-white border border-slate-200/80 rounded-[2rem] p-8 sm:p-10 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden group flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <span className="text-xs font-mono font-normal tracking-widest text-[#830FBC]">
                    // {perk.tag}
                  </span>
                  <h3 className="text-xl font-normal text-[#003142] tracking-tight group-hover:text-[#0A95DC] transition-colors">
                    {perk.title}
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-normal">
                    {perk.body}
                  </p>
                </div>
                <div className="w-8 h-1 rounded-full bg-slate-100 group-hover:bg-[#0A95DC] transition-colors" />
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ================= OPEN OPPORTUNITIES SECTION ================= */}
        <section className="w-full max-w-7xl mx-auto px-6 sm:px-12 md:px-16 mb-36 relative z-10">
          <div className="w-full flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4 pb-6 border-b border-slate-200">
            <div className="text-left">
              <span className="text-xs font-normal tracking-[0.25em] text-[#830FBC] uppercase block mb-1">
                JOIN THE SQUAD
              </span>
              <h2 className="text-3xl sm:text-5xl font-normal text-[#003142] uppercase tracking-tight">
                Open Opportunities
              </h2>
            </div>
            <span className="text-xs tracking-[0.2em] uppercase text-slate-400 font-normal">
              {openingsData.length} Vacancies Available
            </span>
          </div>

          <div className="w-full flex flex-col lg:flex-row gap-10 relative items-start">
            
            {/* Left Accordion List */}
            <div className="flex-1 w-full flex flex-col gap-5 z-10">
              {openingsData.map((job) => {
                const isOpened = expandedJob === job.id;

                return (
                  <div 
                    key={job.id}
                    onMouseEnter={() => setHoveredJobImg(job.previewImg)}
                    className={`w-full bg-white border rounded-[2rem] transition-all duration-300 overflow-hidden ${
                      isOpened 
                        ? "border-[#0A95DC] shadow-[0_15px_40px_rgba(10,149,220,0.08)]" 
                        : "border-slate-200/80 hover:border-slate-300 shadow-sm"
                    }`}
                  >
                    {/* Header Item */}
                    <div 
                      onClick={() => setExpandedJob(isOpened ? null : job.id)}
                      className="w-full p-6 sm:p-8 flex items-center justify-between gap-6 cursor-pointer select-none"
                    >
                      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 flex-1">
                        <span 
                          style={{ color: job.accent }}
                          className="text-xs font-normal tracking-widest uppercase font-mono"
                        >
                          {job.dept}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-normal text-[#003142] tracking-tight">
                          {job.role}
                        </h3>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="hidden sm:inline-block px-3 py-1 bg-slate-50 text-slate-500 font-normal text-[11px] uppercase tracking-wider rounded-full border border-slate-200">
                          {job.type}
                        </span>
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-transform duration-300 ${
                          isOpened ? "bg-[#003142] text-white" : "bg-slate-50 text-slate-600 border border-slate-200"
                        }`}>
                          {isOpened ? <Minus size={15} /> : <Plus size={15} />}
                        </div>
                      </div>
                    </div>

                    {/* Expandable Details */}
                    <AnimatePresence initial={false}>
                      {isOpened && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: "easeInOut" }}
                        >
                          <div className="px-6 pb-8 md:px-8 md:pb-10 border-t border-slate-100 pt-6 flex flex-col gap-6 bg-[#FAFBFD]/60">
                            
                            <div className="flex flex-wrap gap-5 text-xs text-slate-400 font-normal">
                              <span className="flex items-center gap-1.5"><Briefcase size={13} /> {job.dept}</span>
                              <span className="flex items-center gap-1.5"><MapPin size={13} /> {job.loc}</span>
                              <span className="flex items-center gap-1.5"><Clock size={13} /> {job.type}</span>
                            </div>

                            <div className="max-w-3xl space-y-2">
                              <h4 className="text-xs font-normal uppercase tracking-widest text-slate-400">
                                Role Overview
                              </h4>
                              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                                {job.desc}
                              </p>
                            </div>

                            <div className="max-w-3xl space-y-2.5">
                              <h4 className="text-xs font-normal uppercase tracking-widest text-slate-400">
                                Requirements
                              </h4>
                              <ul className="flex flex-col gap-2">
                                {job.requirements.map((req, rIdx) => (
                                  <li key={rIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 font-normal">
                                    <span className="text-[#0A95DC] mt-0.5">•</span>
                                    <span>{req}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="pt-4 border-t border-slate-200/60 flex justify-end">
                              <a 
                                href={job.applyUrl} 
                                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#003142] text-white text-xs uppercase tracking-[0.2em] font-normal hover:bg-[#830FBC] transition-all duration-300 shadow-md no-underline"
                              >
                                <span>Apply For This Role</span>
                                <ArrowUpRight size={14} />
                              </a>
                            </div>

                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Right Sticky Preview Container */}
            <div className="hidden lg:block w-[340px] h-[460px] sticky top-36 overflow-hidden rounded-[2.5rem] bg-white border border-slate-200/90 shadow-[0_20px_50px_rgba(0,0,0,0.06)] p-2">
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden bg-slate-900">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={hoveredJobImg || "default-career"}
                    src={hoveredJobImg || "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"}
                    alt="Job Preview"
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#003142]/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[10px] uppercase font-normal tracking-[0.25em] text-white/80 block">
                    BEING INGENIOUS
                  </span>
                  <p className="text-sm font-normal text-white tracking-wide mt-1">
                    Design & Creative Studio
                  </p>
                </div>
              </div>
            </div>

          </div>
        </section>
 
      </div>
    </HelmetProvider> 
  );
}