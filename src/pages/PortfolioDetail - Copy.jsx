import React, { useRef, useState, useLayoutEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowLeft, Play } from "lucide-react";

const itcStyle = { fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif" };

const projectDatabase = {
  "kinetic-motion-system": {
    title: "Devin AI",
    desc: "We partnered with Cognition AI to create a modern website for Devin, their AI software engineer. The challenge was to communicate a complex AI product in a way that felt clear, sleek, and accessible.\n\nThrough subtle storytelling, animation, and interactive design, we introduced Devin's features in a more engaging way and created a polished experience that felt both advanced and approachable.",
    services: ["Concept", "Web Design", "Web Development", "3D Design", "WebGL"], 
    images: [
      { id: "img1", src: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1400&q=80", alt: "Devin AI - Hero Section" },
      { id: "img2", src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80", alt: "Devin AI - Feature 1" },
      { id: "img3", src: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1400&q=80", alt: "Devin AI - Feature 2" },
      { id: "img4", src: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1400&q=80", alt: "Devin AI - Feature 3" },
      { id: "img5", src: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80", alt: "Devin AI - Feature 4" }
    ],
    reels: [
      { id: "reel1", src: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80", link: "https://www.instagram.com/reel/beingingenious/", alt: "Devin AI - Reel 1" },
      { id: "reel2", src: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80", link: "https://www.instagram.com/reel/beingingenious/", alt: "Devin AI - Reel 2" },
      { id: "reel3", src: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80", link: "https://www.instagram.com/reel/beingingenious/", alt: "Devin AI - Reel 3" },
      { id: "reel4", src: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80", link: "https://www.instagram.com/reel/beingingenious/", alt: "Devin AI - Reel 4" },
      { id: "reel5", src: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80", link: "https://www.instagram.com/reel/beingingenious/", alt: "Devin AI - Reel 5" },
      { id: "reel6", src: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80", link: "https://www.instagram.com/reel/beingingenious/", alt: "Devin AI - Reel 6" },
      { id: "reel7", src: "https://images.unsplash.com/photo-1581291518655-9523c932dedb?auto=format&fit=crop&w=800&q=80", link: "https://www.instagram.com/reel/beingingenious/" }
    ],
    videos: [
      { id: "vid1", src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=80", link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", alt: "Devin AI - Video 1" },
      { id: "vid2", src: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1600&q=80", link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", alt: "Devin AI - Video 2" },
      { id: "vid3", src: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1600&q=80", link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", alt: "Devin AI - Video 3" }
    ]
  }
};

function MediaCardItem({ item, itemWidthClass, aspectClass, isVideo, isReel }) {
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

  const cardY = useTransform(smoothProgress, [0, 1], [16, 0]);
  const cardScale = useTransform(smoothProgress, [0, 1], [0.96, 1]);
  const mediaScale = useTransform(smoothProgress, [0, 1], [1.12, 1.02]);

  const CardBody = (
    <div
      className={`relative w-full ${aspectClass} rounded-[1.6rem] sm:rounded-[2rem] overflow-hidden bg-slate-100 border border-slate-200/90 shadow-[0_15px_35px_rgba(0,0,0,0.05)] flex items-center justify-center`}
    >
      <motion.div
        style={{ scale: mediaScale }}
        className="absolute inset-0 w-full h-full will-change-transform"
      >
        <img
          src={item.src}
          alt={item.alt || ""}
          className="w-full h-full object-cover filter brightness-[0.98] group-hover:scale-105 transition-transform duration-500 ease-out select-none pointer-events-none"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none z-10" />

      {(isVideo || isReel) && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
          <div className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-[#003142] group-hover:scale-110 group-hover:bg-white transition-all shadow-md">
            <Play size={isVideo ? 18 : 15} className="ml-0.5 fill-[#003142]" />
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div
      ref={cardRef}
      className={`shrink-0 ${itemWidthClass} flex items-center justify-center group select-none`}
    >
      <motion.div
        style={{
          y: cardY,
          scale: cardScale,
        }}
        className="w-full will-change-transform flex items-center justify-center"
      >
        {item.link ? (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full cursor-pointer no-underline focus:outline-none"
          >
            {CardBody}
          </a>
        ) : (
          <div className="w-full cursor-default">{CardBody}</div>
        )}
      </motion.div>
    </div>
  );
}

function HorizontalPinnedTrack({ title, subtitle, items, itemWidthClass, aspectClass, isVideo, isReel }) {
  const targetRef = useRef(null);
  const trackRef = useRef(null);
  const [maxDistance, setMaxDistance] = useState(0);

  useLayoutEffect(() => {
    const updateDimensions = () => {
      if (!trackRef.current) return;
      const trackW = trackRef.current.scrollWidth;
      const windowW = window.innerWidth;
      const endPadding = windowW < 768 ? 24 : 64;
      const dist = Math.max(0, trackW - windowW + endPadding);
      setMaxDistance(dist);
    };

    updateDimensions();
    const t = setTimeout(updateDimensions, 200);
    window.addEventListener("resize", updateDimensions);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", updateDimensions);
    };
  }, [items]);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start 75%", "end 25%"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 26,
    restDelta: 0.001
  });

  // 0 se -maxDistance: Sirf aur sirf Right-to-Left slide
  const x = useTransform(smoothProgress, [0, 1], [0, -maxDistance]);

  return (
    <div 
      ref={targetRef} 
      className="relative w-full h-auto sm:h-[220vh] py-6 sm:py-0"
    > 
      <div className="relative sm:sticky sm:top-0 w-full h-auto sm:h-screen flex flex-col justify-center overflow-hidden pt-2 sm:pt-[40px] pb-2 sm:pb-6">
        
        {/* Header Bar */}
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 flex items-center justify-between text-xs capitalize tracking-[0.25em] text-[#0A95DC] mb-3 sm:mb-6 shrink-0">
          <span>{subtitle}</span>
          <span className="text-slate-400 font-sans tracking-normal lowercase">{title}</span>
        </div>

        {/* Right-To-Left Moving Stream */}
        <div className="relative w-full flex items-center overflow-hidden py-1">
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex items-center gap-5 sm:gap-6 px-6 sm:px-12 will-change-transform"
          >
            {items.map((item) => (
              <MediaCardItem
                key={item.id}
                item={item}
                itemWidthClass={itemWidthClass}
                aspectClass={aspectClass}
                isVideo={isVideo}
                isReel={isReel}
              />
            ))}
          </motion.div>
        </div>

      </div>
    </div>
  );
}

export default function PortfolioDetail() {
  const { slug } = useParams();
  const project = projectDatabase[slug] || projectDatabase["kinetic-motion-system"];

  return (
    <>
      <Helmet>
        <title>Portfolio Details</title>
        <meta name="description" content="Welcome to the home page of my website." />
        <link rel="canonical" href="https://example.com/" />
      </Helmet>

      <div style={itcStyle} className="w-full bg-[#FAFBFD] text-slate-900 select-none relative pt-20 sm:pt-24 pb-8 sm:pb-0">
        <div className="fixed top-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-[#0A95DC]/10 to-[#830FBC]/10 rounded-full blur-[140px] pointer-events-none z-0" />
        <div className="fixed inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:28px_28px] opacity-35 pointer-events-none z-0" />
        
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 py-2 flex items-center justify-between text-xs font-normal text-slate-400 capitalize tracking-[0.25em] relative z-20">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-slate-500 hover:text-[#0A95DC] transition-colors no-underline text-xs"
          >
            <ArrowLeft size={14} />
            <span>Back</span>
          </Link>
          <span className="flex items-center gap-2 text-slate-400">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0A95DC] animate-ping" />
            Scroll down to explore
          </span>
        </div>

        <section className="relative w-full max-w-7xl mx-auto px-6 sm:px-12 pt-6 pb-6 sm:pb-12 flex flex-col items-start text-left z-20">
          <span className="text-xs capitalize tracking-[0.25em] text-[#0A95DC] block mb-3">
            Case Study
          </span>
          <h1 className="text-3xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-[#003142] capitalize leading-[1.05] mb-5">
            {project.title}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base font-normal leading-relaxed whitespace-pre-line max-w-3xl mb-6">
            {project.desc}
          </p>
          <div className="w-full pt-4 border-t border-slate-200/80">
            <span className="text-[10px] capitalize tracking-[0.25em] text-[#0A95DC] block mb-2">
              SERVICES
            </span>
            <div className="flex flex-wrap gap-2 text-xs text-slate-600 font-normal">
              {project.services.map((srv, idx) => (
                <span key={idx} className="bg-white border border-slate-200/80 px-3 py-1 rounded-md text-[11px] shadow-sm">
                  {srv}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 1. Images: Aspect 4/5 */}
        <HorizontalPinnedTrack
          title="Creative"
          subtitle="01 // IMAGES"
          items={project.images}
          itemWidthClass="w-[82vw] sm:w-[320px] lg:w-[calc((100vw-7rem)/3)] max-w-[400px]"
          aspectClass="aspect-[4/5]"
          isVideo={false}
          isReel={false}
        />

        {/* 2. Reels: Aspect 9/16 */}
        <HorizontalPinnedTrack
          title="Social Stories"
          subtitle="02 // REELS"
          items={project.reels}
          itemWidthClass="w-[72vw] sm:w-[260px] lg:w-[calc((100vw-7rem)/3)] max-w-[320px]"
          aspectClass="aspect-[9/16]"
          isVideo={false}
          isReel={true}
        />

        {/* 3. Videos: Aspect 16/9 */}
        <HorizontalPinnedTrack
          title="Film & Motion"
          subtitle="03 // VIDEOS"
          items={project.videos}
          itemWidthClass="w-[88vw] sm:w-[48vw] lg:w-[calc((100vw-5rem)/2)] max-w-[560px]"
          aspectClass="aspect-[16/9]"
          isVideo={true}
          isReel={false}
        /> 
      </div>
    </>
  );
}