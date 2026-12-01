import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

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
  const logoImage = '/new-images/logo.png';

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About Us', path: '/about' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact', path: '/contact' },
  ];

  // Window resize detection for responsive transitions
  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 768);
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

  const panelTransition = {
    duration: 0.65,
    ease: [0.76, 0, 0.24, 1]
  };

  // Responsive Variants: Mobile me right-to-left (x-axis), Desktop me split (y-axis)
  const leftPanelVariants = {
    initial: isMobile ? { x: "100%", y: "0%" } : { y: "-100%", x: "0%" },
    animate: { x: "0%", y: "0%" },
    exit: isMobile ? { x: "100%", y: "0%" } : { y: "-100%", x: "0%" }
  };

  const rightPanelVariants = {
    initial: isMobile ? { x: "100%", y: "0%" } : { y: "100%", x: "0%" },
    animate: { x: "0%", y: "0%" },
    exit: isMobile ? { x: "100%", y: "0%" } : { y: "100%", x: "0%" }
  };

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

      {/* Sticky Default Header */}
      <header
        style={itcStyle}
        className={`fixed top-0 left-0 w-full z-30 transition-all duration-300 ${
          isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
        } ${
          scrolled
            ? 'bg-white backdrop-blur-md shadow-sm border-b border-slate-100 py-3.5'
            : 'bg-white py-5'
        }`}
      >
        <div className="w-full px-6 sm:px-10 md:px-14 flex items-center justify-between">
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

          <div className="flex items-center gap-3">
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

      {/* Menu Container */}
      <AnimatePresence>
        {isOpen && (
          <div style={itcStyle} className="fixed inset-0 z-50 overflow-hidden">
            <div className="relative w-full h-full flex flex-col md:flex-row z-20 overflow-y-auto md:overflow-hidden bg-blue-950">
              
              {/* LEFT / TOP PANEL */}
              <motion.div
                variants={leftPanelVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={panelTransition}
                className="w-full md:w-1/2 min-h-fit md:h-full bg-blue-950 border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between p-6 sm:p-10 md:p-14"
              >
                {/* Left Header Inside Panel */}
                <div className="flex items-center justify-between gap-3 mb-8 md:mb-0">
                  <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center gap-3 group">
                    <img
                      src={logoImage}
                      alt="Brand Logo"
                      className="h-8 w-8 sm:h-9 sm:w-9 object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                    <span className="text-xs md:text-sm font-medium text-white/90">
                      We help businesses grow
                    </span>
                  </Link>

                  {/* Close button inside panel on mobile */}
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close Menu"
                    className="md:hidden w-10 h-10 rounded-full flex items-center justify-center bg-white/10 text-white hover:bg-white/20 border border-white/20 transition-all duration-300 active:scale-95 shrink-0"
                  >
                    <div className="relative w-4 h-4 flex items-center justify-center">
                      <span className="absolute w-4 h-[2px] bg-current rounded-full rotate-45" />
                      <span className="absolute w-4 h-[2px] bg-current rounded-full -rotate-45" />
                    </div>
                  </button>
                </div>

                {/* Nav Links */}
                <nav className="flex flex-col space-y-3 sm:space-y-4 my-auto py-4 md:py-0">
                  {navLinks.map((link, idx) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: isMobile ? 30 : 0, y: isMobile ? 0 : 20 }}
                      animate={{ opacity: 1, x: 0, y: 0 }}
                      transition={{ delay: 0.2 + idx * 0.05, duration: 0.4 }}
                    >
                      <Link
                        to={link.path}
                        onClick={() => setIsOpen(false)}
                        className="group flex items-baseline gap-4 text-3xl sm:text-5xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white/80 hover:text-white transition-all duration-300 w-fit"
                      >
                        <span className="relative inline-block">
                          {link.name}
                          <span className="absolute bottom-1 left-0 w-0 h-[3px] bg-gradient-to-r from-[#0A95DC] to-[#1D4ED8] transition-all duration-300 group-hover:w-full rounded-full" />
                        </span>
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                {/* Left Bottom Meta */}
                <div className="hidden md:block text-xs text-blue-300/60 font-mono pt-4 border-t border-white/10">
                  <span>© 2026 Being Ingenious Media Pvt. Ltd.</span>
                </div>
              </motion.div>

              {/* RIGHT / BOTTOM PANEL */}
              <motion.div
                variants={rightPanelVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={panelTransition}
                className="w-full md:w-1/2 min-h-fit md:h-full bg-blue-950 flex flex-col justify-between p-6 sm:p-10 md:p-14"
              >
                {/* Right Header Inside Panel (Desktop Close Button) */}
                <div className="hidden md:flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close Menu"
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center bg-white/10 text-white hover:bg-white/20 border border-white/20 transition-all duration-300 active:scale-95"
                  >
                    <div className="relative w-4 h-4 flex items-center justify-center">
                      <span className="absolute w-4 h-[2px] bg-current rounded-full rotate-45" />
                      <span className="absolute w-4 h-[2px] bg-current rounded-full -rotate-45" />
                    </div>
                  </button>
                </div>

                {/* Contact Content */}
                <motion.div
                  initial={{ opacity: 0, x: isMobile ? 30 : 0, y: isMobile ? 0 : 25 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.4 }}
                  className="flex flex-col justify-center space-y-6 sm:space-y-10 my-auto max-w-md pt-6 md:pt-0"
                >
                  <div>
                    <p className="text-xs tracking-widest text-[#0A95DC] uppercase font-mono mb-2">Get in touch</p>
                    <a
                      href="mailto:marketing@beingingenious.in"
                      className="text-lg sm:text-2xl md:text-3xl text-white hover:text-[#0A95DC] transition-colors font-medium inline-block tracking-tight"
                    >
                      marketing@beingingenious.in
                    </a>
                  </div>

                  <div>
                    <p className="text-xs tracking-widest text-blue-200/70 uppercase font-mono mb-2">Location</p>
                    <p className="text-xs sm:text-sm md:text-base text-blue-100/90 leading-relaxed">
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

                {/* Right Bottom Meta */}
                <div className="text-xs text-blue-300/60 font-mono pt-6 md:pt-4 border-t border-white/10 flex justify-between md:justify-end items-center">
                  <span className="md:hidden">© 2026 Being Ingenious Media Pvt. Ltd.</span>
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