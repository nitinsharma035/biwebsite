import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Play,
  X,
  Mic,
  Video,
  Briefcase,
  Building2,
  GraduationCap,
  HeartPulse,
  Sparkles,
  Rocket,
  ShieldCheck,
} from "lucide-react";

const itcStyle = {
  fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif",
};

const servicesDatabase = {
  "podcast-video-production": {
    eyebrow: "PODCAST & COMMERCIAL VIDEO PRODUCTION",
    title: "Studio-Grade Podcasts & Videos\nThat Build Authority & Trust",
    tagline:
      "From multi-camera 4K podcast episodes and founder interviews to high-impact brand films and YouTube shows—we handle scripting, studio setup, cinematography, editing, and viral short-form repurposing end-to-end.",
    ctaText: "Book Your Production Call",
    showcaseTitle: "Watch Sample Podcasts & 16:9 Video Productions",
    videos: [
      {
        id: 1,
        badge: "Multi-Cam Podcast",
        duration: "42:18",
        title: "Founder Conversations: Scaling D2C Brands in India",
        thumbnail:
          "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1000&q=80",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
      {
        id: 2,
        badge: "Brand Documentary",
        duration: "06:45",
        title: "Behind The Craft: Architectural & Luxury Real Estate Film",
        thumbnail:
          "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1000&q=80",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
      {
        id: 3,
        badge: "Leadership Podcast",
        duration: "35:10",
        title: "Tech & SaaS Roundtable: Future of AI & Product Growth",
        thumbnail:
          "https://images.unsplash.com/photo-1589903308904-1010c2294adc?auto=format&fit=crop&w=1000&q=80",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
      {
        id: 4,
        badge: "YouTube Show",
        duration: "18:24",
        title: "Doctor & Wellness Series: Preventive Health Unfiltered",
        thumbnail:
          "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
    ],
    stats: [
      { num: "300+", label: "Podcast Episodes Produced" },
      { num: "4K", label: "Multi-Cam Cinema Quality" },
      { num: "1,500+", label: "Viral Reels & Shorts Cut" },
      { num: "5–7 Days", label: "Full Episode Turnaround" },
    ],
    offerings: {
      eyebrow: "OUR OFFERINGS",
      title: "We Offer Two Core Video & Podcast Production Solutions",
      subtitle:
        "Choose between recurring authority-building podcast shows or flagship commercial brand videos tailored to your growth goals.",
      cards: [
        {
          option: "OPTION 01",
          title: "End-to-End Podcast Production",
          desc: "Complete audio-visual podcast production—from show concept and studio lighting to 3-camera 4K shoots, mastering, and YouTube + Reels distribution.",
          features: [
            "Multi-camera 4K setup, cinema lighting & broadcast mics",
            "Show format, episode scripting & guest question prep",
            "Full 16:9 YouTube episode edit, color grade & sound mix",
            "10–15 high-retention vertical Reels/Shorts per episode",
            "Custom thumbnails, titles & Spotify/YouTube upload kit",
          ],
          cta: "Explore Podcast Production",
        },
        {
          option: "OPTION 02",
          title: "Brand Films & Commercial Video Production",
          desc: "High-impact 16:9 brand stories, founder manifestos, product launch films, and customer testimonials engineered to elevate brand perception.",
          features: [
            "Creative direction, storyboarding & location scouting",
            "On-site or studio cinema crew with gimbal & drone ops",
            "Motion graphics, lower thirds & bespoke sound design",
            "16:9 master cut + social media aspect-ratio adaptations",
            "Ideal for websites, investor decks, events & YouTube ads",
          ],
          cta: "Explore Video Production",
        },
      ],
    },
    comparison: {
      eyebrow: "COMPARE OPTIONS",
      title: "Podcast Series Vs Brand Commercial Film",
      subtitle:
        "Not sure which format fits your marketing goals right now? Here is a quick comparison.",
      col1: "Ongoing Podcast Show",
      col2: "Brand Film / Commercial Shoot",
      rows: [
        { feature: "Builds long-term founder & brand authority", col1: true, col2: "Moderate" },
        { feature: "4K multi-camera cinematography & studio audio", col1: true, col2: true },
        { feature: "Generates 10+ monthly Reels/Shorts from one shoot", col1: true, col2: "Limited" },
        { feature: "Scripted cinematic storytelling & B-roll", col1: "Light", col2: true },
        { feature: "Ideal for website hero & high-ticket sales", col1: "Moderate", col2: true },
        { feature: "Consistent monthly YouTube & Spotify growth", col1: true, col2: "One-off" },
      ],
    },
    industries: {
      eyebrow: "WHO IT'S FOR",
      title: "Built For Founders, Experts & Modern Brands",
      subtitle:
        "From B2B leadership podcasts to D2C brand documentaries, our production crew adapts to your format.",
      items: [
        {
          title: "Founders, VCs & B2B Leaders",
          desc: "Thought-leadership podcasts, executive interviews, and category-defining brand films.",
          icon: <Briefcase size={18} />,
          image:
            "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Real Estate & Luxury Developers",
          desc: "Cinematic project walkthroughs, architect conversations, and investor showcase films.",
          icon: <Building2 size={18} />,
          image:
            "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Healthcare, Doctors & Wellness",
          desc: "Credible medical podcast episodes, clinic documentaries, and patient awareness shows.",
          icon: <HeartPulse size={18} />,
          image:
            "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "Education & EdTech Institutions",
          desc: "Campus films, faculty talks, alumni podcasts, and high-trust admission videos.",
          icon: <GraduationCap size={18} />,
          image:
            "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "SaaS & Tech Companies",
          desc: "Product launch keynotes, customer case-study films, and industry roundtable series.",
          icon: <Rocket size={18} />,
          image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=500&q=80",
        },
        {
          title: "D2C & Lifestyle Brands",
          desc: "Behind-the-scenes origin stories, creator talk shows, and festive campaign films.",
          icon: <Sparkles size={18} />,
          image:
            "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=500&q=80",
        },
      ],
    },
    formOptions: {
      eyebrow: "START YOUR PRODUCTION",
      heading: "Let’s Produce A Show Or Brand Film Worth Watching",
      subheading:
        "Share your concept, shoot city, and episode goals. Our producers will send a tailored production plan, crew breakdown, and quote within 24 hours.",
      highlights: [
        {
          title: "Free Show Concept & Episode Blueprint",
          desc: "We help shape your podcast format, visual set moodboard, and first 4 episode hooks.",
          icon: <Mic size={17} />,
        },
        {
          title: "16:9 Master + Vertical Clips Engine",
          desc: "Every shoot delivers a polished 16:9 YouTube cut plus ready-to-post Reels & Shorts.",
          icon: <Video size={17} />,
        },
        {
          title: "Full Raw Footage & Commercial Rights",
          desc: "Complete handover of edited masters, clean audio stems, and commercial usage rights.",
          icon: <ShieldCheck size={17} />,
        },
      ],
      requirements: [
        "End-to-End Video Podcast Production (Shoot + Edit + Clips)",
        "Brand Film / Founder Story / Commercial Shoot",
        "Podcast Post-Production Only (Editing + Reels Repurposing)",
        "YouTube Channel Show Production (Monthly Retainer)",
        "Event / Keynote / Customer Testimonial Video Shoot",
      ],
      packages: [
        "Single Shoot / Pilot Episode (1 Episode or Brand Film)",
        "Monthly Podcast Growth (4 Episodes + 40 Short Clips)",
        "Full Studio / On-Location Production Retainer (8+ Episodes)",
      ],
    },
    faqs: [
      {
        q: "Do you provide the studio, cameras, lighting, and microphones?",
        a: "Yes. We arrange fully equipped podcast studios or set up a portable multi-camera 4K cinema and broadcast audio rig right at your office or chosen location.",
      },
      {
        q: "What is included in a standard podcast production package?",
        a: "It covers pre-production planning, multi-cam 4K recording, professional audio mixing, full 16:9 YouTube episode editing, color grading, custom thumbnail design, and 10–15 vertical Reels/Shorts per episode.",
      },
      {
        q: "Can we send you our already-recorded raw footage for editing?",
        a: "Yes. If your team records in-house or remotely via Riverside/Zoom, our post-production editors handle multicam syncing, audio cleanup, motion graphics, and short-form clip extraction.",
      },
      {
        q: "What is the typical turnaround time after a shoot?",
        a: "Full 16:9 podcast episodes and brand videos are typically delivered within 5 to 7 business days, with initial teaser clips ready within 72 hours.",
      },
      {
        q: "Do you help with guest research, scripting, and interview questions?",
        a: "Yes, our content producers help structure episode arcs, draft engaging talking points, and prepare hook-driven intros so conversations flow naturally.",
      },
      {
        q: "Do we get all raw footage and full commercial rights?",
        a: "Yes, upon project completion you receive full ownership of the final edited videos, vertical clips, audio masters, and raw camera files upon request.",
      },
    ],
  },
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const service =
    servicesDatabase[slug] || servicesDatabase["podcast-video-production"];

  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [activeVideo, setActiveVideo] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    industry: "",
    requirement: "",
    packageType: "",
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      requirement: "",
      packageType: "",
    }));
  }, [service]);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch(
        "https://www.beingingenious.in/api/services-mail.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            serviceSlug: slug || "podcast-video-production",
          }),
        }
      );

      const result = await response.json();

      if (response.ok && result.status === "success") {
        setFormData({
          name: "",
          company: "",
          phone: "",
          email: "",
          industry: "",
          requirement: "",
          packageType: "",
        });

        // Redirect to Thank You page
        window.location.href = "/thankyou/";
      } else {
        setSubmitError(
          result.message || "Something went wrong. Please try again."
        );
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitError(
        "Network error. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>{`${service.title.replace("\n", " ")} | Being Ingenious`}</title>
        <meta name="description" content={service.tagline} />
      </Helmet>

      <main
        style={itcStyle}
        className="w-full min-h-screen bg-[#F4F7FF] text-slate-900 overflow-x-hidden pt-20 sm:pt-24"
      >
        {/* Hero Section */}
        <section className="relative w-full pt-12 pb-16 sm:pt-16 sm:pb-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-b from-[#F4F7FF] via-white to-[#FAFBFD]">
          <div className="max-w-5xl mx-auto text-center space-y-5">
            <span className="inline-block text-[11px] font-semibold tracking-[0.22em] uppercase text-[#5B4FE9]">
              {service.eyebrow}
            </span>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#0F172A] leading-[1.12] whitespace-pre-line">
              {service.title}
            </h1>

            <p className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              {service.tagline}
            </p>

            <div className="pt-3">
              <a
                href="#quote-form"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-xs sm:text-sm font-medium shadow-lg shadow-indigo-500/25 hover:opacity-95 transition-all active:scale-95 no-underline"
              >
                <span>{service.ctaText}</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </div>

          {/* Videos Showcase */}
          <div className="max-w-7xl mx-auto mt-12 sm:mt-14">
            <div className="relative bg-white rounded-[2rem] p-5 sm:p-8 shadow-[0_20px_60px_rgba(15,23,42,0.06)] border border-slate-100">
              <p className="text-center text-xs sm:text-sm font-semibold text-slate-700 mb-6">
                {service.showcaseTitle}
              </p>

              <div className="relative px-2 sm:px-4">
                <button
                  type="button"
                  aria-label="Previous video"
                  className="podcast-prev absolute -left-2 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white shadow-md border border-slate-100 flex items-center justify-center text-slate-700 hover:bg-slate-50 transition cursor-pointer disabled:opacity-40"
                >
                  <ChevronLeft size={18} />
                </button>

                <button
                  type="button"
                  aria-label="Next video"
                  className="podcast-next absolute -right-2 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white shadow-md border border-slate-100 flex items-center justify-center text-slate-700 hover:bg-slate-50 transition cursor-pointer disabled:opacity-40"
                >
                  <ChevronRight size={18} />
                </button>

                <Swiper
                  modules={[Navigation]}
                  navigation={{
                    prevEl: ".podcast-prev",
                    nextEl: ".podcast-next",
                  }}
                  spaceBetween={20}
                  slidesPerView={1}
                  loop={true}
                  breakpoints={{
                    768: {
                      slidesPerView: 2,
                      spaceBetween: 24,
                    },
                  }}
                >
                  {service.videos.map((video) => (
                    <SwiperSlide key={video.id}>
                      <div
                        onClick={() => setActiveVideo(video)}
                        className="group relative aspect-video rounded-2xl overflow-hidden bg-slate-900 cursor-pointer border border-slate-200/60"
                      >
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/20" />

                        <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[10px] font-semibold text-slate-900">
                          {video.badge}
                        </span>

                        <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm text-[10px] font-medium text-white">
                          {video.duration}
                        </span>

                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-white/25 backdrop-blur-md border border-white/50 flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-[#5B4FE9] group-hover:border-[#5B4FE9] transition-all">
                            <Play size={20} fill="currentColor" className="ml-0.5" />
                          </div>
                        </div>

                        <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2">
                          <p className="text-white text-xs sm:text-sm font-semibold line-clamp-1">
                            {video.title}
                          </p>
                          <span className="text-[10px] text-white/80 shrink-0 font-medium">
                            16:9 HD
                          </span>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>
        </section>

        {/* Video Lightbox Modal */}
        <AnimatePresence>
          {activeVideo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveVideo(null)}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl bg-slate-950 rounded-2xl overflow-hidden shadow-2xl border border-white/10"
              >
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 text-white">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#5B4FE9] text-[10px] font-semibold">
                      {activeVideo.badge}
                    </span>
                    <p className="text-xs sm:text-sm font-medium truncate">
                      {activeVideo.title}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveVideo(null)}
                    aria-label="Close video"
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>
                <div className="aspect-video w-full bg-black">
                  <iframe
                    src={`${activeVideo.videoUrl}?autoplay=1`}
                    title={activeVideo.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stats Section */}
        <section className="w-full py-10 sm:py-14 px-4 sm:px-6 lg:px-10 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {service.stats.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-2xl sm:text-4xl font-bold text-[#2563EB]">
                  {stat.num}
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Offerings Section */}
        <section className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5B4FE9]">
                {service.offerings.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#0F172A]">
                {service.offerings.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                {service.offerings.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {service.offerings.cards.map((card, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-8"
                >
                  <div className="space-y-4">
                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#2563EB]">
                      {card.option}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                      {card.desc}
                    </p>

                    <ul className="space-y-3 pt-3">
                      {card.features.map((feat, fIdx) => (
                        <li
                          key={fIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                        >
                          <span className="w-5 h-5 rounded-full bg-indigo-50 text-[#5B4FE9] flex items-center justify-center shrink-0 mt-0.5">
                            <Check size={12} strokeWidth={3} />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#quote-form"
                    className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-xs sm:text-sm font-medium text-center hover:opacity-95 transition no-underline"
                  >
                    {card.cta}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-white">
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="text-center space-y-2">
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5B4FE9]">
                {service.comparison.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#0F172A]">
                {service.comparison.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                {service.comparison.subtitle}
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs sm:text-sm font-semibold text-slate-700">
                    <th className="py-4 px-5 sm:px-6">Criteria / Deliverable</th>
                    <th className="py-4 px-5 text-center">
                      {service.comparison.col1}
                    </th>
                    <th className="py-4 px-5 text-center">
                      {service.comparison.col2}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {service.comparison.rows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/60 transition">
                      <td className="py-4 px-5 sm:px-6 text-slate-700 font-medium">
                        {row.feature}
                      </td>
                      <td className="py-4 px-5 text-center">
                        {row.col1 === true ? (
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-50 text-emerald-600">
                            <Check size={14} strokeWidth={3} />
                          </span>
                        ) : (
                          <span className="text-xs text-slate-500 font-medium">
                            {row.col1}
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-5 text-center">
                        {row.col2 === true ? (
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-50 text-emerald-600">
                            <Check size={14} strokeWidth={3} />
                          </span>
                        ) : (
                          <span className="text-xs text-slate-500 font-medium">
                            {row.col2}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="text-center space-y-3 pt-2">
              <p className="text-xs text-slate-500">
                Not sure whether to launch a podcast series or a flagship brand film first?
              </p>
              <a
                href="#quote-form"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-xs font-medium shadow-md hover:opacity-95 transition no-underline"
              >
                <span>Talk To Our Producers</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </section>

        {/* Industries Section */}
        <section className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5B4FE9]">
                {service.industries.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#0F172A]">
                {service.industries.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                {service.industries.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {service.industries.items.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition-shadow grid grid-cols-12 items-stretch"
                >
                  <div className="col-span-7 p-5 sm:p-6 flex flex-col justify-center space-y-2.5">
                    <div className="w-9 h-9 rounded-xl bg-indigo-50 text-[#5B4FE9] flex items-center justify-center">
                      {item.icon}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="col-span-5 relative min-h-[140px]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-white">
          <div className="max-w-5xl mx-auto space-y-10">
            <div className="text-center space-y-2">
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5B4FE9]">
                GOT QUESTIONS?
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#0F172A]">
                Frequently Addressed Inquiries
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Everything you need to know about our podcast shoots, studio setup, and video editing workflow.
              </p>
            </div>

            <div className="space-y-3">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className={`rounded-2xl border transition-colors cursor-pointer px-5 sm:px-6 py-4 sm:py-5 ${
                      isOpen
                        ? "border-indigo-200 bg-indigo-50/30"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-sm sm:text-base font-semibold text-[#0F172A]">
                        {faq.q}
                      </h3>
                      <ChevronDown
                        size={18}
                        className={`text-slate-500 shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[#5B4FE9]" : ""
                        }`}
                      />
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-3">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Quote Form Section */}
        <section
          id="quote-form"
          className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[#F8FAFC] border-t border-slate-100"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <span className="inline-block text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5B4FE9]">
                  {service.formOptions.eyebrow}
                </span>
                <h2 className="text-2xl sm:text-4xl font-bold text-[#0F172A] leading-tight">
                  {service.formOptions.heading}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {service.formOptions.subheading}
                </p>
              </div>

              <div className="space-y-3.5 pt-1">
                {service.formOptions.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm"
                  >
                    <div className="w-9 h-9 rounded-xl bg-indigo-50 text-[#5B4FE9] flex items-center justify-center shrink-0 mt-0.5">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#0F172A]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
                <div className="mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                    Get Your Podcast & Video Quote
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Share your shoot city, format, and goals — our production team will reach out within 24 hours.
                  </p>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-[#FAFBFD] border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4FE9] focus:bg-white transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Company / Channel Name
                      </label>
                      <input
                        type="text"
                        placeholder="Your brand or show name"
                        value={formData.company}
                        onChange={(e) =>
                          setFormData({ ...formData, company: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-[#FAFBFD] border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4FE9] focus:bg-white transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-[#FAFBFD] border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4FE9] focus:bg-white transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-[#FAFBFD] border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4FE9] focus:bg-white transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Industry / Shoot Location
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. B2B SaaS (Delhi NCR), Healthcare (Mumbai), Real Estate"
                      value={formData.industry}
                      onChange={(e) =>
                        setFormData({ ...formData, industry: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-[#FAFBFD] border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4FE9] focus:bg-white transition"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        What do you need? *
                      </label>
                      <select
                        required
                        value={formData.requirement}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            requirement: e.target.value,
                          })
                        }
                        className={`w-full px-4 py-3 rounded-xl bg-[#FAFBFD] border border-slate-200 text-sm focus:outline-none focus:border-[#5B4FE9] focus:bg-white transition ${
                          formData.requirement === ""
                            ? "text-slate-400"
                            : "text-slate-900"
                        }`}
                      >
                        <option value="" disabled>
                          Select an option
                        </option>
                        {service.formOptions.requirements.map((req, idx) => (
                          <option
                            key={idx}
                            value={req}
                            className="text-slate-900"
                          >
                            {req}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Select a package *
                      </label>
                      <select
                        required
                        value={formData.packageType}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            packageType: e.target.value,
                          })
                        }
                        className={`w-full px-4 py-3 rounded-xl bg-[#FAFBFD] border border-slate-200 text-sm focus:outline-none focus:border-[#5B4FE9] focus:bg-white transition ${
                          formData.packageType === ""
                            ? "text-slate-400"
                            : "text-slate-900"
                        }`}
                      >
                        <option value="" disabled>
                          Select an option
                        </option>
                        {service.formOptions.packages.map((pkg, idx) => (
                          <option
                            key={idx}
                            value={pkg}
                            className="text-slate-900"
                          >
                            {pkg}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {submitError && (
                    <div className="p-3.5 rounded-xl text-xs sm:text-sm font-medium bg-red-50 text-red-700 border border-red-200">
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-2 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-sm font-semibold shadow-lg shadow-indigo-500/25 hover:opacity-95 transition active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <span>
                      {isSubmitting
                        ? "Submitting Request..."
                        : "Get My Production Quote"}
                    </span>
                    {!isSubmitting && <ArrowRight size={16} />}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}