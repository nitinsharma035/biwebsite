import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Timer, BrainCircuit, Handshake, MonitorCog, ShieldCheck, HandHeart } from "lucide-react";

const itcFontFamily = { fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif" };

const coreValues = [
  {
    id: 1,
    title: "On Time Delivery",
    desc: "We commit to delivering every project with consistency, discipline, and respect for timelines.",
    icon: <Timer className="text-[#0A95DC]" size={28} strokeWidth={1.8} />,
  },
  {
    id: 2,
    title: "Creativity That Inspires",
    desc: "We craft ideas that break monotony, spark emotion, and make brands truly unforgettable.",
    icon: <BrainCircuit className="text-[#830FBC]" size={28} strokeWidth={1.8} />,
  },
  {
    id: 3,
    title: "Transparency & Honesty",
    desc: "Clear communication, real expectations, and complete project clarity-no surprises, ever.",
    icon: <Handshake className="text-[#055e87]" size={28} strokeWidth={1.8} />,
  },
  {
    id: 4,
    title: "Innovation Driven",
    desc: "We stay ahead with modern strategies, tools, and trends to keep your brand future-ready.",
    icon: <MonitorCog className="text-[#830FBC]" size={28} strokeWidth={1.8} />,
  },
  {
    id: 5,
    title: "Quality Without Compromise",
    desc: "Every detail matters. Every deliverable is refined, polished, and built to create impact.",
    icon: <ShieldCheck className="text-[#0086cb]" size={28} strokeWidth={1.8} />,
  },
  {
    id: 6,
    title: "Client-First Approach",
    desc: "Your goals shape our direction. We listen, collaborate, and build solutions that drive real results.",
    icon: <HandHeart className="text-[#01b0c9]" size={28} strokeWidth={1.8} />,
  },
];

/* ================= INTERACTIVE BLOB COMPONENT ================= */
const InteractiveBlob = () => {
  const blobWrapRef = useRef(null);
  const eyeLRef = useRef(null);
  const eyeRRef = useRef(null);
  const [isBlinking, setIsBlinking] = useState(false);
  const [isSmiling, setIsSmiling] = useState(false);

  useEffect(() => {
    const maxOffsetX = 11;
    const maxOffsetY = 7;
    let idleTimer = null;

    const updateEyes = (clientX, clientY) => {
      if (!blobWrapRef.current || !eyeLRef.current || !eyeRRef.current) return;
      const rect = blobWrapRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2 - rect.height * 0.04;

      const dx = clientX - cx;
      const dy = clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;
      const angle = Math.atan2(dy, dx);

      const reach = Math.min(1, dist / 90);
      const offsetX = Math.cos(angle) * maxOffsetX * reach;
      const offsetY = Math.sin(angle) * maxOffsetY * reach;

      const transform = `translate(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px)`;
      eyeLRef.current.style.transform = transform;
      eyeRRef.current.style.transform = transform;
    };

    const handleMouseMove = (e) => {
      updateEyes(e.clientX, e.clientY);
      startIdleWander();
    };

    const handleTouchMove = (e) => {
      if (e.touches[0]) {
        updateEyes(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const startIdleWander = () => {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        const wander = () => {
          if (!eyeLRef.current || !eyeRRef.current) return;
          const angle = Math.random() * Math.PI * 2;
          const rx = Math.random() * maxOffsetX;
          const ry = Math.random() * maxOffsetY;
          const x = Math.cos(angle) * rx;
          const y = Math.sin(angle) * ry;
          eyeLRef.current.style.transform = `translate(${x}px, ${y}px)`;
          eyeRRef.current.style.transform = `translate(${x}px, ${y}px)`;
          idleTimer = setTimeout(wander, 1400 + Math.random() * 1200);
        };
        wander();
      }, 2000);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    startIdleWander();

    let blinkTimer = null;
    const triggerBlink = () => {
      setIsBlinking(true);
      setTimeout(() => {
        setIsBlinking(false);
      }, 120);
      blinkTimer = setTimeout(triggerBlink, 2500 + Math.random() * 3000);
    };
    blinkTimer = setTimeout(triggerBlink, 2000);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      clearTimeout(idleTimer);
      clearTimeout(blinkTimer);
    };
  }, []);

  const handleSmile = () => {
    setIsSmiling(true);
    setTimeout(() => {
      setIsSmiling(false);
    }, 1200);
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center select-none">
      <motion.div
        ref={blobWrapRef}
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-[210px] sm:w-[240px] aspect-square"
      >
        <div 
          className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[150px] h-[30px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, rgba(120,140,255,0.35) 0%, rgba(120,140,255,0) 70%)"
          }}
        />

        <div
          onClick={handleSmile}
          className="absolute inset-0 rounded-full cursor-pointer overflow-hidden transition-transform duration-200 active:scale-95 shadow-[inset_0_-18px_40px_rgba(80,60,200,0.35),inset_0_18px_30px_rgba(255,255,255,0.5),0_20px_40px_rgba(90,90,200,0.18)]"
          style={{
            background: `
              radial-gradient(circle at 38% 28%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.15) 18%, rgba(255,255,255,0) 32%),
              radial-gradient(circle at 62% 78%, #6b7bff 0%, #4d5bff 35%, #8a6bff 65%, #d9d4ff 100%)
            `
          }}
        >
          <div 
            className="absolute inset-0 rounded-full opacity-50 pointer-events-none"
            style={{
              background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.6) 78%, rgba(255,255,255,0) 92%)"
            }}
          />
        </div>

        <div className="absolute top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70px] h-[26px] flex justify-between pointer-events-none z-10">
          <div
            ref={eyeLRef}
            className={`w-[14px] bg-white rounded-full shadow-[0_2px_4px_rgba(60,60,120,0.25)] transition-[transform,height] duration-[60ms,150ms] ${
              isBlinking ? "h-[3px] !rounded-sm" : isSmiling ? "h-[16px] rounded-t-full" : "h-[28px]"
            }`}
          />
          <div
            ref={eyeRRef}
            className={`w-[14px] bg-white rounded-full shadow-[0_2px_4px_rgba(60,60,120,0.25)] transition-[transform,height] duration-[60ms,150ms] ${
              isBlinking ? "h-[3px] !rounded-sm" : isSmiling ? "h-[16px] rounded-t-full" : "h-[28px]"
            }`}
          />
        </div>

        <svg
          viewBox="0 0 60 26"
          xmlns="http://www.w3.org/2000/svg"
          className={`absolute top-[58%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[46px] h-[20px] pointer-events-none transition-all duration-300 z-10 ${
            isSmiling ? "opacity-100 scale-100" : "opacity-0 scale-50"
          }`}
        >
          <path
            d="M4,4 Q30,26 56,4"
            stroke="#ffffff"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>
    </div>
  );
};

/* ================= VALUESECTION DEFAULT EXPORT ================= */
export default function Valuesection() {
  return (
    <section 
      style={itcFontFamily} 
      className="relative w-full py-10 sm:py-16 bg-white border-y border-slate-100 overflow-hidden font-avant"
    >
      <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-12 md:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* LEFT COLUMN: HEADING & INTERACTIVE BLOB */}
          <div className="lg:col-span-4 flex flex-col justify-between self-stretch relative min-h-[360px] lg:min-h-[520px] items-center text-center lg:items-start lg:text-left">
            <div className="space-y-3 z-10 flex flex-col items-center lg:items-start">
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <span className="w-2 h-2 rounded-full bg-[#830FBC]" />
                <span className="text-[11px] font-bold tracking-[0.25em] text-[#003142] uppercase">
                  OUR VALUES
                </span>
              </div>

              <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#003142] leading-[1.02] text-center lg:text-left">
                What <br className="hidden lg:block" />
                Drives Us.
              </h2>
            </div>

            {/* Blob Wrapper: Left-to-Right Slide Animation (x: -180 -> 0) */}
            <motion.div
              initial={{ opacity: 0, x: -180 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 55,
                damping: 15,
                mass: 1.1,
                delay: 0.15,
              }}
              className="relative w-64 sm:w-80 md:w-96 aspect-square mt-8 lg:mt-auto mx-auto lg:mx-0 lg:-ml-10 flex items-center justify-center will-change-transform"
            >
              <InteractiveBlob />
            </motion.div>
          </div>

          {/* RIGHT COLUMN: 3x2 CLEAN GRID WITH BORDERS */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-100">
            {coreValues.map((val) => (
              <div
                key={val.id}
                className="p-8 sm:p-10 border-r border-b border-slate-100 flex flex-col items-center text-center sm:items-start sm:text-left space-y-4 group hover:bg-slate-50/50 transition-colors duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:scale-110 group-hover:bg-white group-hover:shadow-sm transition-all duration-300">
                  {val.icon}
                </div>

                <h3 className="text-base sm:text-lg font-bold text-[#003142] tracking-tight group-hover:text-[#830FBC] transition-colors duration-300">
                  {val.title}
                </h3>

                <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed font-normal">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}