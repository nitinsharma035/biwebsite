import React, { useRef, useEffect } from 'react';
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
      duration: 1.1,
      delay: i * 0.1,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export default function HeroSection() {
  const containerRef = useRef(null);
  const centerCutoutImage = '/images/new-logo.png';

  // Scroll lock states
  const hasLockedRef = useRef(false);
  const isLockedRef = useRef(false);
  const unlockReadyRef = useRef(false);
  const touchStartYRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 35,
    damping: 30,
    mass: 1.2,
    restDelta: 0.001,
  });

  // Scroll ko end point (0.72) par force-stop karne ka logic
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const triggerLock = () => {
      if (hasLockedRef.current || isLockedRef.current) return;

      hasLockedRef.current = true;
      isLockedRef.current = true;
      unlockReadyRef.current = false;

      // Exact lock point par scroll position snap kar dein taaki fast scroll se aage na nikle
      const maxScroll = container.offsetHeight - window.innerHeight;
      const lockScrollY = container.offsetTop + maxScroll * 0.72;
      window.scrollTo({ top: lockScrollY, behavior: 'instant' });

      // 900ms tak hard pause rahega (chahe user kitna bhi fast scroll kare)
      setTimeout(() => {
        unlockReadyRef.current = true;
      }, 900);
    };

    // Track scroll progress
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      // Agar user wapas upar (top) scroll kare toh lock reset ho jaye
      if (latest < 0.25) {
        hasLockedRef.current = false;
        isLockedRef.current = false;
        unlockReadyRef.current = false;
      }

      // Jaise hi 0.72 cross ho, turant lock trigger karein
      if (latest >= 0.72 && !hasLockedRef.current) {
        triggerLock();
      }
    });

    // Mouse Wheel / Trackpad Interceptor
    const handleWheel = (e) => {
      // Agar lock active hai
      if (isLockedRef.current) {
        // Agar user upar scroll karna chahta hai toh lock khol dein
        if (e.deltaY < 0) {
          isLockedRef.current = false;
          return;
        }

        // Jab tak 900ms ka pause poora nahi hota, scroll ko block rakhein
        if (!unlockReadyRef.current) {
          e.preventDefault();
          return;
        }

        // Pause ke baad jab user next scroll kare, tab lock kholein
        isLockedRef.current = false;
        return;
      }

      // Fast scroll protection: Agar ek hi fast wheel swipe me 0.72 cross hone wala ho
      if (!hasLockedRef.current && e.deltaY > 0) {
        const maxScroll = container.offsetHeight - window.innerHeight;
        const currentProgress = (window.scrollY - container.offsetTop) / maxScroll;
        const projectedProgress = (window.scrollY + e.deltaY - container.offsetTop) / maxScroll;

        if (currentProgress < 0.72 && projectedProgress >= 0.72) {
          e.preventDefault();
          triggerLock();
        }
      }
    };

    // Mobile Touch Interceptor
    const handleTouchStart = (e) => {
      touchStartYRef.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      const currentY = e.touches[0].clientY;
      const deltaY = touchStartYRef.current - currentY; // Positive = scrolling down

      if (isLockedRef.current) {
        if (deltaY < 0) {
          isLockedRef.current = false;
          return;
        }
        if (!unlockReadyRef.current) {
          e.preventDefault();
          return;
        }
        isLockedRef.current = false;
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      unsubscribe();
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [scrollYProgress]);

  // Animations (0.72 tak sab complete ho jayega, aur lock point par exact visible rahega)
  const maskOpacity = useTransform(smoothProgress, [0.02, 0.18], [0, 1], { clamp: true });

  const imageCutoutScale = useTransform(
    smoothProgress,
    [0.05, 0.25, 0.45, 0.62],
    [32, 10, 2.5, 1],
    { clamp: true }
  );

  const imageOpacity = useTransform(smoothProgress, [0.38, 0.60], [0, 1], { clamp: true });

  const textOpacity = useTransform(smoothProgress, [0.50, 0.70], [0, 1], { clamp: true });
  const textBlur = useTransform(smoothProgress, [0.50, 0.70], ['blur(12px)', 'blur(0px)'], { clamp: true });
  const textScale = useTransform(smoothProgress, [0.50, 0.70], [0.92, 1], { clamp: true });
  const textY = useTransform(smoothProgress, [0.50, 0.70], [35, 0], { clamp: true });
  const textPointerEvents = useTransform(smoothProgress, (val) => (val < 0.60 ? 'none' : 'auto'));

  return (
    <div
      ref={containerRef}
      style={{ fontFamily: "'ITC Avant Garde Gothic', sans-serif" }}
      className="relative h-[600vh] bg-[#fafbfc] font-avant overflow-x-clip"
    >
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden font-avant">
        
        {/* Background Video */}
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

        {/* SVG Knockout Mask */}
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

        {/* Center Logo / Image */}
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

        {/* Text Content */}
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
          <div className="w-full flex-1 flex flex-col justify-center gap-16 sm:gap-4 md:gap-0 md:justify-center md:grid md:grid-cols-2 items-center pointer-events-auto my-auto font-avant">
            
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

            <div className="h-[270px] sm:h-[300px] w-full block md:hidden pointer-events-none" />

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