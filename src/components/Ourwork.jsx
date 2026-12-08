import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from 'framer-motion';
import { LuArrowRight, LuArrowUpRight } from 'react-icons/lu';

const workItems = [
  {
    id: 1,
    slug: 'real-estate-and-construction',
    url: '/industries/real-estate-and-construction',
    type: 'image',
    title: 'Real Estate & Construction',
    subtitle: 'Architectural Storytelling & Lead Funnels',
    description:
      'Transforming residential and commercial developments into high-trust digital destinations with interactive project showcases, virtual walkthroughs, and conversion-engineered buyer journeys.',
    tags: 'WEB • DESIGN • DEVELOPMENT • ANIMATION',
    src: 'new-images/realestate-feature-image.jpg',
  },
  {
    id: 2,
    slug: 'e-commerce-and-d2c-brands',
    url: '/industries/e-commerce-and-d2c-brands',
    type: 'image',
    title: 'E-Commerce & D2C Brands',
    subtitle: 'High-Converting Storefronts & Brand Scaling',
    description:
      'Building fast, visually distinct online stores and product launch experiences designed to turn casual browsers into loyal repeat customers.',
    tags: 'WEB • DESIGN • DEVELOPMENT • ANIMATION',
    src: 'new-images/product-feature-image.jpg',
  },
  {
    id: 3,
    slug: 'healthcare-and-hospitals',
    url: '/industries/healthcare-and-hospitals',
    type: 'image',
    title: 'Healthcare & Hospitals',
    subtitle: 'Patient-First Digital Ecosystems',
    description:
      'Creating accessible, credible healthcare platforms with seamless appointment booking, clear department navigation, and human-centered brand communication.',
    tags: 'WEB • DESIGN • DEVELOPMENT • ANIMATION',
    src: 'new-images/healthcare-hospitality.png',
  },
  {
    id: 4,
    slug: 'education-and-edtech',
    url: '/industries/education-and-edtech',
    type: 'image',
    title: 'Education & EdTech',
    subtitle: 'Modern Campuses & Admissions Growth',
    description:
      'Helping schools, universities, and learning platforms tell their story with clarity while streamlining student inquiries and admission funnels.',
    tags: 'WEB • DESIGN • DEVELOPMENT • ANIMATION',
    src: 'new-images/education-feature-image.webp',
  },
  {
    id: 5,
    slug: 'hotels-and-travels',
    url: '/industries/hotels-and-travels',
    title: 'Hotels & Travels',
    type: 'image',
    subtitle: 'Immersive Hospitality & Direct Bookings',
    description:
      'Capturing the atmosphere of luxury stays, resorts, and travel experiences through cinematic visuals and friction-free direct booking flows.',
    tags: 'WEB • DESIGN • DEVELOPMENT • ANIMATION',
    src: 'new-images/hotels-and-travels.webp',
  },
  {
    id: 6,
    slug: 'beauty-wellness-and-personal-care',
    url: '/industries/beauty-wellness-and-personal-care',
    type: 'image',
    title: 'Beauty, Wellness & Personal Care',
    subtitle: 'Aesthetic Identities & Lifestyle Campaigns',
    description:
      'Crafting sensorial digital experiences, editorial product showcases, and high-engagement brand worlds for modern beauty and wellness labels.',
    tags: 'WEB • DESIGN • DEVELOPMENT • ANIMATION',
    src: 'new-images/beauty-wellness-and-personal-care.webp',
  },
];

function WorkCard({ item, index, total }) {
  const cardRef = useRef(null);
  const mediaBoxRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // Scroll entrance animation
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center center'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 22,
    restDelta: 0.001,
  });

  const cardY = useTransform(smoothProgress, [0, 1], [70, 0]);
  const cardScale = useTransform(smoothProgress, [0, 1], [0.95, 1]);
  const cardOpacity = useTransform(smoothProgress, [0, 0.25, 1], [0.25, 0.9, 1]);

  // Mouse parallax & floating cursor tracking
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 120, damping: 22 });
  const mouseY = useSpring(y, { stiffness: 120, damping: 22 });
  const smoothCursorX = useSpring(cursorX, { stiffness: 250, damping: 25 });
  const smoothCursorY = useSpring(cursorY, { stiffness: 250, damping: 25 });

  const imageX = useTransform(mouseX, [-0.5, 0.5], [-18, 18]);
  const imageY = useTransform(mouseY, [-0.5, 0.5], [-18, 18]);

  const handleMouseMove = (e) => {
    if (!mediaBoxRef.current) return;
    const rect = mediaBoxRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;

    x.set(clientX / width - 0.5);
    y.set(clientY / height - 0.5);

    cursorX.set(clientX);
    cursorY.set(clientY);
  };

  const handleMouseEnter = () => setIsHovered(true);

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  const tagList = item.tags
    ? item.tags.split('•').map((tag) => tag.trim()).filter(Boolean)
    : [];

  const formattedIndex = String(index + 1).padStart(2, '0');
  const formattedTotal = String(total).padStart(2, '0');

  return (
    <motion.article
      ref={cardRef}
      style={{
        y: cardY,
        scale: cardScale,
        opacity: cardOpacity,
      }}
      className="w-full will-change-transform pb-10 sm:pb-14 border-b border-slate-200/80 last:border-b-0 last:pb-0"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
        
        {/* ================= LEFT: COMPACT IMAGE CARD ================= */}
        <div
          ref={mediaBoxRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="lg:col-span-7 w-full"
        >
          <Link
            to={item.url || `/industries/${item.slug}`}
            aria-label={`Explore ${item.title}`}
            className="block group no-underline focus:outline-none focus-visible:ring-4 focus-visible:ring-[#38bdf8] rounded-2xl sm:rounded-[28px]"
          >
            <div className="relative w-full rounded-2xl sm:rounded-[28px] overflow-hidden h-[32vh] sm:h-[42vh] md:h-[46vh] xl:h-[50vh] border border-slate-200/80 shadow-sm transition-all duration-500">
              {/* Parallax Media Wrapper */}
              <motion.div
                style={{
                  x: imageX,
                  y: imageY,
                }}
                className="absolute -inset-3 sm:-inset-[24px] w-[calc(100%+24px)] sm:w-[calc(100%+48px)] h-[calc(100%+24px)] sm:h-[calc(100%+48px)] will-change-transform scale-105 group-hover:scale-110 transition-transform duration-700 ease-out pointer-events-none"
              >
                {item.type === 'video' ? (
                  <video
                    src={item.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover object-center select-none"
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center select-none"
                  />
                )}
              </motion.div>

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/15 to-slate-950/20 pointer-events-none transition-opacity duration-500" />
              <div className="absolute -top-28 -right-28 w-80 h-80 bg-[#38bdf8]/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              {/* Floating Magnetic Cursor Badge */}
              <motion.div
                style={{
                  x: smoothCursorX,
                  y: smoothCursorY,
                }}
                animate={{
                  scale: isHovered ? 1 : 0,
                  opacity: isHovered ? 1 : 0,
                }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="hidden lg:flex absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none items-center gap-1.5 px-4 py-2 rounded-full bg-[#38bdf8] text-slate-950 text-[11px] font-semibold tracking-[0.18em] uppercase shadow-lg"
              >
                <span>Explore</span>
                <LuArrowUpRight className="text-sm stroke-[2.5]" />
              </motion.div>

              {/* Top Index Pill inside Image */}
              <div className="relative z-10 w-full h-full p-4 sm:p-6 md:p-8 flex flex-col justify-between pointer-events-none font-avant">
                <div className="flex items-start justify-between">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/45 backdrop-blur-md border border-white/15 text-white text-xs sm:text-sm font-medium tracking-widest">
                    <span className="text-[#38bdf8]">{formattedIndex}</span>
                    <span className="text-white/40">/</span>
                    <span className="text-white/80">{formattedTotal}</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* ================= RIGHT: CATEGORY TEXT & DETAILS ================= */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-4 sm:space-y-5 font-avant">
          {/* Category Subtitle */}
          <div className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0d6efd]" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#0d6efd]">
              {item.subtitle}
            </span>
          </div>

          {/* Category Heading */}
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-normal text-slate-900 tracking-tight leading-[1.15]">
            {item.title}
          </h3>

          {/* Category Description */}
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            {item.description}
          </p>

          {/* Service Tags */}
          <div className="flex flex-wrap gap-2 pt-1">
            {tagList.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-full text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-slate-600 bg-white border border-slate-200/90 font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Link */}
          <div className="pt-2 sm:pt-3">
            <Link
              to={item.url || `/industries/${item.slug}`}
              className="group inline-flex items-center gap-3 text-xs sm:text-sm font-normal uppercase tracking-[0.18em] text-slate-900 hover:text-[#0d6efd] transition-colors duration-300 no-underline"
            >
              <span>View Industry</span>
              <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-slate-900 text-white group-hover:bg-[#0d6efd] flex items-center justify-center text-base sm:text-lg transition-all duration-300 group-hover:scale-105">
                <LuArrowRight className="group-hover:translate-x-0.5 transition-transform duration-300" />
              </span>
            </Link>
          </div>
        </div>

      </div>
    </motion.article>
  );
}

export default function OurWorkSection() {
  return (
    <section
      style={{ fontFamily: "'ITC Avant Garde Gothic', sans-serif" }}
      className="relative bg-[#fafbfc] py-16 sm:py-20 md:py-28 overflow-hidden font-avant"
    >
      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-10 md:px-16 lg:px-20 font-avant">
        <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-10 pb-10 sm:pb-14 mb-10 sm:mb-16 border-b border-slate-200/80">
          <div>
            <div className="inline-flex items-center gap-2.5 mb-3 sm:mb-4">
              <span className="w-2 h-2 rounded-full bg-[#38bdf8]" />
              <span className="text-[11px] sm:text-xs tracking-[0.22em] uppercase text-slate-500">
                Sectors We Transform
              </span>
            </div>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-[800] tracking-tight text-slate-900 leading-none">
              Our Industries
            </h2>
          </div>

          <div className="max-w-md md:text-right">
            <p className="text-xs sm:text-sm tracking-[0.14em] uppercase leading-relaxed text-slate-500 font-medium">
              A selection of immersive digital experiences created for ambitious brands and forward thinking teams.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-y-10 sm:gap-y-14 md:gap-y-16 items-start">
          {workItems.map((item, index) => (
            <WorkCard
              key={item.id}
              item={item}
              index={index}
              total={workItems.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}