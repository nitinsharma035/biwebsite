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
    tags: 'WEB • DESIGN • DEVELOPMENT • ANIMATION',
    src: 'new-images/realestate-feature-image.jpg',
  },
  {
    id: 2,
    slug: 'e-commerce-and-d2c-brands',
    url: '/industries/e-commerce-and-d2c-brands',
    type: 'image',
    title: 'E-Commerce & D2C Brands',
    tags: 'WEB • DESIGN • DEVELOPMENT • ANIMATION',
    src: 'new-images/product-feature-image.jpg',
  },
  {
    id: 3,
    slug: 'healthcare-and-hospitals',
    url: '/industries/healthcare-and-hospitals',
    type: 'image',
    title: 'Healthcare & Hospitals',
    tags: 'WEB • DESIGN • DEVELOPMENT • ANIMATION',
    src: 'new-images/marketing-feature-image.jpg',
  },
  {
    id: 4,
    slug: 'education-and-edtech',
    url: '/industries/education-and-edtech',
    type: 'image',
    title: 'Education & EdTech',
    tags: 'WEB • DESIGN • DEVELOPMENT • ANIMATION',
    src: 'new-images/education-feature-image.webp',
  },
  {
    id: 5,
    slug: 'hotels-and-travels',
    url: '/industries/hotels-and-travels',
    title: 'Hotels & Travels',
    type: 'image',
    tags: 'WEB • DESIGN • DEVELOPMENT • ANIMATION',
    src: 'new-images/hotels-and-travels.webp',
  },
  {
    id: 6,
    slug: 'beauty-wellness-and-personal-care',
    url: '/industries/beauty-wellness-and-personal-care',
    type: 'image',
    title: 'Beauty, Wellness & Personal Care',
    tags: 'WEB • DESIGN • DEVELOPMENT • ANIMATION',
    src: 'new-images/beauty-wellness-and-personal-care.webp',
  },
];

function WorkCard({ item, index, total }) {
  const cardRef = useRef(null);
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

  const cardY = useTransform(smoothProgress, [0, 1], [90, 0]);
  const cardScale = useTransform(smoothProgress, [0, 1], [0.93, 1]);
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

  const imageX = useTransform(mouseX, [-0.5, 0.5], [-22, 22]);
  const imageY = useTransform(mouseY, [-0.5, 0.5], [-22, 22]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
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
    <article
      ref={cardRef}
      className="w-full col-span-1"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link
        to={item.url || `/industries/${item.slug}`}
        aria-label={`Explore ${item.title}`}
        className="block group will-change-transform no-underline focus:outline-none focus-visible:ring-4 focus-visible:ring-[#38bdf8] rounded-2xl sm:rounded-[32px]"
      >
        <motion.div
          style={{
            y: cardY,
            scale: cardScale,
            opacity: cardOpacity,
          }}
          className="w-full will-change-transform rounded-2xl sm:rounded-[32px]"
        > 
          <div className="relative w-full rounded-2xl sm:rounded-[32px] overflow-hidden h-[44vh] sm:h-[56vh] md:h-[72vh]  border transition-all duration-500">
          
            {/* Parallax Media Wrapper */}
            <motion.div
              style={{
                x: imageX,
                y: imageY,
              }}
              className="absolute -inset-3 sm:-inset-[28px] w-[calc(100%+24px)] sm:w-[calc(100%+56px)] h-[calc(100%+24px)] sm:h-[calc(100%+56px)] will-change-transform scale-105 group-hover:scale-110 transition-transform duration-700 ease-out pointer-events-none"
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

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/25 pointer-events-none transition-opacity duration-500" />
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#38bdf8]/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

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
              className="hidden lg:flex fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none items-center gap-1.5 px-4 py-2 rounded-full bg-[#38bdf8] text-slate-950 text-[11px] tracking-[0.18em] uppercase"
            >
              <span>Explore</span>
              <LuArrowUpRight className="text-sm stroke-[2.5]" />
            </motion.div>

            <div className="relative z-10 w-full h-full p-5 sm:p-8 md:p-12 flex flex-col justify-between pointer-events-none font-avant">

              <div className="flex items-start justify-between gap-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white text-xs sm:text-sm font-medium tracking-widest">
                  <span className="text-[#38bdf8]">{formattedIndex}</span>
                  <span className="text-white/40">/</span>
                  <span className="text-white/70">{formattedTotal}</span>
                </div>

                <div className="hidden sm:flex flex-wrap justify-end gap-1.5 max-w-md">
                  {tagList.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full text-[10px] md:text-[11px] tracking-[0.14em] uppercase text-white/90 bg-slate-950/40 backdrop-blur-md border border-white/10 group-hover:border-[#38bdf8]/40 group-hover:bg-slate-950/65 transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div> 
              <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pt-6 border-t border-white/15 group-hover:border-white/30 transition-colors duration-500">
                <div className="max-w-2xl">
                  <p className="sm:hidden text-[10px] tracking-[0.16em] text-[#38bdf8] uppercase mb-1.5 line-clamp-1">
                    {item.tags}
                  </p>

                  <h3 className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl text-white tracking-normal leading-[1.08] group-hover:translate-x-1.5 transition-transform duration-400 ease-out">
                    {item.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-3 shrink-0">
                  <span className="text-xs sm:text-sm uppercase tracking-[0.2em] text-white/80 group-hover:text-[#38bdf8] transition-colors duration-300">
                    View Industry
                  </span>
                  <span className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 group-hover:bg-[#38bdf8] group-hover:border-[#38bdf8] text-white group-hover:text-slate-950 flex items-center justify-center text-lg sm:text-2xl transition-all duration-300 ease-out group-hover:scale-105">
                    <LuArrowRight className="group-hover:translate-x-0.5 transition-transform duration-300" />
                  </span>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </Link>
    </article>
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
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight text-slate-900 leading-none">
              Our Industries
            </h2>
          </div>

          <div className="max-w-md md:text-right">
            <p className="text-xs sm:text-sm tracking-[0.14em] uppercase leading-relaxed text-slate-500 font-medium">
              A selection of immersive digital experiences created for ambitious brands and forward thinking teams.
            </p>
          </div>
        </div> 

        <div className="grid grid-cols-1 gap-y-10 sm:gap-y-16 md:gap-y-24 items-start">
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