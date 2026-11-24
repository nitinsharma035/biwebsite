import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  ArrowUpRight, 
  Check, 
  Layers, 
  Sparkles, 
  Terminal, 
  Compass, 
  Workflow, 
  BarChart3, 
  Plus, 
  Minus,
  ArrowRight
} from "lucide-react";

const itcStyle = { fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif" };

const servicesDatabase = {
  "social-media-marketing": {
    category: "Organic & Paid Growth",
    title: "Social Media\nMarketing",
    index: "01",
    accent: "#0A95DC",
    tagline: "High-velocity storytelling engineered to capture cultural relevance and scale conversions.",
    media: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1600&q=80",
    metrics: [
      { num: "5.4x", label: "Audience Multiplication" },
      { num: "8.2%", label: "Average Engagement Ratio" },
      { num: "38%", label: "Conversion Lift Rate" },
      { num: "12M+", label: "Organic Monthly Impressions" }
    ],
    deepDive: "We move brands away from noisy, generic content calendars toward algorithmic narrative dominance. Every piece of media is crafted with distinct typography, kinetic motion, and high-converting hooks.",
    tabs: [
      {
        id: "production",
        name: "Content Engine",
        headline: "High-Volume Studio Production",
        summary: "Kinetic short-form reels, typographic carousel decks, and spatial visual assets designed for high watch-time.",
        checklist: ["Scripting & Trend Interception", "Motion Graphic Overlays", "High-Resolution Render Pipelines", "Voice-Matched Copywriting"]
      },
      {
        id: "distribution",
        name: "Algorithmic Growth",
        headline: "Targeted Audience Clustering",
        summary: "Precision distribution frameworks across LinkedIn, Meta, and X that capture high-intent buyers.",
        checklist: ["Multi-Network Scheduling", "Active Daily Community Touchpoints", "Influencer Syndication Loops", "Real-Time Trend Optimization"]
      },
      {
        id: "analytics",
        name: "Performance & ROAS",
        headline: "Data-Backed Revenue Attribution",
        summary: "Clear attribution models that track follower growth directly to inbound revenue and pipeline conversion.",
        checklist: ["Meta Pixel & CAPI Tagging", "Bi-Weekly Strategy Reviews", "Audience Demographic Heatmaps", "Cohort Retention Metrics"]
      }
    ],
    executionPlan: [
      { phase: "01", title: "Cultural Audit", desc: "Deconstructing your competitor ecosystem, content gaps, and audience behavior patterns." },
      { phase: "02", title: "Visual Blueprint", desc: "Establishing custom type rules, motion guidelines, color balances, and narrative formats." },
      { phase: "03", title: "Velocity Sprint", desc: "Deploying high-frequency content batches, A/B testing formats, and analyzing initial response curves." },
      { phase: "04", title: "Scale & Optimize", desc: "Doubling down on winning formats while automating distribution and community interaction." }
    ],
    faqs: [
      { q: "How soon do we observe tangible audience traction?", a: "Baseline engagement shifts generally surface in the first 30 to 45 days, with mature lead acquisition pipelines solidifying by the second sprint." },
      { q: "Is content production handled end-to-end in-house?", a: "Yes. From copywriting and typography motion to video editing and channel scheduling, our studio manages the full lifecycle." },
      { q: "Can organic social sync directly with our paid ad budget?", a: "Yes. Top-performing organic formats are directly transitioned into high-performing paid ads for maximum return on spend." }
    ]
  },
  "full-stack-web-development": {
    category: "Architecture & Engineering",
    title: "Full-Stack Web\nDevelopment",
    index: "02",
    accent: "#830FBC",
    tagline: "Sub-second digital architectures built with modern React, Next.js, and headless CMS integrations.",
    media: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1600&q=80",
    metrics: [
      { num: "99/100", label: "Core Web Vitals Benchmark" },
      { num: "<0.8s", label: "Global Page Load Speed" },
      { num: "99.99%", label: "Edge Infrastructure Uptime" },
      { num: "0ms", label: "Cumulative Layout Shift (CLS)" }
    ],
    deepDive: "We build digital platforms that combine high aesthetic rigor with enterprise stability. No generic page builders or bloated libraries; every line of code is purpose-engineered for speed, security, and scalability.",
    tabs: [
      {
        id: "frontend",
        name: "Interactive Frontend",
        headline: "Fluid Motion & Responsive DOM",
        summary: "Hardware-accelerated animations, responsive typography scales, and seamless route transitions.",
        checklist: ["React & Next.js Ecosystems", "Tailwind CSS Token Systems", "Framer Motion Timeline Sequences", "Zero-Lag Mobile Touch Gestures"]
      },
      {
        id: "backend",
        name: "Headless Engine",
        headline: "Decoupled Scalable Pipelines",
        summary: "Modern API-first backends that give marketing teams total freedom while keeping the frontend blazing fast.",
        checklist: ["Sanity & Strapi Implementations", "Serverless Edge Functions", "Custom REST & GraphQL Endpoints", "Automated Asset Compression"]
      },
      {
        id: "threejs",
        name: "WebGL & 3D Shaders",
        headline: "Interactive Spatial Visuals",
        summary: "Immersive 3D scenes and procedural WebGL backgrounds running at a steady 60 frames per second.",
        checklist: ["Three.js Shader Programming", "Low-Poly Geometry Optimizations", "Scroll-Coupled 3D Transforms", "Cross-Platform Canvas Fallbacks"]
      }
    ],
    executionPlan: [
      { phase: "01", title: "System Architecture", desc: "Mapping component hierarchies, data schemas, API routes, and accessibility standards." },
      { phase: "02", title: "Design Engineering", desc: "Translating Figma design tokens into clean, modular React component libraries." },
      { phase: "03", title: "Motion & Integration", desc: "Hooking up headless data sources, Framer Motion timelines, and WebGL canvases." },
      { phase: "04", title: "Edge Deployment", desc: "Automated CI/CD build scripts, SSL configurations, caching headers, and global CDN delivery." }
    ],
    faqs: [
      { q: "Can our non-technical team easily modify page content?", a: "Yes. We configure headless content models with intuitive visual editors, allowing your team to update copy and media without touching code." },
      { q: "How do you guarantee top Core Web Vitals scores?", a: "Through automated image optimization, responsive source sets, minimal client-side bundle sizes, and strategic edge caching." },
      { q: "What does the typical build roadmap look like?", a: "Full-stack agency builds typically range between 4 to 8 weeks depending on custom motion requirements and integrations." }
    ]
  },
  "branding-and-identity": {
    category: "Strategic Design & Voice",
    title: "Branding And\nIdentity",
    index: "03",
    accent: "#830FBC",
    tagline: "Enduring visual languages and distinct typography systems that command market authority.",
    media: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80",
    metrics: [
      { num: "3.8x", label: "Brand Recall Multiplier" },
      { num: "100%", label: "Custom Vector Assets" },
      { num: "120+", label: "Brand System Guidelines" },
      { num: "Global", label: "Trademark Ready Assets" }
    ],
    deepDive: "A brand is far more than a decorative symbol. It is the definitive operating system for how your business looks, communicates, and converts across every physical and digital touchpoint.",
    tabs: [
      {
        id: "vector",
        name: "Logomarks & Marks",
        headline: "Adaptive Vector Architecture",
        summary: "Precision vector marks structured to scale gracefully from 16px favicons to high-impact outdoor billboards.",
        checklist: ["Primary & Secondary Logomarks", "Monogram & Sub-mark Variations", "Optical Kerning Calibrations", "Full Production Vector Exports"]
      },
      {
        id: "typography",
        name: "Type & Chromatics",
        headline: "Typographic Hierarchy & Palettes",
        summary: "Bespoke typographic frameworks paired with chromatic color tokens tested for web accessibility compliance.",
        checklist: ["Editorial Type Pairings", "Web Contrast Ratio Compliance", "Digital & Print Color Codes", "Custom Iconography Toolkits"]
      },
      {
        id: "guidelines",
        name: "Brand Playbook",
        headline: "Unified Design Governance",
        summary: "Comprehensive design books that keep internal teams, external agencies, and vendors completely aligned.",
        checklist: ["Logo Spacing & Misuse Rules", "Marketing Collateral Grid Layouts", "Verbal Tone & Voice Guide", "Presentation Pitch Templates"]
      }
    ],
    executionPlan: [
      { phase: "01", title: "Narrative Discovery", desc: "Analyzing category codes, positioning territory, and emotional brand resonance." },
      { phase: "02", title: "Visual Territory", desc: "Exploring distinct aesthetic directions via typography experiments, vector marks, and textures." },
      { phase: "03", title: "Refinement & Polish", desc: "Fine-tuning bezier paths, optical weight balances, color palettes, and accessibility tokens." },
      { phase: "04", title: "System Delivery", desc: "Assembling comprehensive brand manuals, digital asset libraries, and collateral toolkits." }
    ],
    faqs: [
      { q: "Do you supply all source and vector files?", a: "Yes. You receive clean, organized vectors (.SVG, .AI, .EPS, .PDF) along with compressed web formats (.WebP, .PNG)." },
      { q: "Can you modernize an existing legacy brand?", a: "Yes. We specialize in strategic brand evolutions that preserve your established equity while upgrading your market presence." },
      { q: "How many creative directions are explored?", a: "We build 2 to 3 distinct strategic visual paths, allowing us to align on the strongest trajectory before final refinement." }
    ]
  },
  "product-design-solutions": {
    category: "Interface & Experience",
    title: "Product Design\nSolutions",
    index: "04",
    accent: "#0A95DC",
    tagline: "Human-centered digital products engineered for effortless usability and frictionless task completion.",
    media: "https://images.unsplash.com/photo-1581291518655-9523c932dedb?auto=format&fit=crop&w=1600&q=80",
    metrics: [
      { num: "4.2x", label: "Task Completion Speed" },
      { num: "-60%", label: "User Onboarding Drop-off" },
      { num: "100%", label: "Tokenized Component System" },
      { num: "WCAG", label: "AAA Accessibility Standard" }
    ],
    deepDive: "We translate multi-layered workflows into clean, effortless user interfaces. By marrying behavioral psychology with modular design systems, we build software products that users love returning to every day.",
    tabs: [
      {
        id: "research",
        name: "Behavioral UX",
        headline: "Frictionless Information Paths",
        summary: "User journey mapping, cognitive load minimization, and intuitive interactive wireframes.",
        checklist: ["User Journey Archetypes", "Low-Fidelity Architecture Maps", "Cognitive Load Diagnostics", "Task Flow Streamlining"]
      },
      {
        id: "designsystem",
        name: "Design Systems",
        headline: "Scalable Figma Component Tokens",
        summary: "Modular UI components engineered with auto-layout and semantic variable tokens ready for code handoff.",
        checklist: ["Figma Component Libraries", "Dynamic Light/Dark Modes", "State Variant Matrices", "Engineered Token Handoffs"]
      },
      {
        id: "prototyping",
        name: "Prototypes & Testing",
        headline: "High-Fidelity Interaction Validation",
        summary: "Realistic clickable prototypes used to validate key decisions before a single line of backend code is written.",
        checklist: ["Micro-Interaction Choreography", "Clickable Flow Demonstrations", "Qualitative Usability Testing", "UX Friction Audits"]
      }
    ],
    executionPlan: [
      { phase: "01", title: "Problem Framing", desc: "Conducting user interviews, workflow audits, and mapping product boundaries." },
      { phase: "02", title: "Wireframe Layouts", desc: "Constructing low-fidelity interaction structures to validate information architecture." },
      { phase: "03", title: "Visual UI Craft", desc: "Applying visual design systems, micro-interactions, and typography hierarchy." },
      { phase: "04", title: "Handoff & Support", desc: "Delivering annotated design files, tokenized variables, and running design QA during coding." }
    ],
    faqs: [
      { q: "How do you ensure smooth developer handoff?", a: "We build components inside Figma using identical token variables, flex properties, and nomenclature as modern CSS frameworks." },
      { q: "Do you assist with testing on real users?", a: "Yes. We create interactive interactive prototypes and run guided testing sessions to uncover UX friction points." },
      { q: "Can you redesign only specific product modules?", a: "Yes. We frequently tackle high-friction areas like onboarding sequences, dashboard analytics, or checkout funnels." }
    ]
  },
  "ui-ux-design-systems": {
    category: "Design Architecture",
    title: "UI/UX & Design\nSystems",
    index: "05",
    accent: "#0A95DC",
    tagline: "Centralized design operating systems that accelerate product development velocity across entire teams.",
    media: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1600&q=80",
    metrics: [
      { num: "3x", label: "Dev Handoff Velocity" },
      { num: "100%", label: "Multi-Platform Consistency" },
      { num: "500+", label: "Verified UI Primitives" },
      { num: "Zero", label: "Visual Inconsistencies" }
    ],
    deepDive: "Fragmented UI codebases slow teams down and dilute brand trust. We build unified, token-based design systems that allow engineers and designers to assemble new features with instantaneous consistency.",
    tabs: [
      {
        id: "tokens",
        name: "Tokens & Foundations",
        headline: "Atomic Design Variables",
        summary: "Centralized definitions for colors, radii, shadows, spacing, and typography scales across web and mobile.",
        checklist: ["Semantic Color Tokens", "Modular Spacing Scales", "Fluid Typography Curves", "Component State Variables"]
      },
      {
        id: "components",
        name: "Component Library",
        headline: "Production-Grade UI Primitives",
        summary: "Battle-tested buttons, modals, dropdowns, data tables, and input fields built for accessible scale.",
        checklist: ["Keyboard Accessibility Navigation", "Responsive Breakpoint Variants", "Interactive Hover States", "Loading & Empty States"]
      },
      {
        id: "governance",
        name: "Docs & Governance",
        headline: "Team Adoption Documentation",
        summary: "Living documentation guides that establish clear contribution rules for expanding your design system.",
        checklist: ["Zeroheight / Notion Manuals", "Git Repository Handoff Rules", "Component Deprecation Rules", "Cross-Team Contribution Flows"]
      }
    ],
    executionPlan: [
      { phase: "01", title: "Interface Inventory", desc: "Auditing all existing product screens to catalog inconsistencies, duplicate components, and visual debt." },
      { phase: "02", title: "Atomic Primitives", desc: "Setting up root tokens for color contrast, typography scales, grid structures, and spacing." },
      { phase: "03", title: "Component Build", desc: "Crafting modular components with comprehensive state variations and interactive behaviors." },
      { phase: "04", title: "Rollout & Training", desc: "Conducting team training sessions, establishing governance rules, and deploying documentation." }
    ],
    faqs: [
      { q: "How do tokens link between Figma and React code?", a: "We set up automated token export pipelines (such as Style Dictionary or Tokens Studio) that keep Figma variables synchronized with Tailwind CSS." },
      { q: "Is this suitable for early-stage startups?", a: "Yes. Starting with an organized mini-system early prevents catastrophic design debt as your product scales." },
      { q: "Will this support multiple brand themes or dark mode?", a: "Yes. Semantic tokens are specifically structured to support one-click dark mode and multi-tenant brand skins." }
    ]
  },
  "performance-search-seo": {
    category: "Organic Visibility & Entities",
    title: "Performance &\nSearch SEO",
    index: "06",
    accent: "#830FBC",
    tagline: "Structured data architectures, entity crawling optimization, and performance-led organic dominance.",
    media: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
    metrics: [
      { num: "+180%", label: "Organic Impression Growth" },
      { num: "100/100", label: "Technical Health Score" },
      { num: "0.2s", label: "Server Response Time (TTFB)" },
      { num: "1st Page", label: "High-Intent Keyword Dominance" }
    ],
    deepDive: "Modern SEO is no longer about stuffing keywords; it is about semantic search understanding, speed benchmarks, and entity architecture. We engineer your web foundation so search engines recognize you as the undeniable category authority.",
    tabs: [
      {
        id: "schema",
        name: "Entity Schema",
        headline: "JSON-LD Knowledge Graphs",
        summary: "Deep structured schema markup that clearly explains your business products, services, and credentials to AI search engines.",
        checklist: ["Organization & Person Schema", "Product & Service Graph Trees", "FAQ & Breadcrumb Structured Tags", "Rich Snippet Optimization"]
      },
      {
        id: "technical",
        name: "Technical Crawling",
        headline: "Crawl Budget & Server Efficiency",
        summary: "Eliminating duplicate index paths, optimizing canonical hierarchies, and maintaining clean XML sitemaps.",
        checklist: ["Index Bloat Remediation", "Robots.txt & Canonical Audits", "404 & Redirect Chain Cleanup", "International Hreflang Tagging"]
      },
      {
        id: "speed",
        name: "Speed & Vitals",
        headline: "Sub-Second Delivery Metrics",
        summary: "Fine-tuning Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and asset priority delivery.",
        checklist: ["Next-Gen Image Format Serving", "Critical CSS Inlining", "Browser Caching Directives", "JavaScript Bundle Trimming"]
      }
    ],
    executionPlan: [
      { phase: "01", title: "Diagnostic Crawl", desc: "Running deep diagnostic crawls across your entire web architecture to identify technical bottlenecks." },
      { phase: "02", title: "Architecture Repair", desc: "Fixing crawl errors, structuring clean internal linking hierarchies, and optimizing canonical pathways." },
      { phase: "03", title: "Entity Schema Build", desc: "Injecting bespoke JSON-LD structured data trees to qualify your site for rich search snippets." },
      { phase: "04", title: "Performance Defense", desc: "Monitoring indexation trends, keyword visibility gains, and Core Web Vitals health." }
    ],
    faqs: [
      { q: "How is technical SEO different from content writing?", a: "Technical SEO ensures search engines can crawl, render, and understand your website effortlessly without indexation errors or speed penalties." },
      { q: "Will these changes require altering our website design?", a: "Rarely. Technical SEO takes place beneath the surface in semantic HTML tags, schema headers, server response times, and routing." },
      { q: "How do you track ongoing performance improvements?", a: "We monitor index coverage via Google Search Console and analytics pipelines, providing transparent organic attribution metrics." }
    ]
  }
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  // Fallback to social-media-marketing if slug not found
  const service = servicesDatabase[slug] || servicesDatabase["social-media-marketing"];

  return (
    <>
      <Helmet>
        <title>{`${service.title.replace("\n", " ")} | Services | Being Ingenious`}</title>
        <meta name="description" content={service.tagline} />
        <meta property="og:title" content={`${service.title.replace("\n", " ")} | Being Ingenious`} />
        <meta property="og:description" content={service.deepDive} />
      </Helmet>

      <main 
        style={itcStyle} 
        className="w-full min-h-screen bg-[#FAFBFD] text-slate-900 font-avant selection:bg-[#830FBC]/20 overflow-x-hidden pt-20 sm:pt-24 md:pt-14 "
      >
        {/* ================= 1. EDITORIAL HERO SECTION ================= */}
        <section className="relative w-full py-16 sm:py-20 md:py-24 px-6 sm:px-12 md:px-20 bg-white border-b border-slate-200/70 overflow-hidden">
          
          {/* Ambient Glow */}
          <div 
            className="absolute -top-32 left-1/3 w-[550px] h-[550px] rounded-full blur-[150px] pointer-events-none opacity-20"
            style={{ backgroundColor: service.accent }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:28px_28px] opacity-35 pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto space-y-8">
            
            {/* Top Navigation Row */}
            <div className="flex items-center justify-between">
              <Link 
                to="/services" 
                className="inline-flex items-center gap-2 text-xs font-normal uppercase tracking-[0.2em] text-slate-400 hover:text-[#003142] transition-colors group no-underline"
              >
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                <span>Back to Services</span>
              </Link>

              <span className="text-xs font-mono font-normal tracking-widest text-slate-400">
                DISCIPLINE // {service.index}
              </span>
            </div>

            {/* Main Headline & Action Bar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-4 text-left">
                <span 
                  style={{ color: service.accent }}
                  className="text-xs font-normal tracking-[0.25em] uppercase font-mono block"
                >
                  {service.category}
                </span>

                <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight text-[#003142] uppercase leading-[1.05] whitespace-pre-line">
                  {service.title}
                </h1>
              </div>

              <div className="lg:col-span-4 text-left lg:text-right">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#003142] text-white text-xs uppercase tracking-[0.2em] font-normal hover:bg-[#830FBC] transition-all duration-300 shadow-lg active:scale-95 no-underline"
                >
                  <span>Commission Project</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* Tagline */}
            <p className="text-slate-500 text-sm sm:text-base md:text-lg max-w-3xl leading-relaxed font-normal pt-2">
              {service.tagline}
            </p>

          </div>
        </section>

        {/* ================= 2. CINEMATIC MEDIA STRIP ================= */}
        <section className="relative w-full px-6 sm:px-12 md:px-20 -mt-8 sm:-mt-12 z-20">
          <div className="max-w-7xl mx-auto">
            <div className="relative w-full aspect-[16/7] rounded-[2rem] sm:rounded-[2.8rem] overflow-hidden bg-slate-900 border-[6px] border-white shadow-[0_25px_60px_rgba(0,0,0,0.06)]">
              <img 
                src={service.media} 
                alt={service.title.replace("\n", " ")} 
                className="w-full h-full object-cover object-center filter saturate-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#003142]/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </section>

        {/* ================= 3. STATISTICAL BENCHMARKS ================= */}
        <section className="relative w-full py-16 sm:py-24 px-6 sm:px-12 md:px-20 max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {service.metrics.map((item, idx) => (
              <div 
                key={idx}
                className="p-6 sm:p-8 rounded-[1.8rem] bg-white border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-3"
              >
                <span className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#003142]">
                  {item.num}
                </span>
                <span className="text-xs text-slate-400 font-normal uppercase tracking-widest leading-relaxed">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ================= 4. TABBED CAPABILITY MATRIX ================= */}
        <section className="relative w-full py-20 sm:py-28 px-6 sm:px-12 md:px-20 border-y border-slate-200/70 bg-white">
          <div className="max-w-7xl mx-auto space-y-12">
            
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <span className="text-xs font-normal tracking-[0.25em] text-[#0A95DC] uppercase block mb-1">
                  DELIVERY MODULES
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-[#003142] tracking-tight">
                  Scope & Focus Areas
                </h2>
              </div>
              <span className="text-xs tracking-[0.2em] uppercase text-slate-400 font-normal">
                Click Tab To Explore Deliverables
              </span>
            </div>

            {/* Dynamic Tab Switcher */}
            <div className="flex flex-wrap gap-2.5">
              {service.tabs.map((tab, idx) => {
                const isActive = activeTabIdx === idx;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTabIdx(idx)}
                    className={`px-6 py-3 rounded-full text-xs font-normal tracking-wider uppercase transition-all duration-300 ${
                      isActive
                        ? "bg-[#003142] text-white shadow-md"
                        : "bg-[#FAFBFD] border border-slate-200 text-slate-600 hover:text-[#003142] hover:border-slate-300"
                    }`}
                  >
                    {tab.name}
                  </button>
                );
              })}
            </div>

            {/* Active Tab Panel */}
            <div className="rounded-[2.2rem] bg-[#FAFBFD] border border-slate-200/90 p-8 sm:p-12 md:p-14">
              <AnimatePresence mode="wait">
                <motion.div
                  key={service.tabs[activeTabIdx].id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
                >
                  <div className="lg:col-span-6 space-y-4">
                    <span 
                      style={{ color: service.accent }}
                      className="text-xs font-normal tracking-[0.2em] uppercase font-mono block"
                    >
                      // {service.tabs[activeTabIdx].name}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-normal text-[#003142] tracking-tight">
                      {service.tabs[activeTabIdx].headline}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                      {service.tabs[activeTabIdx].summary}
                    </p>
                  </div>

                  <div className="lg:col-span-6 space-y-3 pt-2 lg:pt-0">
                    <span className="text-[11px] font-normal uppercase tracking-widest text-slate-400 block mb-2">
                      Included Outputs & Standards
                    </span>
                    <div className="space-y-2.5">
                      {service.tabs[activeTabIdx].checklist.map((item, cIdx) => (
                        <div key={cIdx} className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/70 shadow-2xs">
                          <Check size={16} className="text-[#0A95DC] shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-sm text-slate-700 font-normal">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </section>

        {/* ================= 5. 4-PHASE EXECUTION ENGINE ================= */}
        <section className="relative w-full py-20 sm:py-28 px-6 sm:px-12 md:px-20 max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-normal tracking-[0.25em] text-[#830FBC] uppercase">
              DELIVERY ENGINE
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-[#003142] tracking-tight">
              Our 4-Phase Roadmap
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.executionPlan.map((step, idx) => (
              <div 
                key={idx}
                className="p-8 rounded-[2rem] bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between space-y-8 hover:border-slate-300 transition-colors"
              >
                <div className="space-y-4">
                  <span className="text-xs font-mono font-normal tracking-widest text-[#0A95DC] block">
                    PHASE {step.phase}
                  </span>
                  <h3 className="text-xl font-normal text-[#003142] tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-normal leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                <div className="w-8 h-1 rounded-full bg-slate-100" />
              </div>
            ))}
          </div>
        </section> 
       {/* ================= 6. FREQUENTLY ADDRESSED INQUIRIES ================= */}
<section className="relative w-full py-20 sm:py-28 px-6 sm:px-12 md:px-20 border-t border-slate-200/70 bg-white">
  <div className="max-w-4xl mx-auto space-y-12">
    
    <div className="text-center space-y-2">
      <span className="text-xs font-normal tracking-[0.25em] text-[#830FBC] uppercase">
        CLARITY & TIMELINES
      </span>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-[#003142] tracking-tight">
        Frequently Addressed Inquiries
      </h2>
    </div>

    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {service.faqs.map((faq, fIdx) => {
        const isOpen = openFaqIdx === fIdx;
        return (
          <div 
            key={fIdx}
            className="py-6 sm:py-8 cursor-pointer select-none"
            onClick={() => setOpenFaqIdx(isOpen ? -1 : fIdx)}
          >
            <div className="flex items-center justify-between gap-6">
              <h3 className="text-base sm:text-lg font-normal text-[#003142] tracking-tight">
                {faq.q}
              </h3>
              <div className={`w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center shrink-0 transition-colors duration-200 ${
                isOpen ? "bg-[#003142] text-white border-[#003142]" : "bg-slate-50 text-slate-600"
              }`}>
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                >
                  {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                </motion.div>
              </div>
            </div>

            {/* Smooth Non-Glitch Accordion Container */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ 
                    height: "auto", 
                    opacity: 1,
                    transition: {
                      height: { duration: 0.35, ease: [0.04, 0.62, 0.23, 0.98] },
                      opacity: { duration: 0.25, delay: 0.1 }
                    }
                  }}
                  exit={{ 
                    height: 0, 
                    opacity: 0,
                    transition: {
                      height: { duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] },
                      opacity: { duration: 0.2 }
                    }
                  }}
                  className="overflow-hidden"
                >
                  <p className="text-xs sm:text-sm text-slate-500 font-normal leading-relaxed pt-4 pb-1 max-w-3xl">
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

      </main>
    </>
  );
}