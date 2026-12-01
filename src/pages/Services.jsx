import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  Sparkles,
  Code2,
  Lightbulb,
  Target,
  Video,
  TrendingUp,
  ShoppingCart,
} from "lucide-react";

const itcFontFamily = {
  fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif",
};

const servicesData = [
  {
    id: 1,
    slug: "ugc-ai-content",
    title: "UCG & AI Content",
    description:
      "Designing intuitive, responsive, and visually engaging digital interfaces crafted for optimal user experience.",
    video: "new-images/ugc.mp4",
  },
  {
    id: 2,
    slug: "web-development",
    title: "Web Design & Development",
    description:
      "Building scalable, high-performance modern web applications with cutting-edge front-end and back-end stacks.",
    video: "new-images/web-development.mp4",
  },
  {
    id: 3,
    slug: "branding-communication",
    title: "Branding & Communication",
    description:
      "Creating memorable logos, distinctive design languages, visual systems, and timeless digital identities.",
    video: "new-images/brand-identity.mp4",
  },
  {
    id: 4,
    slug: "lead-genration",
    title: "Lead Genration",
    description:
      "Crafting high-impact motion graphics, interactive 3D WebGL shaders, visual storytelling, and micro-interactions.",
    video: "new-images/LEADS_COMP.mp4",
  },
  {
    id: 5,
    slug: "podcasr-video-production",
    title: "Podcast & Video Production",
    description:
      "Developing cross-platform native iOS and Android applications with silky-smooth micro-animations.",
    video: "new-images/PODCASTk.mp4",
  },
  {
    id: 6,
    slug: "seo-digital-marketing",
    title: "SEO, AEO & GEO",
    description:
      "Driving qualified organic traffic, data-driven CRO strategies, and elevating your search ranking visibility.",
    video: "new-images/SEIO_COMP.mp4",
  },
  {
    id: 7,
    slug: "eommarce-marketing",
    title: "Ecommarce marketing",
    description:
      "Integrating smart LLMs, custom machine learning workflows, and automated pipeline solutions.",
    video: "new-images/E-COMMERCECOMP.mp4",
  },
];

const serviceMeta = {
  1: { icon: <Sparkles size={26} />, accent: "#0A95DC" },
  2: { icon: <Code2 size={26} />, accent: "#830FBC" },
  3: { icon: <Lightbulb size={26} />, accent: "#0A95DC" },
  4: { icon: <Target size={26} />, accent: "#830FBC" },
  5: { icon: <Video size={26} />, accent: "#0A95DC" },
  6: { icon: <TrendingUp size={26} />, accent: "#830FBC" },
  7: { icon: <ShoppingCart size={26} />, accent: "#0A95DC" },
};

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Our Services | Being Ingenious</title>
        <meta
          name="description"
          content="Explore our creative digital services including UGC & AI Content, Web Design & Development, Branding & Communication, Lead Generation, Podcast & Video Production, SEO, and E-commerce Marketing."
        />
        <meta property="og:title" content="Our Services | Being Ingenious" />
        <meta
          property="og:description"
          content="High-converting digital solutions crafted at the intersection of creative vision, performance engineering, and strategic execution."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://beingingenious.in/services" />
      </Helmet>

      <main
        style={itcFontFamily}
        className="w-full min-h-screen bg-[#FAFBFD] text-slate-900 font-avant selection:bg-[#830FBC]/20 overflow-x-hidden pt-20 sm:pt-24 md:pt-14"
      >
        <section className="relative w-full min-h-[45vh] sm:min-h-[55vh] md:min-h-[65vh] py-16 sm:py-24 md:py-28 px-6 sm:px-12 md:px-20 border-b border-slate-200/70 bg-white overflow-hidden flex items-center justify-center">
          <motion.div
            animate={{
              scale: [1, 1.25, 1],
              x: [0, 40, 0],
              y: [0, -30, 0],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-24 left-[10%] w-[500px] h-[500px] bg-[#0A95DC]/15 rounded-full blur-[140px] pointer-events-none z-0"
          />
          <motion.div
            animate={{
              scale: [1.2, 0.95, 1.2],
              x: [0, -30, 0],
              y: [0, 40, 0],
            }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-24 right-[10%] w-[550px] h-[550px] bg-[#830FBC]/15 rounded-full blur-[150px] pointer-events-none z-0"
          />
          <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:28px_28px] opacity-35 pointer-events-none z-0" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
            className="absolute -top-16 -left-16 sm:-left-8 w-44 sm:w-60 h-44 sm:h-60 opacity-[0.07] pointer-events-none z-0 text-[#003142]"
          >
            <svg viewBox="0 0 200 200" className="w-full h-full" fill="currentColor">
              {Array.from({ length: 36 }).map((_, i) => (
                <path
                  key={i}
                  d="M 100 100 Q 108 50 118 10 A 100 100 0 0 0 100 8 Z"
                  transform={`rotate(${i * 10} 100 100)`}
                />
              ))}
            </svg>
          </motion.div>

          <motion.div
            animate={{
              y: [-15, 15, -15],
              rotate: [0, 180, 360],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 right-6 sm:right-16 w-16 sm:w-24 h-16 sm:h-24 opacity-20 pointer-events-none z-0"
          >
            <svg viewBox="0 0 200 200" className="w-full h-full">
              <path
                d="M 100 0 Q 100 80 180 100 Q 100 100 100 200 Q 100 120 20 100 Q 100 100 100 0 Z"
                fill="none"
                stroke="#0A95DC"
                strokeWidth="4"
              />
              <circle cx="100" cy="100" r="10" fill="#830FBC" />
            </svg>
          </motion.div>

          <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center text-center space-y-6">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 border border-slate-200 shadow-sm text-[11px] font-bold tracking-[0.25em] uppercase text-[#830FBC]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#830FBC] animate-ping" />
              Capabilities & Scope
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-[#003142] uppercase leading-[1.03]"
            >
              SERVICES WE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0A95DC] via-[#0A95DC] to-[#0A95DC] font-normal">
                PROVIDE.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-slate-500 text-xs sm:text-sm md:text-base max-w-xl font-normal leading-relaxed"
            >
              High-converting digital solutions crafted at the intersection of creative vision, performance engineering, and strategic execution.
            </motion.p>
          </div>
        </section>

        <section className="relative w-full py-20 sm:py-28 px-6 sm:px-12 md:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
              {servicesData.map((item, idx) => {
                const { icon, accent } = serviceMeta[item.id] || {
                  icon: <Sparkles size={26} />,
                  accent: "#0A95DC",
                };
                const formattedId = String(item.id).padStart(2, "0");

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group relative rounded-[2rem] p-[2px] transition-all duration-500 hover:-translate-y-2 overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_45px_rgba(10,149,220,0.15)]"
                  >
                    <div className="absolute inset-0 rounded-[2rem] border border-slate-200 group-hover:opacity-0 transition-opacity duration-300 pointer-events-none" />
                    <div
                      className="absolute -inset-[150%] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none animate-[spin_3.5s_linear_infinite]"
                      style={{
                        background: `conic-gradient(from 0deg, transparent 0 300deg, ${accent} 330deg, #830FBC 360deg)`,
                      }}
                    />
                    <div className="relative z-10 w-full h-full rounded-[calc(2rem-2px)] bg-white p-6 sm:p-7 flex flex-col justify-between">
                      <div className="flex items-start justify-between w-full mb-6">
                        <div
                          style={{ perspective: "1000px" }}
                          className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center shadow-inner group-hover:border-slate-200 transition-colors"
                        >
                          <div
                            className="w-full h-full flex items-center justify-center transition-transform duration-700 ease-out transform-gpu group-hover:[transform:rotateY(180deg)]"
                            style={{
                              transformStyle: "preserve-3d",
                              color: accent,
                            }}
                          >
                            {icon}
                          </div>
                        </div>

                        <span className="text-sm sm:text-base font-normal tracking-widest text-slate-400 group-hover:text-[#003142] transition-colors duration-300">
                          {formattedId}
                        </span>
                      </div>

                      <div className="mb-6">
                        <Link
                          to={`/services/${item.slug}`}
                          className="block group/link no-underline focus:outline-none"
                        >
                          <h3 className="text-xl sm:text-[1.5rem] font-normal text-[#003142] tracking-normal whitespace-pre-line group-hover:text-[#0A95DC] transition-colors duration-300">
                            {item.title}
                          </h3>
                        </Link>
                      </div>

                      <div className="relative w-full aspect-[16/10] rounded-[1.4rem] overflow-hidden bg-slate-100 border border-slate-100">
                        <video
                          src={`/${item.video}`}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover object-center filter saturate-[1.05] group-hover:scale-[1.08] transition-transform duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}