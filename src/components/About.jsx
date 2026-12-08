import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// 1. Separate Image URLs for Badges / Logos
const LOGOS = {
  msme: 'new-images/msme.png',
  dpiit: 'new-images/dpiit.png',
  googleAds: 'new-images/google.png',
  metaCreative: 'new-images/meta-creative.png',
  metaBuying: 'new-images/meta-buying.png',
  metaPlanning: 'new-images/meta-planning.png',
  metaDigital: 'new-images/meta-digital.png',
};

// 2. Separate Background Images for Each Card
const CARD_BACKGROUNDS = {
  journey: 'new-images/about-sectionbg.png',
  trust: 'new-images/about-sectionbg.png',
  skills: 'new-images/about-sectionbg.png',
  clients: 'new-images/about-sectionbg.png',
};

const CHAPTERS = [
  {
    year: '2019',
    chapter: 'THE FIRST CHAPTER.',
    detail: '2019 · Our story begins in Gurugram, with a belief in purposeful creativity.',
  },
  {
    year: '2023',
    chapter: 'CREATIVITY MEETS STRATEGY.',
    detail: '2023 · Clear thinking, distinctive design and disciplined execution work together.',
  },
  {
    year: 'Today',
    chapter: 'BUILT TO KEEP BUILDING.',
    detail: 'Today · From branding and content to performance marketing, websites and production.',
  },
];

const BADGES = [
  { img: LOGOS.googleAds, name: 'Google Ads Certified', detail: 'Google Ads · Turning platform knowledge into considered campaign strategy.', isMeta: false },
  { img: LOGOS.metaCreative, name: 'Meta Creative Strategy Professional', detail: 'Creative Strategy · Connecting audience understanding with the creative idea.', isMeta: true },
  { img: LOGOS.metaBuying, name: 'Meta Media Buying Professional', detail: 'Media Buying · Bringing platform expertise to campaign setup and delivery.', isMeta: true },
  { img: LOGOS.metaPlanning, name: 'Meta Media Planning Professional', detail: 'Media Planning · Connecting campaign objectives, audiences and media choices.', isMeta: true },
  { img: LOGOS.metaDigital, name: 'Meta Digital Marketing Associate', detail: 'Digital Marketing · A foundation in the tools and principles behind Meta campaigns.', isMeta: true },
];

const SECTORS = [
  { label: 'Real Estate', detail: 'Real Estate · Bringing projects to life through branding, content and campaigns.' },
  { label: 'Education', detail: 'Education · Helping institutions tell their story with clarity and purpose.' },
  { label: 'Hospitality', detail: 'Hospitality · Turning spaces, experiences and moments into memorable brand stories.' },
  { label: 'Lifestyle', detail: 'Lifestyle · Creating distinctive identities and content that connect with people.' },
];

export default function AboutSection() {
  const containerRef = useRef(null);

  // Card States
  const [journeyStep, setJourneyStep] = useState(0);
  const [activeTrust, setActiveTrust] = useState(0);
  const [activeBadge, setActiveBadge] = useState(0);
  const [activeSector, setActiveSector] = useState(0);
 
  useEffect(() => {
    const journeyTimer = setInterval(() => {
      setJourneyStep((prev) => (prev + 1) % CHAPTERS.length);
    }, 3000);

    return () => clearInterval(journeyTimer);
  }, [journeyStep]);

  // Auto-change Card 3 (Certificates) every 3 seconds
  useEffect(() => {
    const badgeTimer = setInterval(() => {
      setActiveBadge((prev) => (prev + 1) % BADGES.length);
    }, 3000);

    return () => clearInterval(badgeTimer);
  }, [activeBadge]);

  // Framer Motion Scroll & Spring Setup
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    damping: 25,
    stiffness: 85,
    restDelta: 0.001,
  });

  const slidesX = useTransform(smoothProgress, [0.05, 0.95], ['0vw', '-300vw']);
  const pathLength = useTransform(smoothProgress, [0, 0.95], [0, 1]);

  const desktopCurvePath = "M -30,110 C 130,115 320,135 390,240 C 455,340 470,620 380,720 C 270,830 110,750 130,550 C 150,370 320,270 410,240 C 600,180 820,250 960,490 C 1040,620 1150,625 1250,530 C 1330,460 1380,480 1420,580 C 1445,640 1460,700 1490,750";
  const mobileCurvePath = "M -20,140 C 80,140 220,160 260,250 C 310,340 310,500 240,570 C 170,640 70,590 80,450 C 90,320 220,270 270,260 C 340,240 400,280 440,320";

  const handlePointerMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--mx', `${x}%`);
    el.style.setProperty('--my', `${y}%`);
  };

  return (
    <div
      ref={containerRef}
      style={{ fontFamily: "'ITC Avant Garde Gothic', sans-serif" }}
      className="relative h-[450vh] bg-[#fafbfc] font-avant selection:bg-blue-100"
    >
      {/* Sticky Viewport: using 100dvh to prevent mobile browser address-bar cutoff */}
      <div className="sticky top-0 h-[100dvh] w-full flex flex-col justify-start md:justify-between pt-3 pb-2 md:py-8 overflow-hidden">

        {/* Mobile SVG Curve */}
        <div className="absolute inset-0 w-full h-full pointer-events-none z-10 block md:hidden">
          <svg viewBox="0 0 420 800" fill="none" className="w-full h-full">
            <defs>
              <linearGradient id="mobileCleanLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="60%" stopColor="#0d6efd" />
                <stop offset="100%" stopColor="#830fbc" />
              </linearGradient>
            </defs>
            <motion.path
              d={mobileCurvePath}
              fill="none"
              stroke="url(#mobileCleanLineGrad)"
              strokeWidth="16"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ pathLength }}
            />
          </svg>
        </div>

        {/* Desktop SVG Curve */}
        <div className="absolute inset-0 w-full h-full pointer-events-none z-10 hidden md:block">
          <svg viewBox="0 0 1440 900" fill="none" preserveAspectRatio="none" className="w-full h-full">
            <defs>
              <linearGradient id="cleanLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="50%" stopColor="#0d6efd" />
                <stop offset="100%" stopColor="#830fbc" />
              </linearGradient>
            </defs>
            <motion.path
              d={desktopCurvePath}
              fill="none"
              stroke="url(#cleanLineGrad)"
              strokeWidth="22"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ pathLength }}
            />
          </svg>
        </div>

        {/* Section Header: scaled for mobile height */}
        <div className="relative z-30 max-w-4xl px-4 sm:px-12 md:px-20 font-avant shrink-0">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#0d6efd] text-[10px] sm:text-xs font-semibold tracking-wider uppercase mb-1 md:mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0d6efd] animate-pulse" />
            Who We Are
          </div>
          <h2 className="text-lg sm:text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-snug md:leading-tight">
            Transforming bold concepts into{' '}
            <span className="text-[#0d6efd]">seamless experiences.</span>
          </h2>
        </div>

        {/* Horizontal Track Container */}
        <div className="relative z-20 w-screen overflow-visible my-auto flex-1 flex items-center">
          <motion.div
            style={{ x: slidesX }}
            className="flex flex-nowrap will-change-transform w-full"
          >

            {/* ================= CARD 1: JOURNEY ================= */}
            <div className="w-screen shrink-0 px-3 sm:px-10 md:px-20 flex items-center justify-center font-avant">
              <div className="w-full max-w-7xl max-h-[76dvh] md:max-h-none overflow-y-auto md:overflow-visible grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 items-stretch bg-[#b0d4ef] p-3 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl shadow-sm">

                {/* Visual Half */}
                <div
                  onPointerMove={handlePointerMove}
                  className="lg:col-span-6 h-[190px] sm:h-[260px] md:min-h-[360px] rounded-xl sm:rounded-2xl p-3 sm:p-5 md:p-6 relative overflow-hidden flex flex-col justify-between text-white select-none shadow-inner bg-cover bg-center bg-no-repeat"
                  style={{
                    backgroundImage: `radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(255, 255, 255, 0.2), transparent 50%), linear-gradient(135deg,#0873b6,#064577), url('${CARD_BACKGROUNDS.journey}')`
                  }}
                >
                  <div className="flex justify-between items-center text-[10px] sm:text-xs tracking-wider font-bold text-sky-100 z-10 drop-shadow">
                    <span>THE INGENIOUS JOURNEY</span>
                    <span>01 / 04</span>
                  </div>

                  <div className="my-auto text-center py-1 md:py-4 z-10">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={journeyStep}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 16 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="text-4xl sm:text-6xl md:text-8xl font-black tracking-normal drop-shadow-[0_4px_18px_rgba(2,48,82,0.8)]">
                          {CHAPTERS[journeyStep].year}
                        </div>
                        <div className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-widest text-sky-100 mt-1 md:mt-2 drop-shadow">
                          {CHAPTERS[journeyStep].chapter}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="w-full px-1 md:px-2 z-10">
                    <input
                      type="range"
                      min="0"
                      max="2"
                      step="1"
                      value={journeyStep}
                      onChange={(e) => setJourneyStep(Number(e.target.value))}
                      className="w-full h-1.5 md:h-2 bg-white/40 rounded-lg appearance-none cursor-pointer accent-white"
                      aria-label="Explore our journey"
                    />
                    <div className="flex justify-between text-[9px] sm:text-[11px] text-sky-100 font-medium mt-1 md:mt-2 drop-shadow">
                      <button
                        type="button"
                        onClick={() => setJourneyStep(0)}
                        className={`cursor-pointer transition-opacity ${journeyStep === 0 ? 'font-bold text-white opacity-100' : 'opacity-75 hover:opacity-100'}`}
                      >
                        2019
                      </button>
                      <button
                        type="button"
                        onClick={() => setJourneyStep(1)}
                        className={`cursor-pointer transition-opacity ${journeyStep === 1 ? 'font-bold text-white opacity-100' : 'opacity-75 hover:opacity-100'}`}
                      >
                        2023
                      </button>
                      <button
                        type="button"
                        onClick={() => setJourneyStep(2)}
                        className={`cursor-pointer transition-opacity ${journeyStep === 2 ? 'font-bold text-white opacity-100' : 'opacity-75 hover:opacity-100'}`}
                      >
                        Today
                      </button>
                    </div>
                  </div>
                </div>

                {/* Content Half */}
                <div className="lg:col-span-6 bg-white p-4 sm:p-6 md:p-10 rounded-xl sm:rounded-2xl flex flex-col justify-center shadow-[0_5px_0_rgba(118,169,205,0.2)]">
                  <div className="text-[10px] sm:text-xs font-extrabold tracking-wider text-[#0577b8] uppercase mb-1 md:mb-2">
                    01 / Founded in 2019
                  </div>
                  <h3 className="text-lg sm:text-2xl md:text-4xl font-extrabold text-[#113651] tracking-tight leading-tight mb-1.5 md:mb-3">
                    Big ideas.<br />An ingenious beginning.
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed mb-2 md:mb-6">
                    Born in Gurugram in 2019, we bring creativity and strategy together to build brands that connect, perform and last.
                  </p>
                  <div className="pt-2 md:pt-4 border-t border-sky-100 text-[11px] sm:text-xs md:text-sm text-[#166d9f] font-medium min-h-[36px] md:min-h-[50px] flex items-center">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={journeyStep}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25 }}
                      >
                        {CHAPTERS[journeyStep].detail}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>

              </div>
            </div>

            {/* ================= CARD 2: TRUST / CREDENTIALS ================= */}
            <div className="w-screen shrink-0 px-3 sm:px-10 md:px-20 flex items-center justify-center font-avant">
              <div className="w-full max-w-7xl max-h-[76dvh] md:max-h-none overflow-y-auto md:overflow-visible grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 items-stretch bg-[#b0d4ef] p-3 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl shadow-sm">

                {/* Visual Half */}
                <div
                  onPointerMove={handlePointerMove}
                  className="lg:col-span-6 h-[190px] sm:h-[260px] md:min-h-[360px] rounded-xl sm:rounded-2xl p-3 sm:p-5 md:p-6 relative overflow-hidden flex flex-col justify-between text-white shadow-inner bg-cover bg-center bg-no-repeat"
                  style={{
                    backgroundImage: `radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(255, 255, 255, 0.2), transparent 50%), linear-gradient(135deg,#0873b6,#064577), url('${CARD_BACKGROUNDS.trust}')`
                  }}
                >
                  <div className="flex justify-between items-center text-[10px] sm:text-xs tracking-wider font-bold text-sky-100 z-10 drop-shadow">
                    <span>BUILT ON CREDIBILITY</span>
                    <span>02 / 04</span>
                  </div>

                  <div className="relative w-full h-32 sm:h-44 md:h-52 my-auto z-10">
                    {/* Badge 1: MSME */}
                    <button
                      type="button"
                      onClick={() => setActiveTrust(0)}
                      className={`absolute w-[60%] sm:w-[65%] h-14 sm:h-20 md:h-24 left-2 sm:left-4 top-1 sm:top-2 p-2 sm:p-3.5 bg-white rounded-lg sm:rounded-xl shadow-lg flex items-center justify-center transition-all duration-300 transform ${
                        activeTrust === 0
                          ? '-rotate-3 -translate-y-1 md:-translate-y-2 ring-2 sm:ring-4 ring-sky-300 z-20'
                          : '-rotate-6 opacity-90 hover:opacity-100 z-10'
                      }`}
                    >
                      <img
                        src={LOGOS.msme}
                        alt="Ministry of MSME"
                        className="w-full h-full max-h-full object-contain pointer-events-none"
                      />
                    </button>

                    {/* Badge 2: DPIIT */}
                    <button
                      type="button"
                      onClick={() => setActiveTrust(1)}
                      className={`absolute w-[60%] sm:w-[65%] h-14 sm:h-20 md:h-24 right-2 sm:right-4 bottom-1 sm:bottom-2 p-2 sm:p-3.5 bg-white rounded-lg sm:rounded-xl shadow-lg flex items-center justify-center transition-all duration-300 transform ${
                        activeTrust === 1
                          ? 'rotate-3 -translate-y-1 md:-translate-y-2 ring-2 sm:ring-4 ring-sky-300 z-20'
                          : 'rotate-6 opacity-90 hover:opacity-100 z-10'
                      }`}
                    >
                      <img
                        src={LOGOS.dpiit}
                        alt="DPIIT Startup India"
                        className="w-full h-full max-h-full object-contain pointer-events-none"
                      />
                    </button>
                  </div>

                  <div className="text-center text-[10px] sm:text-[11px] text-sky-100 font-semibold z-10 drop-shadow">
                    Choose a credential to discover more ↗
                  </div>
                </div>

                {/* Content Half */}
                <div className="lg:col-span-6 bg-white p-4 sm:p-6 md:p-10 rounded-xl sm:rounded-2xl flex flex-col justify-center shadow-[0_5px_0_rgba(118,169,205,0.2)]">
                  <div className="text-[10px] sm:text-xs font-extrabold tracking-wider text-[#0577b8] uppercase mb-1 md:mb-2">
                    02 / Registered & recognised
                  </div>
                  <h3 className="text-lg sm:text-2xl md:text-4xl font-extrabold text-[#113651] tracking-tight leading-tight mb-1.5 md:mb-3">
                    Bold thinking.<br />Solid foundations.
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed mb-2 md:mb-6">
                    MSME registered and DPIIT recognised. Our creative ambitions are built on a strong business foundation.
                  </p>
                  <div className="pt-2 md:pt-4 border-t border-sky-100 text-[11px] sm:text-xs md:text-sm text-[#166d9f] font-medium min-h-[36px] md:min-h-[50px] flex items-center">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={activeTrust}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25 }}
                      >
                        {activeTrust === 0
                          ? 'MSME registered · A registered enterprise behind every idea, brief and partnership.'
                          : 'DPIIT recognised · Recognised under Startup India, with an entrepreneurial spirit at our core.'}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>

              </div>
            </div>

            {/* ================= CARD 3: CERTIFIED WORKFORCE ================= */}
            <div className="w-screen shrink-0 px-3 sm:px-10 md:px-20 flex items-center justify-center font-avant">
              <div className="w-full max-w-7xl max-h-[76dvh] md:max-h-none overflow-y-auto md:overflow-visible grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 items-stretch bg-[#b0d4ef] p-3 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl shadow-sm">

                {/* Visual Half */}
                <div
                  onPointerMove={handlePointerMove}
                  className="lg:col-span-6 h-[190px] sm:h-[260px] md:min-h-[360px] rounded-xl sm:rounded-2xl p-3 sm:p-5 md:p-6 relative overflow-hidden flex flex-col justify-between text-white shadow-inner bg-cover bg-center bg-no-repeat"
                  style={{
                    backgroundImage: `radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(255, 255, 255, 0.2), transparent 50%), linear-gradient(135deg,#0873b6,#064577), url('${CARD_BACKGROUNDS.skills}')`
                  }}
                >
                  <div className="flex justify-between items-center text-[10px] sm:text-xs tracking-wider font-bold text-sky-100 z-10 drop-shadow">
                    <span>MEET THE EXPERTISE</span>
                    <span>03 / 04</span>
                  </div>

                  {/* Central Disc Carousel */}
                  <div className="relative flex items-center justify-center my-auto z-10">
                    <button
                      type="button"
                      onClick={() => setActiveBadge((prev) => (prev - 1 + BADGES.length) % BADGES.length)}
                      className="absolute left-1 sm:left-2 w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white/30 border border-white/50 flex items-center justify-center text-base sm:text-xl hover:bg-white/40 transition-colors z-20 backdrop-blur-sm"
                      aria-label="Previous certification"
                    >
                      <span className="text-white left-[1em] justify-end">
                        <FaChevronLeft />
                      </span>
                    </button>

                    <div className="flex flex-col items-center">
                      <div className={`w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full bg-white flex items-center justify-center shadow-xl ring-4 sm:ring-8 ring-white/20 ${BADGES[activeBadge].isMeta ? 'p-2 sm:p-3' : 'p-3 sm:p-5'}`}>
                        <AnimatePresence mode="wait">
                          <motion.img
                            key={activeBadge}
                            src={BADGES[activeBadge].img}
                            alt={BADGES[activeBadge].name}
                            initial={{ scale: 0.75, rotate: -12, opacity: 0 }}
                            animate={{ scale: 1, rotate: 0, opacity: 1 }}
                            exit={{ scale: 0.75, rotate: 12, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="w-full h-full object-contain"
                          />
                        </AnimatePresence>
                      </div>
                      <div className="text-[10px] sm:text-xs md:text-sm font-bold text-center mt-1.5 md:mt-3 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] text-white">
                        {BADGES[activeBadge].name}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveBadge((prev) => (prev + 1) % BADGES.length)}
                      className="absolute right-1 sm:right-2 w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white/30 border border-white/50 flex items-center justify-center text-base sm:text-xl hover:bg-white/40 transition-colors z-20 backdrop-blur-sm"
                      aria-label="Next certification"
                    >
                      <span className="text-white right-[1em] justify-end">
                        <FaChevronRight />
                      </span>
                    </button>
                  </div>

                  {/* Dots Navigation */}
                  <div className="flex justify-center gap-1.5 sm:gap-2 z-10">
                    {BADGES.map((b, idx) => (
                      <button
                        key={b.name}
                        type="button"
                        onClick={() => setActiveBadge(idx)}
                        className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all ${
                          activeBadge === idx ? 'bg-white ring-2 ring-white/50 scale-125' : 'bg-white/50'
                        }`}
                        aria-label={b.name}
                      />
                    ))}
                  </div>
                </div>

                {/* Content Half */}
                <div className="lg:col-span-6 bg-white p-4 sm:p-6 md:p-10 rounded-xl sm:rounded-2xl flex flex-col justify-center shadow-[0_5px_0_rgba(118,169,205,0.2)]">
                  <div className="text-[10px] sm:text-xs font-extrabold tracking-wider text-[#0577b8] uppercase mb-1 md:mb-2">
                    03 / Certified workforce
                  </div>
                  <h3 className="text-lg sm:text-2xl md:text-4xl font-extrabold text-[#113651] tracking-tight leading-tight mb-1.5 md:mb-3">
                    Creative instinct.<br />Certified expertise.
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed mb-2 md:mb-6">
                    Google Ads and Meta certified professionals bring platform knowledge to the thinking behind your campaigns.
                  </p>
                  <div className="pt-2 md:pt-4 border-t border-sky-100 text-[11px] sm:text-xs md:text-sm text-[#166d9f] font-medium min-h-[36px] md:min-h-[50px] flex items-center">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={activeBadge}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25 }}
                      >
                        {BADGES[activeBadge].detail}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>

              </div>
            </div>

            {/* ================= CARD 4: PARTNERSHIPS / CLIENTS ================= */}
            <div className="w-screen shrink-0 px-3 sm:px-10 md:px-20 flex items-center justify-center font-avant">
              <div className="w-full max-w-7xl max-h-[76dvh] md:max-h-none overflow-y-auto md:overflow-visible grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 items-stretch bg-[#b0d4ef] p-3 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl shadow-sm">

                {/* Visual Half */}
                <div
                  onPointerMove={handlePointerMove}
                  className="lg:col-span-6 h-[190px] sm:h-[260px] md:min-h-[360px] rounded-xl sm:rounded-2xl p-3 sm:p-5 md:p-6 relative overflow-hidden flex flex-col justify-between text-white shadow-inner bg-cover bg-center bg-no-repeat"
                  style={{
                    backgroundImage: `radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(255, 255, 255, 0.2), transparent 50%), linear-gradient(135deg,#0873b6,#064577), url('${CARD_BACKGROUNDS.clients}')`
                  }}
                >
                  <div className="flex justify-between items-center text-[10px] sm:text-xs tracking-wider font-bold text-sky-100 z-10 drop-shadow">
                    <span>A WORLD OF PARTNERSHIPS</span>
                    <span>04 / 04</span>
                  </div>

                  <div className="my-auto text-center py-1 z-10">
                    <div className="text-5xl sm:text-7xl md:text-9xl font-black tracking-normal drop-shadow-[0_4px_18px_rgba(2,48,82,0.8)]">
                      100+
                    </div>
                    <div className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-widest text-sky-100 mt-0.5 md:mt-1 drop-shadow">
                      SATISFIED CLIENTS
                    </div>
                  </div>
                </div>

                {/* Content Half */}
                <div className="lg:col-span-6 bg-white p-4 sm:p-6 md:p-10 rounded-xl sm:rounded-2xl flex flex-col justify-center shadow-[0_5px_0_rgba(118,169,205,0.2)]">
                  <div className="text-[10px] sm:text-xs font-extrabold tracking-wider text-[#0577b8] uppercase mb-1 md:mb-2">
                    04 / Relationships that last
                  </div>
                  <h3 className="text-lg sm:text-2xl md:text-4xl font-extrabold text-[#113651] tracking-tight leading-tight mb-1.5 md:mb-3">
                    Different brands.<br />One shared ambition.
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed mb-2 md:mb-6">
                    100+ satisfied clients. From emerging businesses to established names, we help brands express better and grow better.
                  </p>
                  <div className="pt-2 md:pt-4 border-t border-sky-100 text-[11px] sm:text-xs md:text-sm text-[#166d9f] font-medium min-h-[36px] md:min-h-[50px] flex items-center">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={activeSector}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25 }}
                      >
                        {SECTORS[activeSector].detail}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>

              </div>
            </div>

          </motion.div>
        </div>

      </div>
    </div>
  );
}