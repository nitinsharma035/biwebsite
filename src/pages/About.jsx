import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  FileText,
  Calendar,
  Users,
  Trophy
} from "lucide-react";
import LogoSlider from "../components/LogoSlider";
import Valuesection from "../components/Valuesection"; 
const itcFontFamily = { fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif" };
/* ================= COUNTER ANIMATION COMPONENT ================= */
const StatCounter = ({ targetString, duration = 1600 }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const isInView = useInView(elementRef, { once: true, amount: 0.3 });

  const targetNumber = parseInt(targetString.replace(/[^0-9]/g, ""), 10) || 0;
  const suffix = targetString.replace(/[0-9]/g, "");

  useEffect(() => {
    if (!isInView) return;

    let startTime = null;

    const animateCounter = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const progressRatio = Math.min(progress / duration, 1);
      const easeOutProgress = 1 - Math.pow(1 - progressRatio, 3);

      setCount(Math.floor(easeOutProgress * targetNumber));

      if (progress < duration) {
        requestAnimationFrame(animateCounter);
      } else {
        setCount(targetNumber);
      }
    };

    requestAnimationFrame(animateCounter);
  }, [isInView, targetNumber, duration]);

  return (
    <span ref={elementRef} className="tabular-nums">
      {count}{suffix}
    </span>
  );
};

const introStats = [
  {
    id: 1,
    value: "150+",
    label: "Projects Delivered",
    icon: <FileText size={20} className="text-[#830FBC]" />,
    bg: "bg-[#faf5ff]",
    border: "border-purple-100/80",
    valColor: "text-[#830FBC]",
    iconBg: "bg-purple-100/60",
  },
  {
    id: 2,
    value: "13+",
    label: "Years of Experience",
    icon: <Calendar size={20} className="text-[#0A95DC]" />,
    bg: "bg-[#f0f9ff]",
    border: "border-sky-100/80",
    valColor: "text-[#0A95DC]",
    iconBg: "bg-sky-100/60",
  },
  {
    id: 3,
    value: "40+",
    label: "Brands Empowered",
    icon: <Users size={20} className="text-[#0A95DC]" />,
    bg: "bg-[#f0f9ff]",
    border: "border-sky-100/80",
    valColor: "text-[#0A95DC]",
    iconBg: "bg-sky-100/60",
  },
  {
    id: 4,
    value: "25+",
    label: "Awards & Recognition",
    icon: <Trophy size={20} className="text-[#830FBC]" />,
    bg: "bg-[#faf5ff]",
    border: "border-purple-100/80",
    valColor: "text-[#830FBC]",
    iconBg: "bg-purple-100/60",
  },
];

const teamMembers = [
  {
    name: "Alex Rivera",
    role: "Lead Software Architect",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop"
  },
  {
    name: "Sarah Chen",
    role: "Head of UI/UX Engineering",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop"
  },
  {
    name: "Marcus Brody",
    role: "Senior Full Stack Dev",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop"
  },
  {
    name: "Elena Rostova",
    role: "DevOps & Cloud Expert",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600&auto=format&fit=crop"
  },
  {
    name: "Daniel Vance",
    role: "Creative Director",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop"
  }
];

const TeamCard = ({ member }) => {
  return (
    <div
      style={itcFontFamily}
      className="w-[240px] sm:w-[270px] lg:w-[280px] flex-shrink-0 group flex flex-col relative select-none cursor-pointer p-4"
    >
      <div
        style={{ perspective: "1200px" }}
        className="w-full aspect-[4/6] relative mb-5 pb-3"
      >
        <div
          className="w-full h-full relative overflow-hidden bg-slate-100 transition-all duration-500 ease-out origin-center rounded-[1.5rem]"
          style={{
            transform: "rotateY(-39deg) skewY(3deg) scale(0.96)",
            transformStyle: "preserve-3d",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "rotateY(0deg) skewY(0deg) scale(1.04)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "rotateY(-25deg) skewY(3deg) scale(0.96)";
          }}
        >
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover object-top filter grayscale-[20%] contrast-[1.05] group-hover:grayscale-0 transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-white/10 group-hover:opacity-0 transition-opacity duration-400 pointer-events-none" />
        </div>
      </div>

      <div className="pl-1 flex flex-col text-left">
        <h4 className="text-sm sm:text-base font-bold text-[#003142] uppercase tracking-wider group-hover:text-[#0A95DC] transition-colors duration-300">
          {member.name}
        </h4>
        <p className="text-[11px] font-normal text-gray-400 tracking-wider uppercase mt-1">
          {member.role}
        </p>
      </div>
    </div>
  );
};

export default function About() {
  const scrollContainerRef = useRef(null);

  const handleScroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 320;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <Helmet>
        <title>About Us | Being Ingenious</title>
        <meta
          name="description"
          content="Explore our extensive digital marketing capabilities, creative team, and values."
        />
        <meta property="og:title" content="About Us | Being Ingenious" />
      </Helmet>
      <main
        style={itcFontFamily}
        className="w-full min-h-screen bg-[#FAFBFD] text-black overflow-x-hidden font-avant selection:bg-[#830FBC]/20 selection:text-black"
      >
        {/* ================= HERO SECTION ================= */}
        <section className="w-full h-[65vh] md:h-[75vh] pt-48 pb-32 px-6 md:px-12 lg:px-20 relative overflow-hidden flex flex-col items-center justify-center text-center">
          {/* Responsive Picture Tag */}
          <picture className="absolute inset-0 w-full h-full z-0 pointer-events-none opacity-40">
            {/* Desktop Image (768px aur usse upar) */}
            <source
              media="(min-width: 768px)"
              srcSet="new-images/bi-team.webp"
            />
            {/* Mobile Image (Default Fallback) */}
            <img
              src="new-images/bi-team.webp"
              alt="Hero Background"
              className="w-full h-full object-cover"
            />
          </picture>

          <motion.div
            animate={{ y: [0, -20, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[-40%] left-[-15%] w-[600px] h-[600px] bg-[#0A95DC]/15 rounded-full blur-[140px] pointer-events-none z-0"
          />
          <motion.div
            animate={{ y: [0, 20, 0], scale: [1, 0.92, 1] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[-40%] right-[-15%] w-[600px] h-[600px] bg-[#830FBC]/15 rounded-full blur-[140px] pointer-events-none z-0"
          />

          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.25, 1, 0.5, 1] }}
            className="relative z-10 flex flex-col items-center space-y-5"
          >
            <motion.h1
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-4xl sm:text-6xl md:text-7xl font-normal uppercase tracking-wide text-black drop-shadow-[0_4px_12px_rgba(0,0,0,0.1)] text-center"
            >
              About Our Agency
            </motion.h1>
            <nav className="flex items-center justify-center gap-2.5 text-xs sm:text-sm font-normal uppercase tracking-widest text-[#830FBC]">
              <Link to="/" className="hover:text-[#0A95DC] transition-colors duration-300">
                Home
              </Link>
              <ChevronRight size={14} className="text-[#830FBC]" />
              <span className="text-black font-normal">About Us</span>
            </nav>
          </motion.div>
        </section>
        <section
          style={{ fontFamily: "'ITC Avant Garde Gothic', sans-serif" }}
          className="relative w-full py-10 sm:py-12 bg-white border-y border-slate-100 overflow-hidden font-avant"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-purple-200/40 via-sky-100/30 to-transparent rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-indigo-100/40 via-purple-100/20 to-transparent rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 w-full max-w-[1920px] mx-auto px-6 sm:px-12 md:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-12 items-center">
              <div className="lg:col-span-4 flex flex-col justify-between space-y-8 items-center text-center lg:items-start lg:text-left">
                <div className="space-y-4 flex flex-col items-center lg:items-start">
                  <div className="flex items-center justify-center lg:justify-start gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#830FBC]" />
                    <span className="text-[11px] font-bold tracking-[0.25em] text-slate-500 uppercase">
                      WHO WE ARE
                    </span>
                  </div>

                  <h2 className="text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight leading-[1.02] text-[#003142]">
                    FROM <br className="hidden lg:block" />
                    <span className="text-blue-500 font-normal">
                      IDEAS
                    </span> <br />
                    TO <br className="hidden lg:block" />
                    <span className="text-blue-500 font-normal">
                      IMPACT.
                    </span>
                  </h2>

                  <div className="w-16 h-1 rounded-full bg-gradient-to-r from-[#0A95DC] to-[#830FBC] mt-4" />
                </div>

                <p className="text-[10px] sm:text-[11px] tracking-[0.25em] text-slate-400 uppercase font-semibold">
                  STRATEGY &nbsp;|&nbsp; DESIGN &nbsp;|&nbsp; DIGITAL &nbsp;|&nbsp; GROWTH
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col justify-center space-y-6 lg:border-l lg:border-slate-200/80 lg:pl-10 xl:pl-12 text-center lg:text-left items-center lg:items-start">
                <h3 className="text-xl sm:text-2xl md:text-[25px] font-normal text-slate-900 leading-snug tracking-tight">
                  We're a full-service creative agency helping businesses grow through strategic thinking, compelling design and meaningful digital experiences.
                </h3>

                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-normal">
                  Being ingenious is not just a tagline for us — it's how we work. We partner with ambitious brands to create ideas that connect, engage and deliver real results.
                </p>

                <div className="w-16 h-1 rounded-full bg-gradient-to-r from-[#830FBC] to-[#0A95DC] pt-0.5" />
              </div>
              <div className="lg:col-span-4 grid grid-cols-2 gap-4 sm:gap-5">
                {introStats.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -4, transition: { duration: 0.25 } }}
                    className={`p-6 sm:p-7 rounded-2xl ${item.bg} border ${item.border} flex flex-col items-center text-center justify-between min-h-[160px] sm:min-h-[175px] shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-shadow duration-300 hover:shadow-md`}
                  >
                    <div className={`w-11 h-11 rounded-xl ${item.iconBg} flex items-center justify-center mb-3 shadow-inner`}>
                      {item.icon}
                    </div>

                    <div className="space-y-1">
                      <span className={`text-2xl sm:text-3xl font-bold tracking-tight ${item.valColor}`}>
                        <StatCounter targetString={item.value} />
                      </span>
                      <p className="text-[11px] sm:text-xs text-slate-500 font-normal leading-tight">
                        {item.label}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* ================= FOUNDER ARCH SECTION ================= */}
        <section
          style={{ fontFamily: "'ITC Avant Garde Gothic', sans-serif" }}
          className="relative w-full py-10 sm:py-16 bg-white border-t border-slate-100 overflow-hidden font-avant"
        >
          <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
                x: [0, 20, 0],
                y: [0, -20, 0],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -top-20 left-[10%] w-[550px] h-[550px] bg-gradient-to-tr from-[#0A95DC]/10 via-[#830FBC]/10 to-transparent blur-[140px] rounded-full"
            />
          </div>

          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 md:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 30 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 w-[270px] sm:w-[320px] md:w-[350px] aspect-[5/6.4] rounded-[2rem] overflow-hidden bg-slate-900 shadow-[0_25px_60px_rgba(15,23,42,0.12)] border-[5px] border-white group"
                >
                  <img
                    src="new-images/manoj-kumar.jpeg"
                    alt="Founder Profile"
                    className="w-full h-full object-cover object-center filter saturate-[1.05] group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="w-[270px] sm:w-[320px] md:w-[350px] pt-4 flex flex-col items-center lg:items-start space-y-1 text-center lg:text-left"
                >
                  <div
                    style={{
                      fontFamily: "'Alex Brush', 'Allura', 'Mrs Saint Delafield', 'Cedarville Cursive', cursive",
                      letterSpacing: "0.04em",
                      fontWeight: 300
                    }}
                    className="text-3xl sm:text-4xl text-slate-600 select-none transform -rotate-3 py-1 opacity-90 filter drop-shadow-sm font-light pt-2"
                  >
                    Manoj Kumar
                  </div>

                  <p className="text-[10px] text-slate-400 uppercase tracking-[0.25em] font-medium">
                    Founder & Director
                  </p>
                </motion.div>
              </div>
              <div className="lg:col-span-7 space-y-6 lg:pl-2 text-center lg:text-left flex flex-col items-center lg:items-start">
                <div className="flex items-center justify-center lg:justify-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#830FBC]" />
                  <span className="text-[11px] font-bold tracking-[0.25em] text-slate-400 uppercase">
                    MEET OUR FOUNDER
                  </span>
                </div>

                <h2 className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#003142] leading-[1.08]">
                  A Visionary <br />
                  at <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0A95DC] to-[#0A95DC]">Heart.</span>
                </h2>

                <div className="space-y-5 text-slate-500 text-xs sm:text-sm md:text-[15px] leading-relaxed font-normal max-w-xl">
                  <p>
                    Founded in 2019, we set out to build more than an agency — we wanted to create a space where ideas, technology and human insight come together to shape brands that matter.
                  </p>
                  <p>
                    With 13+ years in the industry, I bring a blend of strategic thinking, hands-on experience and a deep belief in the power of creativity to transform businesses.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ================= PEOPLE / TEAM SECTION ================= */}
        <section className="w-full py-10 sm:py-12 bg-[#FAFBFD] border-t border-gray-100 relative z-10 overflow-hidden">
          <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-12 md:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-4 xl:col-span-4 space-y-4 pr-0 lg:pr-4 text-center lg:text-left flex flex-col items-center lg:items-start">
                <span className="inline-flex items-center justify-center lg:justify-start gap-2 text-xs font-bold tracking-widest text-[#830FBC] uppercase">
                  <span className="w-2 h-2 rounded-full bg-[#830FBC]" />
                  OUR PEOPLE
                </span>

                <h3 className="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-normal text-[#003142] tracking-tight leading-[1.05]">
                  A Team That Brings <br />Ideas to Life.
                </h3>

                <p className="text-gray-500 text-xs sm:text-sm font-normal max-w-md pt-2 leading-relaxed">
                  Strategists, designers, marketers, creators and problem-solvers — we're a diverse team united by a shared purpose: to build brands that make a difference.
                </p>

                <div className="pt-4 flex items-center justify-center lg:justify-start gap-4">

                  <div className="flex gap-2.5">
                    <button
                      onClick={() => handleScroll("left")}
                      className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-700 hover:bg-[#0A95DC] hover:text-white hover:border-[#0A95DC] transition-all shadow-sm active:scale-95"
                      aria-label="Scroll left"
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <button
                      onClick={() => handleScroll("right")}
                      className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-700 hover:bg-[#0A95DC] hover:text-white hover:border-[#0A95DC] transition-all shadow-sm active:scale-95"
                      aria-label="Scroll right"
                    >
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-8 xl:col-span-8 overflow-hidden relative">
                <div
                  ref={scrollContainerRef}
                  className="w-full relative overflow-x-auto no-scrollbar scroll-smooth py-6"
                  style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                  <div className="flex gap-4 sm:gap-6 w-max items-center">
                    {teamMembers.map((member, idx) => (
                      <TeamCard key={`team-flip-${idx}`} member={member} />
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
        <Valuesection />
        <LogoSlider />
        {/* =================CTA SECTION ================= */}
        <section className="relative w-full py-12 sm:py-36 px-4 sm:px-12 md:px-20 max-w-[1920px] mx-auto border-t border-slate-200/80 overflow-hidden font-avant">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[700px] lg:w-[900px] h-[350px] bg-gradient-to-tr from-[#0A95DC]/10 via-[#830FBC]/10 to-transparent blur-[110px] pointer-events-none rounded-full" />
          <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:28px_28px] opacity-40 pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <div className="hidden lg:flex lg:col-span-3 flex-col justify-center space-y-2 select-none border-l border-slate-200 pl-8">
              <span className="text-xs uppercase tracking-[0.3em] font-semibold text-slate-400">Core Engine</span>
              <div className="pt-2 flex flex-col space-y-1 text-sm font-bold tracking-[0.2em] text-[#003142]/80 uppercase">
                <span className="hover:text-[#0A95DC] transition-colors cursor-default">Ideas</span>
                <span className="hover:text-[#830FBC] transition-colors cursor-default">Strategy</span>
                <span className="hover:text-[#0A95DC] transition-colors cursor-default">People</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0A95DC] to-[#830FBC]">Impact</span>
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col items-center text-center space-y-6 px-2">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-[11px] font-bold tracking-[0.2em] uppercase text-[#830FBC]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#830FBC] animate-ping" />
                Let's Collaborate
              </span>
              <h2 className="text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight text-[#003142] leading-[1.05] text-center">
                LET'S CREATE <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0A95DC] via-[#0A95DC] to-[#0A95DC] font-normal">
                  WHAT'S NEXT.
                </span>
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm md:text-base max-w-md font-normal leading-relaxed text-center">
                Connect directly with our creative panel to turn your vision into high-impact digital products and measurable business growth.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                <Link
                  to="/contact"
                  className="group relative inline-flex items-center justify-center gap-3 px-9 py-4 rounded-full bg-[#003142] text-white text-xs uppercase tracking-[0.25em] font-semibold overflow-hidden shadow-xl hover:bg-[#830FBC] transition-all duration-300 active:scale-95 no-underline"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </Link>
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-3" />
          </div>
          <motion.div
            initial={{ y: -300, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: false, amount: 0.05 }}
            transition={{
              type: "spring",
              stiffness: 50,
              damping: 12,
              mass: 1.1,
            }}
            style={{ transformOrigin: "top center" }}
            className="absolute top-0 right-2 sm:right-8 md:right-14 lg:right-24 z-40 pointer-events-none select-none flex flex-col items-center"
          >
            <motion.div
              animate={{
                rotate: [-4, 5, -4],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "top center" }}
              className="flex flex-col items-center"
            >
              <div className="w-[1.5px] sm:w-[2px] h-8 sm:h-20 md:h-28 bg-gradient-to-b from-slate-400 via-slate-600 to-[#111827] shadow-sm" />
              <div className="w-2.5 sm:w-3.5 h-2.5 sm:h-3.5 rounded-full border-2 border-slate-700 bg-slate-300 -my-0.5 shadow-sm z-10" />
              <div className="relative w-[100px] xs:w-[115px] sm:w-[150px] md:w-[190px] lg:w-[210px] aspect-[9/18.5] bg-[#0b0f19] rounded-[1.4rem] sm:rounded-[2.4rem] p-1.5 sm:p-2 shadow-[0_15px_35px_rgba(0,0,0,0.4),0_0_0_1px_rgba(255,255,255,0.15)] border border-slate-700/60 mt-1">
                <div className="absolute top-1.5 sm:top-2.5 left-1/2 -translate-x-1/2 w-8 sm:w-12 h-1.5 sm:h-2.5 bg-black rounded-full z-30 flex items-center justify-end px-1">
                  <span className="w-0.5 sm:w-1 h-0.5 sm:h-1 rounded-full bg-slate-800" />
                </div>
                <div className="w-full h-full rounded-[1.1rem] sm:rounded-[2rem] overflow-hidden relative bg-gradient-to-b from-[#0f172a] via-[#1e1b4b] to-[#0f172a] flex flex-col justify-between p-1.5 sm:p-3 pt-5 sm:pt-8">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1">
                      <span className="w-1 sm:w-1.5 h-1 sm:h-1.5 rounded-full bg-[#0A95DC] animate-ping" />
                      <span className="text-[5px] sm:text-[7px] font-bold uppercase tracking-widest text-slate-300">Studio</span>
                    </div>
                    <p className="text-[6.5px] sm:text-[9px] font-bold text-white tracking-wide leading-tight">Being Ingenious</p>
                  </div>
                  <div className="w-full aspect-square rounded-md sm:rounded-xl bg-gradient-to-tr from-[#0A95DC]/25 via-[#830FBC]/35 to-white/10 border border-white/10 flex flex-col items-center justify-center p-1 text-center backdrop-blur-md">
                    <span className="text-[10px] sm:text-sm">🚀</span>
                    <p className="text-[5.5px] sm:text-[8px] font-bold uppercase tracking-wider text-white mt-0.5">Let's Talk</p>
                    <p className="text-[4.5px] sm:text-[6px] text-slate-300">Project Ready</p>
                  </div>
                  <div className="w-full py-1 sm:py-1.5 rounded-full bg-gradient-to-r from-[#0A95DC] to-[#830FBC] text-center shadow-md shadow-purple-500/30">
                    <span className="text-[5px] sm:text-[7px] font-bold uppercase tracking-widest text-white">Call Agency</span>
                  </div>
                </div>
                <div className="absolute inset-0 rounded-[1.4rem] sm:rounded-[2.4rem] border border-white/15 pointer-events-none" />
              </div>
            </motion.div>
          </motion.div>
        </section>
      </main>
    </>
  );
}