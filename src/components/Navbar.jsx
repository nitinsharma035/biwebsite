import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowUpRight } from 'lucide-react';

const itcStyle = { fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif" };

function GlassChromeButton({ text = "Start a Project", to = "/contact", onClick, fullWidth = false }) {
  return (
    <div style={itcStyle} className={`flex items-center gap-3 ${fullWidth ? 'w-full' : ''}`}>
      <Link
        to={to}
        onClick={onClick}
        className={`relative group inline-flex items-center justify-center p-[2px] rounded-full overflow-hidden shadow-[0_10px_25px_rgba(0,0,0,0.35),0_4px_12px_rgba(10,149,220,0.2)] transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] ${fullWidth ? 'w-full' : ''}`}
      >
        <span className="absolute inset-[-200%] animate-chrome-spin bg-[conic-gradient(from_0deg,#ffffff_0deg,#0A95DC_60deg,#1D4ED8_120deg,#ffffff_180deg,#0A95DC_240deg,#1D4ED8_300deg,#ffffff_360deg)] opacity-90 group-hover:opacity-100 transition-opacity" />
        <span className="absolute inset-0 rounded-full border border-white/40 pointer-events-none z-20 shadow-[inset_0_1px_2px_rgba(255,255,255,0.6),inset_0_-1px_2px_rgba(0,0,0,0.7)]" />
        <span className={`relative z-10 flex items-center justify-center px-6 py-2.5 sm:px-7 sm:py-3 rounded-full bg-blue-950 text-[#d6d9e0] group-hover:text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors duration-200 ${fullWidth ? 'w-full' : ''}`}>
          {text}
        </span>
      </Link>
    </div>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const dropdownRef = useRef(null);
  const location = useLocation();
  const logoImage = '/new-images/logo.png';

  const servicesList = [
    { name: 'Web Development', path: '/services/web-development' },
    { name: 'UGC & AI Content', path: '/services/ugc-ai-content' },
    { name: 'Branding & Communication', path: '/services/branding-communication' },
    { name: 'Lead Generation', path: '/services/lead-generation' },
    { name: 'Podcast & Video Production', path: '/services/podcast-video-production' },
    { name: 'SEO, AEO & GEO', path: '/services/seo-digital-marketing' },
    { name: 'E-Commerce Marketing', path: '/services/ecommerce-marketing' },
  ];

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Services', path: '/services', hasDropdown: true },
    { name: 'Career', path: '/career' },
    { name: 'Contact', path: '/contact' },
  ];

  useEffect(() => {
    const checkScreen = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) {
        setIsOpen(false);
        setMobileServicesOpen(false);
      }
    };
    checkScreen();
    window.addEventListener('resize', checkScreen);
    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setServicesOpen(false);
    setIsOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const panelTransition = {
    duration: 0.65,
    ease: [0.76, 0, 0.24, 1],
  };

  const mobilePanelVariants = {
    initial: { x: "100%", y: "0%" },
    animate: { x: "0%", y: "0%" },
    exit: { x: "100%", y: "0%" },
  };

  const isServiceRouteActive =
    location.pathname === '/services' ||
    servicesList.some((s) => location.pathname === s.path);

  return (
    <>
      <style>{`
        @keyframes rotateChrome {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-chrome-spin {
          animation: rotateChrome 4s linear infinite;
        }
      `}</style>

      <header
        style={{ ...itcStyle, zIndex: 99 }}
        className={`fixed top-0 left-0 w-full z-30 transition-all duration-300 ${
          isOpen && isMobile ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
        } ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 py-3.5'
            : 'bg-white py-5'
        }`}
      >
        <div className="w-full px-6 sm:px-10 md:px-14 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={logoImage}
              alt="Brand Logo"
              className="h-8 w-8 sm:h-9 sm:w-9 object-cover group-hover:scale-105 transition-transform duration-200"
            />
            <span className="text-xs md:text-sm font-medium text-slate-900">
              We help businesses grow
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-10">
            {navLinks.map((link) => {
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.name}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <div className="flex items-center gap-1">
                      <Link
                        to={link.path}
                        className={`relative text-sm lg:text-[15px] tracking-[0.06em] transition-colors duration-200 py-1 ${
                          isServiceRouteActive
                            ? 'text-[#0A95DC] font-semibold'
                            : 'text-slate-900 font-normal hover:text-[#0A95DC]'
                        }`}
                      >
                        {link.name}
                      </Link>
                      <button
                        type="button"
                        aria-label="Toggle Services Menu"
                        onClick={() => setServicesOpen((prev) => !prev)}
                        className={`p-0.5 transition-colors cursor-pointer ${
                          isServiceRouteActive
                            ? 'text-[#0A95DC]'
                            : 'text-slate-700 hover:text-[#0A95DC]'
                        }`}
                      >
                        <ChevronDown
                          size={15}
                          className={`transition-transform duration-200 ${
                            servicesOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {/* Compact Single-Column Desktop Dropdown */}
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.18 }}
                          className="absolute right-0 top-full pt-3 w-72 z-50"
                        >
                          <div className="bg-white rounded-2xl shadow-[0_20px_50px_rgba(15,23,42,0.12)] border border-slate-100 p-2">
                            <div className="flex flex-col space-y-0.5">
                              {servicesList.map((srv) => {
                                const isCurrent = location.pathname === srv.path;
                                return (
                                  <Link
                                    key={srv.path}
                                    to={srv.path}
                                    onClick={() => setServicesOpen(false)}
                                    className={`group flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-colors ${
                                      isCurrent
                                        ? 'bg-sky-50 text-[#0A95DC] font-semibold'
                                        : 'text-slate-800 hover:bg-slate-50 hover:text-[#0A95DC]'
                                    }`}
                                  >
                                    <span>{srv.name}</span>
                                    <ArrowUpRight
                                      size={14}
                                      className={`shrink-0 transition-transform ${
                                        isCurrent
                                          ? 'text-[#0A95DC]'
                                          : 'text-slate-300 group-hover:text-[#0A95DC] group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                                      }`}
                                    />
                                  </Link>
                                );
                              })}
                            </div>

                             
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative text-sm lg:text-[15px] tracking-[0.06em] transition-colors duration-200 py-1 ${
                    isActive
                      ? 'text-[#0A95DC] font-semibold'
                      : 'text-slate-900 font-normal hover:text-[#0A95DC]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-3">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open Menu"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center bg-[#003142] text-white hover:bg-[#0A95DC] transition-all duration-300 shadow-md shadow-[#003142]/20"
            >
              <div className="relative w-4 h-4 flex flex-col items-center justify-center gap-1">
                <span className="w-4 h-[2px] bg-current rounded-full" />
                <span className="w-4 h-[2px] bg-current rounded-full" />
                <span className="w-4 h-[2px] bg-current rounded-full" />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Drawer */}
      <AnimatePresence>
        {isOpen && isMobile && (
          <div style={itcStyle} className="fixed inset-0 z-50 overflow-hidden md:hidden">
            <div className="relative w-full h-full flex flex-col z-20 overflow-y-auto bg-blue-950">
              <motion.div
                variants={mobilePanelVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={panelTransition}
                className="w-full min-h-fit bg-blue-950 border-b border-white/10 flex flex-col justify-between p-6 sm:p-10"
              >
                {/* Drawer Header */}
                <div className="flex items-center justify-between gap-3 mb-8">
                  <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center gap-3 group">
                    <img
                      src={logoImage}
                      alt="Brand Logo"
                      className="h-8 w-8 sm:h-9 sm:w-9 object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                    <span className="text-xs font-medium text-white/90">
                      We help businesses grow
                    </span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close Menu"
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 text-white hover:bg-white/20 border border-white/20 transition-all duration-300 active:scale-95 shrink-0"
                  >
                    <div className="relative w-4 h-4 flex items-center justify-center">
                      <span className="absolute w-4 h-[2px] bg-current rounded-full rotate-45" />
                      <span className="absolute w-4 h-[2px] bg-current rounded-full -rotate-45" />
                    </div>
                  </button>
                </div>

                {/* Drawer Nav Links */}
                <nav className="flex flex-col space-y-3 sm:space-y-4 my-auto py-4">
                  {navLinks.map((link, idx) => {
                    if (link.hasDropdown) {
                      return (
                        <motion.div
                          key={link.name}
                          initial={{ opacity: 0, x: 30 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + idx * 0.05, duration: 0.4 }}
                          className="flex flex-col"
                        >
                          <button
                            type="button"
                            onClick={() => setMobileServicesOpen((prev) => !prev)}
                            className="group flex items-center justify-between text-3xl sm:text-5xl font-bold tracking-tight text-white/85 hover:text-white transition-all duration-300 w-full text-left"
                          >
                            <span className="relative inline-block">
                              {link.name}
                            </span>
                            <ChevronDown
                              size={26}
                              className={`text-[#0A95DC] transition-transform duration-300 ${
                                mobileServicesOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {mobileServicesOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.28 }}
                                className="overflow-hidden"
                              >
                                <div className="pl-3 mt-3 mb-1 border-l-2 border-[#0A95DC]/50 flex flex-col space-y-2.5">
                                  {servicesList.map((srv) => (
                                    <Link
                                      key={srv.path}
                                      to={srv.path}
                                      onClick={() => {
                                        setIsOpen(false);
                                        setMobileServicesOpen(false);
                                      }}
                                      className="text-base sm:text-lg font-medium text-blue-100/85 hover:text-[#0A95DC] transition-colors py-0.5 flex items-center justify-between pr-2"
                                    >
                                      <span>{srv.name}</span>
                                      <ArrowUpRight size={15} className="text-blue-300/60" />
                                    </Link>
                                  ))}
                                  <Link
                                    to="/services"
                                    onClick={() => {
                                      setIsOpen(false);
                                      setMobileServicesOpen(false);
                                    }}
                                    className="text-sm font-semibold text-[#0A95DC] pt-1"
                                  >
                                    View All Services →
                                  </Link>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      );
                    }

                    return (
                      <motion.div
                        key={link.name}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + idx * 0.05, duration: 0.4 }}
                      >
                        <Link
                          to={link.path}
                          onClick={() => setIsOpen(false)}
                          className="group flex items-baseline gap-4 text-3xl sm:text-5xl font-bold tracking-tight text-white/80 hover:text-white transition-all duration-300 w-fit"
                        >
                          <span className="relative inline-block">
                            {link.name}
                            <span className="absolute bottom-1 left-0 w-0 h-[3px] bg-gradient-to-r from-[#0A95DC] to-[#1D4ED8] transition-all duration-300 group-hover:w-full rounded-full" />
                          </span>
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </motion.div>

              {/* Drawer Footer / Contact */}
              <motion.div
                variants={mobilePanelVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={panelTransition}
                className="w-full min-h-fit bg-blue-950 flex flex-col justify-between p-6 sm:p-10"
              >
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35, duration: 0.4 }}
                  className="flex flex-col justify-center space-y-6 sm:space-y-10 my-auto max-w-md pt-6"
                >
                  <div>
                    <p className="text-xs tracking-widest text-[#0A95DC] uppercase font-mono mb-2">Get in touch</p>
                    <a
                      href="mailto:marketing@beingingenious.in"
                      className="text-lg sm:text-2xl text-white hover:text-[#0A95DC] transition-colors font-medium inline-block tracking-tight"
                    >
                      marketing@beingingenious.in
                    </a>
                  </div>

                  <div>
                    <p className="text-xs tracking-widest text-blue-200/70 uppercase font-mono mb-2">Location</p>
                    <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
                      Office no. 815, platinum tower, badshahpur sohna rd, <br />
                      malibu town, sector 47, gurugram, haryana 122018
                    </p>
                  </div>

                  <div className="w-full pt-2">
                    <GlassChromeButton
                      text="Start a Project"
                      to="tel:+91 1244917817"
                      onClick={() => setIsOpen(false)}
                      fullWidth={true}
                    />
                  </div>
                </motion.div>

                <div className="text-xs text-blue-300/60 font-mono pt-6 border-t border-white/10 flex justify-between items-center">
                  <span>© 2026 Being Ingenious Media Pvt. Ltd.</span>
                  <span>All rights reserved.</span>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
