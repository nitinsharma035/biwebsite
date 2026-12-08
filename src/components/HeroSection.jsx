import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const wordVariants = {
  hidden: {
    opacity: 0,
    y: 30,
    filter: 'blur(10px)',
    scale: 0.95,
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
  const centerCutoutImage = '/images/new-logo.png';

  // ================= SCROLL TRACKING WITH SMOOTH SPRING =================
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Stiffness kam ki hai taaki movement thodi heavy aur slow feel ho
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 55,
    damping: 26,
    restDelta: 0.001,
  });

  // ================= SLOWED TRANSFORMS + HOLD ZONE (0.78 -> 1.0) =================
  // 1. Mask fade-in aur multi-step slow zoom (end me aate-aate bahut slow settle hoga)
  const maskOpacity = useTransform(smoothProgress, [0.03, 0.18], [0, 1], { clamp: true });
  const imageCutoutScale = useTransform(
    smoothProgress,
    [0.05, 0.25, 0.5, 0.68],
    [32, 10, 2.5, 1],
    { clamp: true }
  );

  // 2. Center logo image dheere-dheere fade-in hogi
  const imageOpacity = useTransform(smoothProgress, [0.48, 0.68], [0, 1], { clamp: true });

  // 3. Text 0.78 par completely settle ho jayega; 0.78 se 1.0 tak section stuck/hold rahega
  const textOpacity = useTransform(smoothProgress, [0.62, 0.78], [0, 1], { clamp: true });
  const textBlur = useTransform(smoothProgress, [0.62, 0.78], ['blur(12px)', 'blur(0px)'], { clamp: true });
  const textScale = useTransform(smoothProgress, [0.62, 0.78], [0.92, 1], { clamp: true });
  const textY = useTransform(smoothProgress, [0.62, 0.78], [30, 0], { clamp: true });
  const textPointerEvents = useTransform(smoothProgress, (val) => (val < 0.66 ? 'none' : 'auto'));

  return (
    <div
      ref={containerRef}
      style={{ fontFamily: "'ITC Avant Garde Gothic', sans-serif" }}
      // Height 250vh -> 400vh ki hai taaki animation slow chale aur end me hold time mile
      className="relative h-[400vh] bg-[#fafbfc] font-avant overflow-x-clip"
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
            <source src="new-images/main-banner.mp4" type="video/mp4" />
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

                  {/* Mobile Cutout */}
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

        {/* ================= 3. CENTER IMAGE LAYER ================= */}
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
          {/* Typography Content Wrapper */}
          <div className="w-full flex-1 flex flex-col justify-center gap-16 sm:gap-4 md:gap-0 md:justify-center md:grid md:grid-cols-2 items-center pointer-events-auto my-auto font-avant">
            
            {/* Top Text (Mobile: above logo | Desktop: Left side) */}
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

            {/* Mobile Spacer */}
            <div className="h-[270px] sm:h-[300px] w-full block md:hidden pointer-events-none" />

            {/* Bottom Text (Mobile: below logo | Desktop: Right side) */}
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
                className="inline text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#0d6efd] leading-none font-avant"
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