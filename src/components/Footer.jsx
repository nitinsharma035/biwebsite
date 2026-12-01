import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LuMapPin, LuPhone, LuMail, LuShieldCheck } from 'react-icons/lu';

export default function Footer() { 
  const [showTermsBar, setShowTermsBar] = useState(false);

  useEffect(() => { 
    // Check karein agar user pehle accept kar chuka hai
    const hasAccepted = localStorage.getItem('termsAccepted');

    // Agar accept nahi kiya hai (ya decline kiya tha), tabhi popup show karein
    if (!hasAccepted) {
      const timer = setTimeout(() => {
        setShowTermsBar(true);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptTerms = () => {
    // LocalStorage mein save karein taaki aage page load par na aaye
    localStorage.setItem('termsAccepted', 'true');
    setShowTermsBar(false);
  };

  const handleDeclineTerms = () => {
    // Sirf current screen se band karein, save nahi karein
    // Agle page load/refresh par yeh wapas dikhega
    setShowTermsBar(false);
  };

  return (
    <>
      <footer 
        style={{   
          fontFamily: "'ITC Avant Garde Gothic', sans-serif" 
        }} 
        className="relative text-white overflow-hidden font-avant"
      >  
        {/* ================= RESPONSIVE BACKGROUND IMAGE ================= */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden"> 
          <picture className="w-full h-full">
            {/* Desktop Screen Image (768px and above) */}
            <source
              media="(min-width: 768px)"
              srcSet="/new-images/footer-background.png" 
            />
            {/* Mobile Screen Image */}
            <img
              src="/new-images/footer-background-mobile.png" 
              alt="Creative Line Art Pattern"
              className="w-full h-full object-cover object-center select-none pointer-events-none"
            />
          </picture>
        </div> 

        {/* ================= MAIN CONTENT ================= */}
        <div className="relative z-10 w-full max-w-[1920px] mx-auto px-4 sm:px-8 md:px-20 pt-20 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-14 pb-16 border-b border-white/10">
            
            {/* Col 1: Brand Info & Partner Badges */}
            <div className="lg:col-span-4 space-y-7">
              <div className="flex items-center">
                <img src="/new-images/logo.webp" alt="Being Ingenious Logo" className="w-20 h-20 sm:w-20 sm:h-20 object-contain" />
              </div> 
              <p className="text-xs sm:text-sm text-[#000] font-normal leading-relaxed max-w-sm">
                The word digital is constantly changing the way people think. with continuous advancements in digital technologies and media, it is far more important to think big about anything and everything you choose.
              </p> 
              <div className="flex items-center gap-4 pt-2">
                <div className="w-32 h-20 rounded-xl marker:flex flex-col items-center justify-center text-center">
                  <img src="/new-images/google.webp" alt="Google Ads Certified Badge" className="w-full h-full object-contain" /> 
                </div>

                <div className="w-32 h-20 rounded-xl flex flex-col items-center justify-center text-center ">
                  <img src="/new-images/meta.webp" alt="Meta Certified Badge" className="w-full h-full object-contain" />
                </div>
              </div>
            </div> 

            {/* Col 2 & 3: COMPANY & OUR SERVICES */}
            <div className="col-span-1 md:col-span-2 lg:col-span-5 grid grid-cols-2 gap-6 sm:gap-8"> 
              <div className="space-y-6">
                <h4 className="text-sm font-bold tracking-wider text-[#124e98] capitalize">
                  COMPANY
                </h4>
                <ul className="space-y-4 text-xs sm:text-sm font-normal text-[#000] p-0 list-none">
                  <li>
                    <Link to="/about" className="hover:text-blue-500 transition-colors capitalize tracking-wider no-underline">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link to="/services" className="hover:text-blue-500 transition-colors capitalize tracking-wider no-underline">
                      Services
                    </Link>
                  </li>
                  <li>
                    <Link to="/portfolio" className="hover:text-blue-500 transition-colors capitalize tracking-wider no-underline">
                      Portfolio
                    </Link>
                  </li>
                  <li>
                    <Link to="/career" className="hover:text-blue-500 transition-colors capitalize tracking-wider no-underline">
                      Career
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="hover:text-blue-500 transition-colors capitalize tracking-wider no-underline">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div> 

              <div className="space-y-6">
                <h4 className="text-sm font-bold tracking-wider text-[#124e98] capitalize">
                  OUR SERVICES
                </h4>
                <ul className="space-y-4 text-xs sm:text-sm font-normal text-[#000] p-0 list-none">
                  <li>
                    <Link to="/services/branding-strategy" className="hover:text-blue-500 transition-colors capitalize tracking-wider no-underline">
                      Branding & Strategy
                    </Link>
                  </li>
                  <li>
                    <Link to="/services/social-media-marketing" className="hover:text-blue-500 transition-colors capitalize tracking-wider no-underline">
                      Social Media Marketing
                    </Link>
                  </li>
                  <li>
                    <Link to="/services/performance-marketing" className="hover:text-blue-500 transition-colors capitalize tracking-wider no-underline">
                      Performance Marketing
                    </Link>
                  </li>
                  <li>
                    <Link to="/services/website-technology" className="hover:text-blue-500 transition-colors capitalize tracking-wider no-underline">
                      Website & Technology
                    </Link>
                  </li>
                  <li>
                    <Link to="/services/public-relations-media" className="hover:text-blue-500 transition-colors capitalize tracking-wider no-underline">
                      Public Relations & Media
                    </Link>
                  </li>
                </ul>
              </div> 
            </div> 

            {/* Col 4: REACH US */}
            <div className="lg:col-span-3 space-y-6">
              <h4 className="text-sm font-bold tracking-wider text-[#124e98] capitalize">
                Being Ingenious Media Pvt. Ltd.
              </h4>
              
              <div className="space-y-4 text-xs sm:text-sm font-normal text-[#000] leading-relaxed">
                <div className="flex items-start gap-3">
                  <LuMapPin className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <p className="capitalize tracking-wider">
                    Office no. 815, platinum tower, badshahpur sohna rd, malibu town, sector 47, gurugram, haryana 122018
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <LuPhone className="w-4 h-4 text-blue-500 shrink-0" />
                  <a href="tel:+911244917817" className="hover:text-blue-500 transition-colors text-[#000] no-underline">
                    +91 1244917817
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <LuPhone className="w-4 h-4 text-blue-500 shrink-0" />
                  <a href="tel:+918527840856" className="hover:text-blue-500 transition-colors text-[#000] no-underline">
                    +91 8527840856
                  </a>
                </div>
                
                <div className="flex items-center gap-3">
                  <LuMail className="w-4 h-4 text-blue-500 shrink-0" />
                  <a href="mailto:marketing@beingingenious.in" className="hover:text-blue-500 transition-colors text-[#000] capitalize tracking-wider no-underline">
                    marketing@beingingenious.in
                  </a>
                </div>
              </div>
            </div>

          </div> 

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs tracking-wider capitalize text-[#000] font-normal">
            <p>
              &copy; 2026 Being Ingenious. All rights reserved.
            </p>

            <div className="flex items-center gap-8">
              <Link to="/terms-and-conditions" className="hover:text-blue-500 transition-colors no-underline">
                Terms & Conditions
              </Link>
              <Link to="/privacy-policy" className="hover:text-blue-500 transition-colors no-underline">
                Privacy Policy
              </Link>
            </div>
          </div>

        </div>
      </footer>

      {/* ================= FIXED TERMS & CONDITIONS POPUP BAR ================= */}
      {showTermsBar && (
        <div 
          style={{ fontFamily: "'ITC Avant Garde Gothic', sans-serif" }}
          className="fixed bottom-6 left-6 z-50 max-w-[340px] sm:max-w-[420px] rounded-2xl bg-[#0f172a]/95 border border-white/15 p-4 sm:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.55)] backdrop-blur-xl animate-in fade-in slide-in-from-bottom-6 duration-500"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-[#0A95DC]/15 flex items-center justify-center text-[#0A95DC] shrink-0 mt-0.5 border border-[#0A95DC]/30">
              <LuShieldCheck className="w-5 h-5" />
            </div>

            <div className="space-y-2">
              <h5 className="text-xs sm:text-sm font-bold text-white tracking-wide">
                Terms & Privacy Consent
              </h5>
              <p className="text-[11px] sm:text-xs text-slate-300 leading-relaxed font-normal">
                We use cookies and analyze traffic to optimize your digital experience. By browsing, you accept our{' '}
                <Link to="/terms-and-conditions" className="text-[#0A95DC] underline hover:text-white transition-colors">
                  Terms & Conditions
                </Link>{' '}
                and{' '}
                <Link to="/privacy-policy" className="text-[#0A95DC] underline hover:text-white transition-colors">
                  Privacy Policy
                </Link>.
              </p>

              {/* Accept & Decline Action Buttons */}
              <div className="flex items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleAcceptTerms}
                  className="flex-1 py-2 px-3 rounded-lg bg-gradient-to-r from-[#0A95DC] to-[#1D4ED8] hover:from-[#0882bf] hover:to-[#1740b2] text-white text-[11px] font-semibold uppercase tracking-wider transition-all shadow-md shadow-blue-500/20 active:scale-95"
                >
                  Accept
                </button>
                <button
                  type="button"
                  onClick={handleDeclineTerms}
                  className="py-2 px-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-[11px] font-semibold uppercase tracking-wider transition-all active:scale-95"
                >
                  Decline
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}