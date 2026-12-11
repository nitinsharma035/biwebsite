import React, { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  CheckCircle2,
  Sparkles,
  Video,
  TrendingUp,
  HeartHandshake,
  ArrowRight
} from "lucide-react";

const itcStyle = { fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', 'Satoshi', sans-serif" };
const beautyVideos = [
  {
    id: "v1",
    title: "Skincare Brand Launch Film",
    duration: "02:15",
    link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "v2",
    title: "Luxury Salon & Spa Walkthrough",
    duration: "03:40",
    link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "v3",
    title: "Creator Skincare Routine UGC",
    duration: "01:15",
    link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "v4",
    title: "Aesthetic Clinic Transformation",
    duration: "04:05",
    link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "v5",
    title: "Wellness & Ayurveda Product Shoot",
    duration: "02:30",
    link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80"
  }
];
const creativeImages = [
  {
    id: "c1",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80",
    alt: "Skincare Serum Campaign Creative 1"
  },
  {
    id: "c2",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
    alt: "Luxury Salon Offer Creative 2"
  },
  {
    id: "c3",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80",
    alt: "Cosmetics Product Launch Creative 3"
  },
  {
    id: "c4",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
    alt: "Wellness Spa Ritual Creative 4"
  },
  {
    id: "c5",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80",
    alt: "Organic Personal Care Creative 5"
  },
  {
    id: "c6",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
    alt: "Makeup & Bridal Studio Creative 6"
  }
];
const solutions = [
  {
    icon: Sparkles,
    title: "Beauty & Wellness Branding",
    desc: "Aesthetic visual identity, packaging storytelling, and aspirational positioning for skincare, salon, and wellness brands."
  },
  {
    icon: Video,
    title: "UGC, Tutorials & Reels",
    desc: "Texture shots, influencer routines, before-after transformations, and high-retention Instagram reels."
  },
  {
    icon: TrendingUp,
    title: "E-Commerce & Booking Ads",
    desc: "High-converting Meta, Google & YouTube campaigns built to scale online D2C orders and salon/clinic appointments."
  },
  {
    icon: HeartHandshake,
    title: "Retention & Loyalty CRM",
    desc: "Automated WhatsApp refill reminders, membership renewals, and personalized customer retention flows."
  }
];
const bottomReels = [
  {
    id: "r1",
    title: "Skincare Texture Reel",
    link: "https://www.instagram.com/reels/",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "r2",
    title: "Bridal Makeover Vlog",
    link: "https://www.instagram.com/reels/",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "r3",
    title: "Creator Routine Hook",
    link: "https://www.youtube.com/shorts/",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "r4",
    title: "Spa & Facial Experience",
    link: "https://www.instagram.com/reels/",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "r5",
    title: "Salon Hair Transformation",
    link: "https://www.instagram.com/reels/",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "r6",
    title: "Ayurvedic Ritual Guide",
    link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "r7",
    title: "Festive Glow Combo",
    link: "https://www.instagram.com/reels/",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80"
  }
];
const partnerLogos = [
  {
    id: "p1",
    name: "Aura Botanics",
    logo: "/client-logo/beauty-1.png"
  },
  {
    id: "p2",
    name: "Velvet Touch Salons",
    logo: "/client-logo/beauty-2.png"
  },
  {
    id: "p3",
    name: "PureVeda Wellness",
    logo: "/client-logo/beauty-3.png"
  },
  {
    id: "p4",
    name: "GlowLab Derma",
    logo: "/client-logo/beauty-4.png"
  },
  {
    id: "p5",
    name: "Noor Luxury Spa",
    logo: "/client-logo/beauty-5.png"
  },
  {
    id: "p6",
    name: "KayaEssence Care",
    logo: "/client-logo/beauty-6.png"
  }
];

export default function BeautyWellness() {
  const topSliderRef = useRef(null);
  const [canScrollLeftTop, setCanScrollLeftTop] = useState(false);
  const [canScrollRightTop, setCanScrollRightTop] = useState(true);

  const creativeSliderRef = useRef(null);
  const [canScrollLeftCreative, setCanScrollLeftCreative] = useState(false);
  const [canScrollRightCreative, setCanScrollRightCreative] = useState(true);

  const reelsSliderRef = useRef(null);
  const [canScrollLeftReels, setCanScrollLeftReels] = useState(false);
  const [canScrollRightReels, setCanScrollRightReels] = useState(true);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    brandName: "",
    email: "",
    websiteLink: "",
    phone: "",
    category: ""
  });

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("https://www.beingingenious.in/api/work-mail.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          pageTitle: "Beauty, Wellness & Personal Care",
          ...formData
        })
      });

      const result = await response.json();

      if (response.ok && result.status === "success") {
        setFormData({
          name: "",
          brandName: "",
          email: "",
          websiteLink: "",
          phone: "",
          category: ""
        });
        window.location.href = "/thankyou/";
      } else {
        setSubmitError(result.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitError("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const checkTopScrollState = () => {
    if (!topSliderRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = topSliderRef.current;
    setCanScrollLeftTop(scrollLeft > 10);
    setCanScrollRightTop(scrollLeft < scrollWidth - clientWidth - 10);
  };

  const checkCreativeScrollState = () => {
    if (!creativeSliderRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = creativeSliderRef.current;
    setCanScrollLeftCreative(scrollLeft > 10);
    setCanScrollRightCreative(scrollLeft < scrollWidth - clientWidth - 10);
  };

  const checkReelsScrollState = () => {
    if (!reelsSliderRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = reelsSliderRef.current;
    setCanScrollLeftReels(scrollLeft > 10);
    setCanScrollRightReels(scrollLeft < scrollWidth - clientWidth - 10);
  };

  useEffect(() => {
    checkTopScrollState();
    checkCreativeScrollState();
    checkReelsScrollState();
    window.addEventListener("resize", checkTopScrollState);
    window.addEventListener("resize", checkCreativeScrollState);
    window.addEventListener("resize", checkReelsScrollState);
    return () => {
      window.removeEventListener("resize", checkTopScrollState);
      window.removeEventListener("resize", checkCreativeScrollState);
      window.removeEventListener("resize", checkReelsScrollState);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!creativeSliderRef.current) return;
      const container = creativeSliderRef.current;
      const isAtEnd = container.scrollLeft >= container.scrollWidth - container.clientWidth - 15;
      if (isAtEnd) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        const isMobile = window.innerWidth < 640;
        const amount = isMobile ? container.clientWidth * 0.85 : container.clientWidth * 0.5;
        container.scrollBy({ left: amount, behavior: "smooth" });
      }
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  const handleTopScroll = (direction) => {
    if (!topSliderRef.current) return;
    const container = topSliderRef.current;
    const isMobile = window.innerWidth < 640;
    const amount = isMobile ? container.clientWidth * 0.9 : container.clientWidth * 0.75;
    container.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth"
    });
  };

  const handleCreativeScroll = (direction) => {
    if (!creativeSliderRef.current) return;
    const container = creativeSliderRef.current;
    const isMobile = window.innerWidth < 640;
    const amount = isMobile ? container.clientWidth * 0.85 : container.clientWidth * 0.6;
    container.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth"
    });
  };

  const handleReelsScroll = (direction) => {
    if (!reelsSliderRef.current) return;
    const container = reelsSliderRef.current;
    const isMobile = window.innerWidth < 640;
    const amount = isMobile ? container.clientWidth * 0.85 : container.clientWidth * 0.75;
    container.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth"
    });
  };

  return (
    <>
      <Helmet>
        <title>Beauty, Wellness & Personal Care Marketing Agency | Scale Your Brand</title>
        <meta
          name="description"
          content="We help skincare, cosmetics, salon, spa, and personal care brands build aspirational appeal, drive orders, and grow loyal communities."
        />
      </Helmet>

      <style>
        {`
          @keyframes marquee-scroll {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .animate-infinite-marquee {
            display: flex;
            width: max-content;
            animation: marquee-scroll 25s linear infinite;
          }
          .animate-infinite-marquee:hover {
            animation-play-state: paused;
          }
        `}
      </style>

      <div style={itcStyle} className="w-full bg-[#FAFBFD] text-slate-900 select-none overflow-x-hidden">
        <section
          className="relative w-full min-h-[580px] lg:min-h-[640px] flex items-center bg-cover bg-right lg:bg-center overflow-hidden"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.92) 42%, rgba(255,255,255,0.2) 75%, transparent 100%), url('https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=2000&q=80')`
          }}
        >
          <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 py-16 sm:py-20 relative z-10">
            <div className="max-w-2xl text-left">
              <span className="text-xs uppercase tracking-[0.25em] text-slate-500 font-bold block mb-4">
                Beauty, Wellness & Personal Care Agency
              </span>

              <h1 className="text-4xl sm:text-6xl lg:text-[4rem] font-bold text-[#003142] tracking-tight leading-[1.08] mb-5">
                Build a Beauty Brand <br />
                Everyone <span className="text-[#0A95DC]">Talks About.</span>
              </h1>

              <p className="text-slate-700 text-sm sm:text-base font-semibold leading-relaxed mb-2">
                Aesthetic Branding. Creator UGC. Performance Ads. Retention CRM — all in one place.
              </p>

              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed max-w-xl mb-8">
                We help skincare, cosmetics, salon, spa, and wellness brands craft irresistible visual stories, scale D2C sales, and drive repeat bookings.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#beauty-form"
                  className="inline-flex items-center gap-2 bg-[#0A95DC] hover:bg-[#087ebb] text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-full shadow-lg shadow-blue-500/25 transition-all duration-200 active:scale-95 no-underline"
                >
                  <span>Get a Free Consultation</span>
                  <ArrowRight size={15} />
                </a>

                <Link
                  to="https://wa.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-full shadow-sm transition-all duration-200 no-underline"
                >
                  <FaWhatsapp size={16} className="text-emerald-500" />
                  <span>Chat on WhatsApp</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 sm:py-16 bg-white border-b border-slate-100">
          <div className="w-full max-w-7xl mx-auto px-6 sm:px-12">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#003142] tracking-tight">
                  Watch Our <span className="text-[#0A95DC]">Beauty & Wellness Films</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">Aesthetic visuals. Real transformations. Loyal customers.</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleTopScroll("left")}
                  disabled={!canScrollLeftTop}
                  aria-label="Previous Videos"
                  className="w-9 h-9 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-[#0A95DC] hover:border-[#0A95DC] flex items-center justify-center transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => handleTopScroll("right")}
                  disabled={!canScrollRightTop}
                  aria-label="Next Videos"
                  className="w-9 h-9 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-[#0A95DC] hover:border-[#0A95DC] flex items-center justify-center transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div
              ref={topSliderRef}
              onScroll={checkTopScrollState}
              className="flex items-center p-4 gap-4 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth pb-3 snap-x snap-mandatory"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {beautyVideos.map((vid) => (
                <div
                  key={vid.id}
                  className="shrink-0 w-[84vw] xs:w-[80vw] sm:w-[280px] lg:w-[calc((100%-45px)/4)] snap-center group"
                >
                  <Link
                    to={vid.link || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-900 shadow-md no-underline focus:outline-none"
                  >
                    <img
                      src={vid.image}
                      alt={vid.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out opacity-90"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />

                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-white/95 text-[#003142] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <Play size={16} className="ml-0.5 fill-[#003142]" />
                      </div>
                    </div>

                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 flex items-center justify-between text-white text-xs font-medium">
                      <span className="truncate">{vid.title}</span>
                      <span className="text-white/80 text-[11px] font-mono">{vid.duration}</span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full py-16 sm:py-24 bg-[#F8FAFC]">
          <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 text-left">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#003142] tracking-tight leading-tight mb-4">
                Beauty Marketing That Drives <span className="text-[#0A95DC]">Loyal Customers.</span>
              </h2>

              <p className="text-slate-600 text-sm leading-relaxed mb-8">
                From scroll-stopping skincare textures to luxury salon and spa appointment funnels, we craft campaigns that convert beauty lovers into repeat buyers.
              </p>

              <div className="space-y-3.5">
                {[
                  "Higher ROAS with Creator UGC & Ingredient Storytelling",
                  "Steady Salon, Spa & Aesthetic Clinic Appointment Bookings",
                  "Higher Repeat Purchases via WhatsApp Refill & Loyalty Flows"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-[#0A95DC] shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold text-[#003142]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 w-full">
              <div className="flex flex-col items-center gap-6 lg:hidden w-full">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="w-[220px] xs:w-[240px] aspect-[9/18] rounded-[2rem] bg-black p-2 shadow-2xl border-[4px] border-slate-900 relative"
                >
                  <div className="relative w-full h-full rounded-[1.4rem] overflow-hidden bg-slate-900">
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="auto"
                      className="w-full h-full object-cover"
                    >
                      <source
                        src="https://samplelib.com/mp4/sample-5s.mp4"
                        type="video/mp4"
                      />
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
                    <div className="absolute bottom-4 inset-x-3 text-white text-left pointer-events-none">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#0A95DC] block">
                        Skincare UGC
                      </span>
                      <span className="text-xs font-bold block truncate">
                        Glow Routine Reel
                      </span>
                    </div>
                  </div>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-md">
                  <div className="bg-white rounded-2xl shadow-md border border-slate-200/80 p-3">
                    <div className="aspect-[16/10] sm:aspect-[4/3] rounded-xl overflow-hidden mb-2 bg-slate-100">
                      <img
                        src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=400&q=80"
                        alt="Beauty Campaigns"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-xs font-bold text-[#003142] block">Social & Search Ads</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">Instagram, Meta & Google</span>
                  </div>

                  <div className="bg-white rounded-2xl shadow-md border border-slate-200/80 p-3">
                    <div className="aspect-[16/10] sm:aspect-[4/3] rounded-xl overflow-hidden mb-2 bg-slate-100">
                      <img
                        src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=400&q=80"
                        alt="Brand Store & Booking"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-xs font-bold text-[#003142] block">Store & Bookings</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">D2C & Salon Funnels</span>
                  </div>

                  <div className="bg-white rounded-2xl shadow-md border border-slate-200/80 p-3">
                    <div className="aspect-[16/10] sm:aspect-[4/3] rounded-xl overflow-hidden mb-2 bg-slate-100">
                      <img
                        src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=400&q=80"
                        alt="Aesthetic Shoots"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-xs font-bold text-[#003142] block">Aesthetic Shoots</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">Packaging & Lookbooks</span>
                  </div>
                </div>
              </div>

              <div className="hidden lg:flex relative w-full items-center justify-center min-h-[480px]">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="absolute left-2 xl:left-6 top-1/2 -translate-y-1/2 z-10 w-[185px] bg-white rounded-2xl shadow-xl border border-slate-150 p-2.5 rotate-[-5deg] hover:rotate-0 transition-transform duration-300"
                >
                  <div className="aspect-[4/3] rounded-xl overflow-hidden mb-2 bg-slate-100">
                    <img
                      src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=400&q=80"
                      alt="Beauty Campaigns"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-left px-1">
                    <span className="text-[11px] font-bold text-[#003142] block">Beauty Campaigns</span>
                    <div className="flex items-center gap-1.5 mt-1.5 text-slate-400">
                      <span className="w-4 h-4 rounded-full bg-blue-500/10 text-blue-600 text-[9px] flex items-center justify-center font-bold">G</span>
                      <span className="w-4 h-4 rounded-full bg-rose-500/10 text-rose-500 text-[9px] flex items-center justify-center font-bold">IG</span>
                      <span className="w-4 h-4 rounded-full bg-blue-600/10 text-blue-700 text-[9px] flex items-center justify-center font-bold">fb</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="relative z-20 w-[220px] aspect-[9/18] rounded-[2rem] bg-black p-2 shadow-2xl border-[4px] border-slate-900"
                >
                  <div className="relative w-full h-full rounded-[1.4rem] overflow-hidden bg-slate-900">
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="auto"
                      className="w-full h-full object-cover"
                    >
                      <source
                        src="https://samplelib.com/mp4/sample-5s.mp4"
                        type="video/mp4"
                      />
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
                    <div className="absolute bottom-4 inset-x-3 text-white text-left pointer-events-none">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#0A95DC] block">
                        Skincare UGC
                      </span>
                      <span className="text-xs font-bold block truncate">
                        Glow Routine Reel
                      </span>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="absolute right-4 xl:right-8 top-8 z-10 w-[190px] bg-white rounded-2xl shadow-xl border border-slate-150 p-2.5 rotate-[4deg] hover:rotate-0 transition-transform duration-300"
                >
                  <div className="aspect-[16/10] rounded-xl overflow-hidden mb-2 bg-slate-100">
                    <img
                      src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=400&q=80"
                      alt="Brand Store & Booking"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-left px-1">
                    <span className="text-[11px] font-bold text-[#003142]">Store & Bookings</span>
                    <span className="text-[9px] text-slate-400 block">D2C Storefront & Salon Funnel</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="absolute right-4 xl:right-10 bottom-6 z-30 w-[180px] bg-white rounded-2xl shadow-xl border border-slate-150 p-2.5 rotate-[-3deg] hover:rotate-0 transition-transform duration-300"
                >
                  <div className="aspect-[4/3] rounded-xl overflow-hidden mb-2 bg-slate-100">
                    <img
                      src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=400&q=80"
                      alt="Aesthetic Creatives"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-left px-1">
                    <span className="text-[11px] font-bold text-[#003142]">Aesthetic Creatives</span>
                    <span className="text-[9px] text-slate-400 block">Packaging & Lookbook Shoots</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 sm:py-16 bg-white border-t border-slate-100">
          <div className="w-full max-w-7xl mx-auto px-6 sm:px-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#003142] tracking-tight">
                  Our <span className="text-[#0A95DC]">Beauty & Wellness Creatives</span>
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCreativeScroll("left")}
                  disabled={!canScrollLeftCreative}
                  aria-label="Previous Creatives"
                  className="w-9 h-9 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-[#0A95DC] hover:border-[#0A95DC] flex items-center justify-center transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => handleCreativeScroll("right")}
                  disabled={!canScrollRightCreative}
                  aria-label="Next Creatives"
                  className="w-9 h-9 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-[#0A95DC] hover:border-[#0A95DC] flex items-center justify-center transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div
              ref={creativeSliderRef}
              onScroll={checkCreativeScrollState}
              className="flex items-center gap-4 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth py-2 snap-x snap-mandatory"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {creativeImages.map((item) => (
                <div
                  key={item.id}
                  className="shrink-0 w-[82vw] xs:w-[75vw] sm:w-[290px] lg:w-[calc((100%-60px)/4)] snap-center group"
                >
                  <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 shadow-md border border-slate-100">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full py-16 sm:py-20 bg-white">
          <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 text-center">
            <h2 className="text-2xl sm:text-4xl font-bold text-[#003142] tracking-tight mb-2">
              Complete Beauty & Wellness Marketing Solutions
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mb-12">
              Everything you need to build an iconic beauty brand and scale online orders or salon bookings.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {solutions.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="group bg-[#FAFBFD] hover:bg-white border border-slate-200/80 rounded-2xl p-6 text-left transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#0A95DC] flex items-center justify-center mb-5 group-hover:bg-[#0A95DC] group-hover:text-white transition-colors duration-300">
                        <IconComponent size={20} />
                      </div>
                      <h3 className="text-base font-bold text-[#003142] mb-2">{item.title}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed mb-6">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="w-full py-16 sm:py-20 bg-[#F8FAFC]">
          <div className="w-full max-w-7xl mx-auto px-6 sm:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#003142] tracking-tight">
                  Beauty Reels & Skincare Shorts
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md">
                  Scroll-stopping visuals that build desire. From creator routines to salon makeovers, we turn views into loyal fans.
                </p>
              </div>

              <div className="flex items-center gap-3 self-start md:self-auto">
                <button
                  type="button"
                  onClick={() => handleReelsScroll("left")}
                  disabled={!canScrollLeftReels}
                  aria-label="Previous Reels"
                  className="w-9 h-9 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-[#0A95DC] hover:border-[#0A95DC] flex items-center justify-center transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  type="button"
                  onClick={() => handleReelsScroll("right")}
                  disabled={!canScrollRightReels}
                  aria-label="Next Reels"
                  className="w-9 h-9 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-[#0A95DC] hover:border-[#0A95DC] flex items-center justify-center transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div
              ref={reelsSliderRef}
              onScroll={checkReelsScrollState}
              className="flex items-center gap-4 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth pb-3 snap-x snap-mandatory"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {bottomReels.map((reel) => (
                <div
                  key={reel.id}
                  className="shrink-0 w-[78vw] xs:w-[72vw] sm:w-[220px] lg:w-[calc((100%-64px)/5)] snap-center group"
                >
                  <Link
                    to={reel.link || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block relative rounded-2xl overflow-hidden aspect-[9/15] bg-slate-900 shadow-md cursor-pointer no-underline focus:outline-none"
                  >
                    <img
                      src={reel.image}
                      alt={reel.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    />
                    <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors" />

                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-white/90 text-[#003142] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                        <Play size={16} className="ml-0.5 fill-[#003142]" />
                      </div>
                    </div>

                    <div className="absolute bottom-0 inset-x-0 p-3.5 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white text-xs font-semibold text-center truncate">
                      {reel.title}
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full py-16 sm:py-20 bg-white border-y border-slate-100 overflow-hidden relative">
          <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 text-center mb-10">
            <h2 className="text-2xl sm:text-4xl font-bold text-[#003142] tracking-tight mb-2">
              Trusted by <span className="text-[#0A95DC]">Leading Beauty</span> & Wellness Brands
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Partnering with innovative skincare labels, luxury salon chains, and holistic wellness studios.
            </p>
          </div>

          <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-36 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-36 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="w-full overflow-hidden flex">
            <div className="animate-infinite-marquee items-center gap-14 sm:gap-24 py-4">
              {partnerLogos.map((brand, idx) => (
                <div
                  key={`brand-1-${idx}`}
                  className="shrink-0 flex items-center justify-center px-4 transition-all duration-300 cursor-pointer"
                >
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="h-16 sm:h-20 w-auto max-w-[200px] sm:max-w-[230px] object-contain pointer-events-none select-none filter contrast-125"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentNode.innerHTML = `<span class="font-bold text-slate-700 text-base tracking-tight">${brand.name}</span>`;
                    }}
                  />
                </div>
              ))}

              {partnerLogos.map((brand, idx) => (
                <div
                  key={`brand-2-${idx}`}
                  className="shrink-0 flex items-center justify-center px-4 transition-all duration-300 cursor-pointer"
                >
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="h-16 sm:h-20 w-auto max-w-[200px] sm:max-w-[230px] object-contain pointer-events-none select-none filter contrast-125"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentNode.innerHTML = `<span class="font-bold text-slate-700 text-base tracking-tight">${brand.name}</span>`;
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="beauty-form" className="w-full py-16 sm:py-20 bg-[#F0F7FD] relative overflow-hidden">
          <div className="w-full max-w-7xl mx-auto px-6 sm:px-12">
            <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-150 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 text-left">
                <h3 className="text-2xl sm:text-4xl font-bold text-[#003142] tracking-tight leading-snug mb-3">
                  Let's Grow Your Brand <br />
                  to <span className="text-[#0A95DC]">More Customers.</span>
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                  Get a free brand and ad audit to discover how we can scale your online orders and salon bookings.
                </p>

                <div className="rounded-2xl overflow-hidden aspect-[16/9] border border-slate-200">
                  <img
                    src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=700&q=80"
                    alt="Beauty and Skincare Brand"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#FAFBFD] p-6 sm:p-8 rounded-2xl border border-slate-200/80 text-left">
                <h4 className="text-base font-bold text-[#003142] mb-1">Tell us about your beauty or wellness brand</h4>
                <p className="text-xs text-slate-400 mb-6">Get a free marketing strategy session from our beauty & wellness growth experts.</p>

                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Your Name*"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#0A95DC]"
                    />
                    <input
                      type="text"
                      placeholder="Brand / Salon / Studio Name*"
                      required
                      value={formData.brandName}
                      onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#0A95DC]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="email"
                      placeholder="Work Email*"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#0A95DC]"
                    />
                    <input
                      type="url"
                      placeholder="Website / Instagram Handle"
                      value={formData.websiteLink}
                      onChange={(e) => setFormData({ ...formData, websiteLink: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#0A95DC]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="tel"
                      placeholder="Phone Number*"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#0A95DC]"
                    />
                    <input
                      type="text"
                      placeholder="Niche (Skincare, Salon, Spa, Ayurveda...)"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#0A95DC]"
                    />
                  </div>

                  {submitError && (
                    <p className="text-xs text-red-600 font-medium">{submitError}</p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-3 bg-[#0A95DC] hover:bg-[#087ebb] text-white text-xs font-semibold rounded-xl shadow-md transition-all active:scale-95 disabled:opacity-60 cursor-pointer"
                  >
                    {isSubmitting ? "Submitting..." : "Scale My Beauty Brand →"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}