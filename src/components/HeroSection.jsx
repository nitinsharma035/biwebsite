import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const wordVariants = {
  hidden: { 
    opacity: 0, 
    y: 30, 
    filter: 'blur(10px)',
    scale: 0.95 
  },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    scale: 1,
    transition: {
      duration: 0.8,
      delay: i * 0.08,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export default function HeroSection() {
  const containerRef = useRef(null);
  const centerCutoutImage = "/images/new-logo.png";

  // ================= SCROLL TRACKING WITH SMOOTH REVERSE SPRING =================
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 24,
    restDelta: 0.001,
  });

  // Clamped transforms
  const textOpacity = useTransform(smoothProgress, [0, 0.12], [1, 0], { clamp: true });
  const textBlur = useTransform(smoothProgress, [0, 0.12], ['blur(0px)', 'blur(12px)'], { clamp: true });
  const textScale = useTransform(smoothProgress, [0, 0.12], [1, 0.92], { clamp: true });
  const textY = useTransform(smoothProgress, [0, 0.12], [0, -30], { clamp: true });
  const textPointerEvents = useTransform(smoothProgress, (val) => (val > 0.12 ? 'none' : 'auto'));

  const imageCutoutScale = useTransform(smoothProgress, [0, 0.85], [1, 32], { clamp: true });
  const imageOpacity = useTransform(smoothProgress, [0, 0.16], [1, 0], { clamp: true });

  const maskOpacity = useTransform(smoothProgress, [0.65, 0.85], [1, 0], { clamp: true });

  return (
    <div 
      ref={containerRef} 
      style={{ fontFamily: "'ITC Avant Garde Gothic', sans-serif" }}
      className="relative h-[250vh] bg-[#fafbfc] font-avant overflow-x-clip"
    >
      {/* Sticky Fullscreen Viewport */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden font-avant">
        
        {/* ================= 1. BACKGROUND VIDEO ================= */}
        <div className="absolute inset-0 w-full h-full bg-slate-950 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover select-none pointer-events-none"
          >
            <source
              src="new-images/main-banner.mp4"
              type="video/mp4"
            />
          </video>
        </div>

        {/* ================= 2. KNOCKOUT MASK ================= */}
        <motion.div
          style={{
            opacity: maskOpacity,
          }}
          className="absolute inset-0 z-10 pointer-events-none will-change-transform"
        >
          <svg className="w-full h-full absolute inset-0" preserveAspectRatio="xMidYMid slice">
            <defs>
              <mask id="image-knockout-mask">
                <rect width="100%" height="100%" fill="white" />
                
                <motion.g
                  style={{
                    scale: imageCutoutScale,
                    transformOrigin: '50% 50%',
                  }}
                >
                  {/* Desktop Cutout */}
                  <g className="hidden md:block">
                    <rect
                      x="50%"
                      y="50%"
                      transform="translate(-225, -225)"
                      width="450"
                      height="450"
                      rx="48"
                      fill="black"
                    />
                  </g>

                  {/* Mobile Cutout (Larger to match the bigger logo) */}
                  <g className="block md:hidden">
                    <rect
                      x="50%"
                      y="50%"
                      transform="translate(-150, -150)"
                      width="300"
                      height="300"
                      rx="40"
                      fill="black"
                    />
                  </g>
                </motion.g>
              </mask>
            </defs>

            <rect
              width="100%"
              height="100%"
              fill="#fafbfc"
              mask="url(#image-knockout-mask)"
            />
          </svg>
        </motion.div>

        {/* ================= 3. CENTER IMAGE LAYER (Bigger on Mobile) ================= */}
        <div className="absolute inset-0 z-15 pointer-events-none flex items-center justify-center">
          <motion.div
            style={{
              scale: imageCutoutScale,
              opacity: imageOpacity,
              transformOrigin: 'center center',
            }}
            className="w-[330px] h-[330px] sm:w-[380px] sm:h-[380px] md:w-[480px] md:h-[480px] overflow-hidden will-change-transform flex items-center justify-center"
          >
            <img
              src={centerCutoutImage}
              alt="Hero Cutout Object"
              className="w-full h-full object-contain select-none pointer-events-none"
            />
          </motion.div>
        </div>

        {/* ================= 4. TYPOGRAPHY OVERLAY ================= */}
        <motion.div
          style={{
            opacity: textOpacity,
            filter: textBlur,
            scale: textScale,
            y: textY,
            pointerEvents: textPointerEvents,
            fontFamily: "'ITC Avant Garde Gothic', sans-serif",
          }}
          className="absolute inset-0 z-20 flex flex-col justify-between pt-20 sm:pt-24 md:pt-32 pb-8 sm:pb-12 md:pb-16 px-6 sm:px-10 md:px-16 max-w-7xl mx-auto will-change-transform font-avant pointer-events-none"
        >
          {/* Top Bar Header */}
          {/* <div className="flex justify-between items-center w-full font-avant">
            <motion.div
              custom={0}
              variants={wordVariants}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-2 font-avant"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#0d6efd] animate-pulse" />
              <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-slate-600 font-avant">
                Visual Showcase
              </span>
            </motion.div>

            <motion.div
              custom={1}
              variants={wordVariants}
              initial="hidden"
              animate="visible"
              className="text-slate-400 text-xs sm:text-base font-medium font-avant"
            >
              ✺ 2026 Edition
            </motion.div>
          </div> */}

          {/* Typography Content Wrapper: Mobile me tight gap ke sath center align, Desktop me 2-col layout */}
          <div className="w-full flex-1 flex flex-col justify-center gap-16 sm:gap-4 md:gap-0 md:justify-center md:grid md:grid-cols-2 items-center pointer-events-auto my-auto font-avant">
            
            {/* Top Text (Mobile: tightly placed above logo | Desktop: Left side) */}
            <div className="text-center md:text-left font-avant -mb-1 sm:mb-0">
              <motion.span
                custom={2}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className="block text-xs sm:text-base md:text-2xl text-slate-500 font-light tracking-wide lowercase italic mb-0.5 md:mb-1 font-avant"
              >
                between
              </motion.span>
              <motion.h1
                custom={3}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-none font-avant"
              >
                Reality
              </motion.h1>
            </div>

            {/* Mobile Spacer (Allows the large B! logo to show in between with normal attached spacing) */}
            <div className="h-[270px] sm:h-[300px] w-full block md:hidden pointer-events-none" />

            {/* Bottom Text (Mobile: tightly placed below logo | Desktop: Right side) */}
            <div className="text-center md:text-right font-avant -mt-1 sm:mt-0">
              <motion.span
                custom={4}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className="inline-block text-base sm:text-xl md:text-3xl italic text-[#830fbc] mr-1 md:mr-1.5 font-avant"
              >
                &
              </motion.span>
              <motion.h1
                custom={5}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className="inline text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight  text-[#0d6efd] leading-none font-avant"
              >
                Dream
              </motion.h1>
            </div>

          </div>

          <div className="h-2" />
        </motion.div>

      </div>
    </div>
  );
}