import React, { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
  useMotionValueEvent,
} from "framer-motion";
import { LuArrowRight } from "react-icons/lu";

/* =========================================================================
   1. STACK SPREAD SECTION DATA & HELPERS
   ========================================================================= */

const IMG = {
  plane: "https://pub-8abee449136941f5b0a1cd2c014534e9.r2.dev/vault-listing-images/assets-images/stack-spread/img1.png",
  painting: "https://pub-8abee449136941f5b0a1cd2c014534e9.r2.dev/vault-listing-images/assets-images/stack-spread/img2.png",
  breaker: "https://pub-8abee449136941f5b0a1cd2c014534e9.r2.dev/vault-listing-images/assets-images/stack-spread/img3.png",
  dog: "https://pub-8abee449136941f5b0a1cd2c014534e9.r2.dev/vault-listing-images/assets-images/stack-spread/img4.png",
  footballer: "https://pub-8abee449136941f5b0a1cd2c014534e9.r2.dev/vault-listing-images/assets-images/stack-spread/img5.png",
  jacket: "https://pub-8abee449136941f5b0a1cd2c014534e9.r2.dev/vault-listing-images/assets-images/stack-spread/img6.png",
  meadow: "https://pub-8abee449136941f5b0a1cd2c014534e9.r2.dev/vault-listing-images/assets-images/stack-spread/img7.png",
  stripes: "https://pub-8abee449136941f5b0a1cd2c014534e9.r2.dev/vault-listing-images/assets-images/stack-spread/img8.png",
};

const SCALE = {
  1: 0.9, 2: 0.8, 3: 0.9, 4: 0.8,
  5: 0.8, 6: 0.9, 7: 0.9, 8: 0.7,
};
const s = (i) => SCALE[i] ?? 1;

const CARDS = [
  {
    item: { src: IMG.stripes, alt: "Colour stripes" },
    stackOffset: { x: -8, y: -10 },
    stackRotate: -18,
    target: { x: -20, y: -34, rotate: 0, scale: s(8), w: 17, h: 22 },
    targetSm: { x: -22, y: -40 },
    z: 2,
  },
  {
    item: { src: IMG.meadow, alt: "Wildflower meadow" },
    stackOffset: { x: 14, y: -10 },
    stackRotate: 20,
    target: { x: 32, y: -30, rotate: 0, scale: s(7), w: 18, h: 32 },
    targetSm: { x: 22, y: -40 },
    z: 3,
  },
  {
    item: { src: IMG.jacket, alt: "Figure in a leather jacket" },
    stackOffset: { x: -16, y: 0 },
    stackRotate: -4,
    target: { x: -36, y: -2, rotate: 0, scale: s(6), w: 15, h: 32 },
    targetSm: { x: -22, y: -19 },
    z: 4,
  },
  {
    item: { src: IMG.footballer, alt: "Footballer mid-kick" },
    stackOffset: { x: 1, y: -10 },
    stackRotate: -2,
    target: { x: 6, y: -32, rotate: 0, scale: s(5), w: 25, h: 30 },
    targetSm: { x: 22, y: -19 },
    z: 5,
  },
  {
    item: { src: IMG.dog, alt: "Terrier in profile" },
    stackOffset: { x: 18, y: 1 },
    stackRotate: 6,
    target: { x: 37, y: 6, rotate: 0, scale: s(4), w: 18, h: 32 },
    targetSm: { x: -22, y: 20 },
    z: 6,
  },
  {
    item: { src: IMG.breaker, alt: "Breakdancer holding a pose" },
    stackOffset: { x: -6, y: 10 },
    stackRotate: 6,
    target: { x: -24, y: 34, rotate: 0, scale: s(3), w: 22, h: 25 },
    targetSm: { x: 22, y: 20 },
    z: 7,
  },
  {
    item: { src: IMG.painting, alt: "Renaissance fresco detail" },
    stackOffset: { x: 8, y: 7 },
    stackRotate: 3,
    target: { x: 2, y: 36, rotate: 0, scale: s(2), w: 20, h: 26 },
    targetSm: { x: -22, y: 40 },
    z: 8,
  },
  {
    item: { src: IMG.plane, alt: "Vintage fighter plane" },
    stackOffset: { x: 20, y: 12 },
    stackRotate: -7,
    target: { x: 30, y: 34, rotate: 0, scale: s(1), w: 16, h: 20 },
    targetSm: { x: 22, y: 40 },
    z: 9,
  },
];

const SCATTER_START = 0.05;
const SCATTER_END = 0.88;
const PARALLAX_X = 2.6;
const PARALLAX_Y = 2.2;
const PARALLAX_SPRING = { stiffness: 90, damping: 22, mass: 0.6 };

const parallaxDepth = (i, total) =>
  total <= 1 ? 1 : 0.55 + (i / (total - 1)) * 0.75;

const SUB = "Digital products, interfaces, and experiences built around people.";

const RESPONSIVE = {
  desktop: {
    scale: null,
    small: false,
    colX: null,
    card: null,
  },
  small: {
    scale: 0.72,
    small: true,
    colX: 22,
    card: { w: 40, h: 20 },
  },
};

function useResponsive() {
  const [r, setR] = useState(RESPONSIVE.desktop);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const read = () => setR(mq.matches ? RESPONSIVE.small : RESPONSIVE.desktop);
    read();
    mq.addEventListener("change", read);
    return () => mq.removeEventListener("change", read);
  }, []);
  return r;
}

function usePointerParallax(active, enabled) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, PARALLAX_SPRING);
  const y = useSpring(rawY, PARALLAX_SPRING);

  useEffect(() => {
    if (!enabled) return;
    if (!active) {
      rawX.set(0);
      rawY.set(0);
      return;
    }
    const onMove = (event) => {
      rawX.set((event.clientX / window.innerWidth) * 2 - 1);
      rawY.set((event.clientY / window.innerHeight) * 2 - 1);
    };
    const onLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [active, enabled, rawX, rawY]);

  return { x, y };
}

function CardFace({ item, cardRadius }) {
  return (
    <div
      className="relative h-full w-full overflow-hidden max-md:rounded-[4vw]"
      style={{ borderRadius: `${cardRadius}px` }}
    >
      <img
        src={item.src}
        alt={item.alt || ""}
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}

function Card({
  card,
  progress,
  reduce,
  clusterRotation,
  scaleMul,
  isSmall,
  colX,
  fixedCard,
  stackScale,
  cardRadius,
  pointer,
  depth,
}) {
  const { item, target } = card;
  const flat = reduce === true;
  const stackRotate = flat ? 0 : clusterRotation ? card.stackRotate ?? 0 : 0;
  const stackOffset = card.stackOffset ?? { x: 0, y: 0 };
  const restScale = scaleMul ?? target.scale ?? 1;
  const sm = isSmall && card.targetSm ? card.targetSm : null;
  const endX = sm ? (colX != null ? Math.sign(sm.x) * colX : sm.x) : target.x;
  const endY = sm ? sm.y : target.y;
  const endRotate = flat || isSmall ? 0 : target.rotate;

  const xPos = useTransform(
    [progress, pointer.x],
    ([p, px]) => {
      const tx = stackOffset.x + (endX - stackOffset.x) * p;
      const drift = depth * p;
      const dx = tx - px * PARALLAX_X * drift;
      return `calc(-50% + ${dx}vw)`;
    }
  );

  const yPos = useTransform(
    [progress, pointer.y],
    ([p, py]) => {
      const ty = stackOffset.y + (endY - stackOffset.y) * p;
      const drift = depth * p;
      const dy = ty - py * PARALLAX_Y * drift;
      return `calc(-50% + ${dy}vh)`;
    }
  );

  const rotate = useTransform(progress, [0, 1], [stackRotate, endRotate]);
  const scale = useTransform(progress, [0, 1], [stackScale, restScale]);

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 will-change-transform"
      style={{
        width: `${fixedCard ? fixedCard.w : target.w}vw`,
        height: `${fixedCard ? fixedCard.h : target.h}vh`,
        zIndex: card.z ?? 1,
        x: xPos,
        y: yPos,
        rotate,
        scale,
      }}
    >
      <CardFace item={item} cardRadius={cardRadius} />
    </motion.div>
  );
}

function StackSpread({
  scrollLength = 300,
  bgColor = "#ececeb",
  clusterRotation = true,
  stackScale = 0.82,
  cardRadius = 8,
  textColor = "#141414",
  textFadeStart = 0.25,
  showScrollHint = true,
  headerHeight = 80, // Header ki height (px me), taaki header overlay na kare
}) {
  const wrapRef = useRef(null);
  const reduce = useReducedMotion();
  const { scale: scaleMul, small: isSmall, colX, card: fixedCard } = useResponsive();

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });

  const progress = useTransform(
    scrollYProgress,
    [0, SCATTER_START, SCATTER_END, 1],
    [0, 0, 1, 1]
  );

  const [spread, setSpread] = useState(false);
  useMotionValueEvent(progress, "change", (p) => {
    setSpread((was) => (was ? p > 0.95 : p >= 0.99));
  });

  const parallaxEnabled = reduce !== true && !isSmall;
  const pointer = usePointerParallax(spread, parallaxEnabled);
  const noScale = reduce === true;

  const copyOpacity = useTransform(progress, [textFadeStart, textFadeStart + 0.35], [0, 1]);
  const copyScale = useTransform(progress, [textFadeStart, 0.9], [0.85, 1]);
  const hintOpacity = useTransform(progress, [0, SCATTER_START], [1, 0]);

  return (
    <section
      ref={wrapRef}
      className="relative w-full"
      style={{
        height: `${scrollLength}vh`,
        backgroundColor: bgColor,
      }}
    >
      {/* 
        Sticky header ke theek niche lock hoga:
        top: headerHeight, height: 100vh - headerHeight
        zIndex: 10 (Header hamesha iske upar z-50 rahega)
      */}
      <div
        className="sticky w-full overflow-hidden flex flex-col justify-center items-center z-10"
        style={{
          top: `${headerHeight}px`,
          height: `calc(100vh - ${headerHeight}px)`,
        }}
      >
        <motion.div
          className="pointer-events-none absolute inset-0 z-[5] flex flex-col items-center justify-center px-6 text-center max-md:px-8"
          style={{ opacity: copyOpacity, scale: noScale ? 1 : copyScale }}
        >
          <h2
            className="w-full whitespace-pre-line text-[4.5vw] font-normal leading-none tracking-tight max-md:text-[10vw]"
            style={{ color: textColor }}
          >
            Design
            <span className="text-[#0d6efd]"> That </span>
            Responds.
          </h2>
          <p
            className="mt-[1.2vw] w-full max-w-[42ch] text-[1.15vw] leading-relaxed tracking-tight max-md:mt-3 max-md:text-[3.6vw]"
            style={{ color: textColor, opacity: 0.6 }}
          >
            {SUB}
          </p>
        </motion.div>

        <div className="absolute inset-0 z-10 pointer-events-none">
          {CARDS.map((card, i) => (
            <Card
              key={i}
              card={card}
              progress={progress}
              reduce={reduce}
              clusterRotation={clusterRotation}
              scaleMul={scaleMul}
              isSmall={isSmall}
              colX={colX}
              fixedCard={fixedCard}
              stackScale={stackScale}
              cardRadius={cardRadius}
              pointer={pointer}
              depth={parallaxEnabled ? parallaxDepth(i, CARDS.length) : 0}
            />
          ))}
        </div>

        {showScrollHint && (
          <motion.div
            className="pointer-events-none absolute inset-x-0 bottom-[3vh] z-20 flex flex-col items-center gap-[0.6vh] text-[0.8vw] font-medium uppercase tracking-[0.2em] max-md:bottom-6 max-md:gap-1 max-md:text-[2.8vw]"
            style={{ color: textColor, opacity: hintOpacity }}
          >
            <span className="text-xl">Scroll</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-bounce max-md:h-[4vw] max-md:w-[4vw]"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </motion.div>
        )}
      </div>
    </section>
  );
}

/* =========================================================================
   2. FEATURED WORK SECTION & WORK CARD
   ========================================================================= */

const itcFontFamily = {
  fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif",
};

const workItems = [
  {
    id: 1,
    slug: 'real-estate-and-construction',
    url: '/industries/real-estate-and-construction',
    type: 'image',
    title: 'Real Estate & Construction',
    tags: 'CONCEPT • WEB • DESIGN • DEVELOPMENT • 3D • ANIMATION',
    src: 'new-images/realestate-feature-image.jpg',
  },
  {
    id: 2,
    slug: 'e-commerce-and-d2c-brands',
    url: '/industries/e-commerce-and-d2c-brands',
    type: 'image',
    title: 'E-Commerce & D2C Brands',
    tags: 'CONCEPT • WEB • DESIGN • DEVELOPMENT • 3D • ANIMATION',
    src: 'new-images/product-feature-image.jpg',
  },
  {
    id: 3,
    slug: 'healthcare-and-hospitals',
    url: '/industries/healthcare-and-hospitals',
    type: 'image',
    title: 'Healthcare & Hospitals',
    tags: 'CONCEPT • WEB • DESIGN • DEVELOPMENT • 3D • ANIMATION',
    src: 'new-images/marketing-feature-image.jpg',
  },
  {
    id: 4,
    slug: 'education-and-edtech',
    url: '/industries/education-and-edtech',
    type: 'image',
    title: 'Education & EdTech',
    tags: 'CONCEPT • WEB • DESIGN • DEVELOPMENT • 3D • ANIMATION',
    src: 'new-images/education-feature-image.webp',
  },
  {
    id: 5,
    slug: 'hotels-and-travels',
    url: '/industries/hotels-and-travels',
    title: 'Hotels & Travels', // "Hotals" spelling correct ki gayi hai
    type: 'image',
    tags: 'CONCEPT • WEB • DESIGN • DEVELOPMENT • 3D • ANIMATION',
    src: 'new-images/hotels-and-travels.webp',
  },
  {
    id: 6,
    slug: 'beauty-wellness-and-personal-care',
    url: '/industries/beauty-wellness-and-personal-care',
    type: 'image',
    title: 'Beauty, Wellness & Personal Care',
    tags: 'CONCEPT • WEB • DESIGN • DEVELOPMENT • 3D • ANIMATION',
    src: 'new-images/beauty-wellness-and-personal-care.webp',
  },
];

function WorkCard({ item }) {
  const cardRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "center center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 55,
    damping: 20,
    restDelta: 0.001,
  });

  const cardY = useTransform(smoothProgress, [0, 1], [80, 0]);
  const cardScale = useTransform(smoothProgress, [0, 1], [0.93, 1]);
  const cardOpacity = useTransform(smoothProgress, [0, 0.3, 1], [0.3, 0.85, 1]);
  const mediaScale = useTransform(smoothProgress, [0, 1], [1.14, 1.02]);

  return (
    <div ref={cardRef} className="w-full col-span-1">
      <Link
        to={`/industries/${item.slug}`}
        className="block group will-change-transform no-underline"
      >
        <motion.div
          style={{
            y: cardY,
            scale: cardScale,
            opacity: cardOpacity,
          }}
          className="w-full will-change-transform"
        >
          <div className="relative w-full rounded-2xl sm:rounded-[32px] overflow-hidden bg-slate-100 border border-slate-200/80 shadow-[0_15px_35px_rgba(0,0,0,0.04)] h-[36vh] sm:h-[48vh] md:h-[54vh] lg:h-[60vh]">
            <motion.div
              style={{
                scale: mediaScale,
              }}
              className="absolute inset-0 w-full h-full will-change-transform"
            >
              {item.type === "video" ? (
                <video
                  src={item.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover select-none pointer-events-none"
                />
              ) : (
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover select-none pointer-events-none"
                />
              )}
            </motion.div>
          </div>

          <div className="pt-4 sm:pt-6 text-center md:text-left">
            <p className="text-[10px] sm:text-xs tracking-[0.18em] text-[#0A95DC] uppercase font-semibold">
              {item.tags}
            </p>

            <div className="flex items-center justify-center md:justify-start mt-1.5 overflow-hidden">
              <span className="hidden md:inline-flex items-center text-xl sm:text-3xl text-[#0A95DC] opacity-0 -translate-x-3 w-0 group-hover:w-6 sm:group-hover:w-8 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-out shrink-0">
                <LuArrowRight />
              </span>

              <h3 className="text-xl sm:text-3xl lg:text-4xl font-normal text-[#003142] tracking-tight group-hover:text-[#0A95DC] md:group-hover:translate-x-1.5 transition-all duration-300">
                {item.title}
              </h3>
            </div>
          </div>
        </motion.div>
      </Link>
    </div>
  );
}

/* =========================================================================
   3. MAIN EXPORT
   ========================================================================= */

export default function PortfolioPage() {
  return (
    <main
      style={itcFontFamily}
      className="relative w-full min-h-screen bg-[#FAFBFD] text-slate-900 select-none overflow-clip"
    >
      {/* 
        Header Overlay Fix:
        headerHeight={80} pass kiya hai (agar aapka navbar 70px ya 90px hai to yahan adjust kar sakte hain).
      */}
      <StackSpread headerHeight={80} />

      {/* FEATURED WORK GRID SECTION */}
      <section className="relative bg-[#FAFBFD] py-16 sm:py-24 md:py-28 overflow-hidden z-20">
        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-10 md:px-16 lg:px-20">
          <div className="w-full flex flex-col md:flex-row items-center md:items-start justify-between gap-4 sm:gap-6 md:gap-8 pb-10 sm:pb-14 mb-8 sm:mb-12 text-center md:text-left border-b border-slate-200/80">
            <div className="w-full md:w-auto">
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#0A95DC] font-semibold block mb-2">
                Selected Projects
              </span>
              <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight text-[#003142] leading-tight">
                Featured Work
              </h2>
            </div>

            <div className="w-full md:max-w-md md:text-right flex justify-center md:justify-end">
              <p className="text-[11px] sm:text-xs md:text-sm tracking-widest uppercase leading-relaxed text-slate-500 font-medium max-w-sm sm:max-w-md md:max-w-none">
                A selection of immersive digital experiences created for ambitious brands and forward-thinking teams.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-14 gap-y-12 sm:gap-y-16 md:gap-y-20 items-start">
            {workItems.map((item) => (
              <WorkCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}