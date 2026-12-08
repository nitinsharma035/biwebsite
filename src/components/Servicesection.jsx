import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { LuArrowRight, LuChevronLeft, LuChevronRight } from 'react-icons/lu';

// Swiper React components & styles
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';

const servicesData = [
  {
    id: 1,
    slug: 'ugc-ai-content',
    title: 'UCG & AI Content',
    description:
      'Designing intuitive, responsive, and visually engaging digital interfaces crafted for optimal user experience.',
    video: 'new-images/ugc.mp4',
  },
  {
    id: 2,
    slug: 'web-development',
    title: 'Web Design & Development',
    description:
      'Building scalable, high-performance modern web applications with cutting-edge front-end and back-end stacks.',
    video: 'new-images/web-development.mp4',
  },
  {
    id: 3,
    slug: 'branding-communication',
    title: 'Branding & Communication',
    description:
      'Creating memorable logos, distinctive design languages, visual systems, and timeless digital identities.',
    video: 'new-images/brand-identity.mp4',
  },
  {
    id: 4,
    slug: 'lead-genration',
    title: 'Lead Genration',
    description:
      'Crafting high-impact motion graphics, interactive 3D WebGL shaders, visual storytelling, and micro-interactions.',
    video: 'new-images/LEADS_COMP.mp4',
  },
  {
    id: 5,
    slug: 'podcasr-video-production',
    title: 'Podcast & Video Production',
    description:
      'Developing cross-platform native iOS and Android applications with silky-smooth micro-animations.',
    video: 'new-images/PODCASTk.mp4',
  },
  {
    id: 6,
    slug: 'seo-digital-marketing',
    title: 'SEO, AEO & GEO',
    description:
      'Driving qualified organic traffic, data-driven CRO strategies, and elevating your search ranking visibility.',
    video: 'new-images/SEIO_COMP.mp4',
  },
  {
    id: 7,
    slug: 'eommarce-marketing',
    title: 'Ecommarce marketing',
    description:
      'Integrating smart LLMs, custom machine learning workflows, and automated pipeline solutions.',
    video: 'new-images/E-COMMERCECOMP.mp4',
  },
];

export default function ServicesLightSection() {
  const swiperRef = useRef(null);

  return (
    <section
      style={{ fontFamily: "'ITC Avant Garde Gothic', sans-serif" }}
      className="relative bg-[#ffffff] text-slate-900 py-10 sm:py-16 overflow-hidden font-avant select-none"
    >
      <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-12 md:px-20">
        
        {/* ================= HEADER ================= */}
        <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-slate-200 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold tracking-wider uppercase mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#830fbc]" />
              Our Specialization
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-[800] tracking-wide text-slate-900">
              Services We Offer
            </h2>
          </div>

          <div className="flex flex-col md:items-end gap-4 max-w-md">
            <p className="text-xs sm:text-sm tracking-wide leading-relaxed text-slate-500 font-normal md:text-right">
              Empowering forward-thinking companies through world-class design, engineering, and digital identity.
            </p>

            {/* Custom Navigation Arrows */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous Slide"
                className="w-11 h-11 rounded-full border border-slate-300 flex items-center justify-center transition-all duration-300 hover:border-slate-900 hover:bg-slate-900 hover:text-white text-slate-800 cursor-pointer shadow-sm active:scale-95"
              >
                <LuChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next Slide"
                className="w-11 h-11 rounded-full border border-slate-300 flex items-center justify-center transition-all duration-300 hover:border-slate-900 hover:bg-slate-900 hover:text-white text-slate-800 cursor-pointer shadow-sm active:scale-95"
              >
                <LuChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* ================= TRUE HARDWARE-ACCELERATED INFINITE CAROUSEL ================= */}
        {/* pt-2 pb-8 add kiya hai taaki shadow clip na ho aur neeche wale div ko touch na kare */}
        <div className="w-full overflow-hidden pt-2 pb-8">
          <Swiper
            modules={[Autoplay, Navigation]}
            onBeforeInit={(swiper) => {
              swiperRef.current = swiper;
            }}
            loop={true}
            speed={800}
            grabCursor={true}
            simulateTouch={true}
            allowTouchMove={true}
            preventClicks={true}
            preventClicksPropagation={true}
            threshold={5}
            touchStartPreventDefault={false}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            spaceBetween={24}
            slidesPerView={1.15}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 24,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
              1440: {
                slidesPerView: 4,
                spaceBetween: 24,
              },
            }}
            className="!overflow-visible cursor-grab active:cursor-grabbing"
          >
            {servicesData.map((item) => (
              <SwiperSlide key={item.id} className="!h-auto">
                <Link
                  to={`/services/${item.slug}`}
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                  className="group flex flex-col justify-between h-full py-6 px-4 sm:px-6 rounded-2xl border border-slate-200 hover:border-slate-300 bg-white shadow-lg transition-all duration-300 no-underline select-none cursor-grab active:cursor-grabbing"
                >
                  <div>
                    {/* Video Container */}
                    <div className="w-full aspect-[4/3] overflow-hidden mb-6 relative rounded-xl bg-slate-100">
                      <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        draggable={false}
                        className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out pointer-events-none select-none"
                      >
                        <source src={item.video} type="video/mp4" />
                      </video>
                      <div className="absolute inset-0 group-hover:bg-transparent transition-colors duration-300 pointer-events-none border border-slate-200 rounded-xl" />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl sm:text-2xl font-normal tracking-normal text-slate-900 mb-2.5 text-left group-hover:text-[#830fbc] transition-colors duration-300">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-6 text-left line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Action Link */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                    <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase group-hover:text-slate-900 transition-colors">
                      Explore Service
                    </span>
                    
                    <LuArrowRight className="w-5 h-5 text-slate-400 group-hover:text-[#830fbc] group-hover:translate-x-1.5 transition-all duration-300" />
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* ================= VIEW ALL SERVICES BUTTON ================= */}
        <div className="mt-6 sm:mt-12 flex justify-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-slate-900 text-white font-medium text-xs sm:text-sm tracking-widest uppercase hover:bg-[#830fbc] transition-all duration-300 shadow-sm group no-underline"
          >
            <span>View All Services</span>
            <span className="w-6 h-6 rounded-full bg-white text-slate-900 group-hover:bg-white group-hover:text-[#830fbc] flex items-center justify-center text-xs transition-colors duration-300 font-bold">
              <LuArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>

      </div>
    </section>
  );
}