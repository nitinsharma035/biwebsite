import React from "react";

const itcFontFamily = { fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif" };

const clientLogos = [
  { src: "/image/webp/amity-punjab.webp", alt: "Amity University Punjab" },
  { src: "/image/webp/dhulai.webp", alt: "Dhulai" },
  { src: "/image/webp/subh.webp", alt: "Subhhousing" },
  { src: "/image/webp/farmique.webp", alt: "Farmique" },
  { src: "/image/webp/amity.webp", alt: "Amity International School" },
  { src: "/image/webp/ananta.webp", alt: "Ananta" },
  { src: "/image/webp/ar.webp", alt: "Alpha Resources" },
  { src: "/image/webp/arg-grpoup.webp", alt: "ARG Group" },
  { src: "/image/webp/arg-punam.webp", alt: "ARG Puram" },
  { src: "/image/webp/ashiana-foundation.webp", alt: "Ashiana Foundation" },
  { src: "/image/webp/atta.webp", alt: "Attavita" }, 
  { src: "/image/webp/awe.webp", alt: "Ageing With Ease" },
  { src: "/image/webp/bc.webp", alt: "Bhiwadi Connect" },
  { src: "/image/webp/cg.webp", alt: "CG Developers" },
  { src: "/image/webp/dupl.webp", alt: "Digital Upsho" },
  { src: "/image/webp/ekatran.webp", alt: "eKatrans" },
  { src: "/image/webp/gd.webp", alt: "GD Goenka School" },
  { src: "/image/webp/icobn.webp", alt: "ICOBN" },
  { src: "/image/webp/k-group.webp", alt: "Krish Group" },
  { src: "/image/webp/krish-heights.webp", alt: "Krish Heights" },
  { src: "/new-images/client-logo/kuldhara.png", alt: "Kuldhara Realestate" },
  { src: "/new-images/client-logo/lavanya-homes.webp", alt: "Lavanya" },
  { src: "/image/webp/macc.webp", alt: "MACC" },
  { src: "/new-images/client-logo/mogli-group.webp", alt: "Mogli Group" },
  { src: "/new-images/client-logo/manor-one.webp", alt: "Manor One" },
  { src: "/new-images/client-logo/m-salon.webp", alt: "M Salon" }, 
  { src: "/new-images/client-logo/rc-palace.webp", alt: "RC Palace Hotel" },
  { src: "/image/webp/rhn.webp", alt: "Rasoi NH-8" },
  { src: "/image/webp/rt.webp", alt: "Royal Retreat" },
  { src: "/image/webp/seasn.webp", alt: "Krish Seasons" },
  { src: "/image/webp/squre.webp", alt: "Krish Square" },
  { src: "/image/webp/te.webp", alt: "Tera Elegance" },
  { src: "/image/webp/tth.webp", alt: "Tick talk homes" },
  { src: "/new-images/client-logo/urbana-jawel.webp", alt: "urbana jewels" },
  { src: "/image/webp/Untitled-1.webp", alt: "Krish Harmony" },
  { src: "/image/webp/vsambar.webp", alt: "Manglam's vishamber" },
  { src: "/image/webp/Westway.webp", alt: "Ananta Westway Heights" },
  { src: "/new-images/client-logo/7-heaven.webp", alt: "7th heaven" },
  { src: "/image/webp/aavas.webp", alt: "Aavas Housing" },
  { src: "/image/webp/aditi.webp", alt: "Aditi Beauty School" },
  { src: "/new-images/client-logo/aura.webp", alt: "Krish Aura Height" },
  { src: "/new-images/client-logo/alimvista.webp", alt: "Alim Vista" },
  { src: "/new-images/client-logo/antara.webp", alt: "Antara" },
  { src: "/new-images/client-logo/ashiana-housing.webp", alt: "Ashiana Housing" },
  { src: "/new-images/client-logo/heroecomed.webp", alt: "Hero Ecomed" },
  { src: "/new-images/client-logo/idt.webp", alt: "IDT" },
  { src: "/new-images/client-logo/kika.webp", alt: "Kika" },
  { src: "/new-images/client-logo/macklano.webp", alt: "Macklano" },
  { src: "/new-images/client-logo/mop.webp", alt: "MOP" },
  { src: "/new-images/client-logo/omron.webp", alt: "Omron" },
  { src: "/new-images/client-logo/pll.webp", alt: "PLL" },
  { src: "/new-images/client-logo/shivani.webp", alt: "Shivani" },
  { src: "/new-images/client-logo/tradeuno.webp", alt: "Tradeuno" },
  { src: "/new-images/client-logo/vardaan.webp", alt: "Vardaan" },
  { src: "/new-images/client-logo/waimea.webp", alt: "Waimea" },
  { src: "/new-images/client-logo/dgardencafe.webp", alt: "D Garden Cafe" },
  { src: "/new-images/client-logo/ganga.webp", alt: "Ganga valley" },
  { src: "/new-images/client-logo/trehan.webp", alt: "Trehan" },

];

const middleIndex = Math.ceil(clientLogos.length / 2);
const row1Logos = clientLogos.slice(0, middleIndex);
const row2Logos = clientLogos.slice(middleIndex);

export default function LogoSlider() {
  return (
    <section 
      style={itcFontFamily} 
      className="w-full bg-gradient-to-b from-gray-50 via-white to-gray-50 py-16 overflow-hidden relative font-avant"
    >
      <div className="max-w-4xl mx-auto text-center mb-20 px-4"> 
        <h2 className="text-2xl md:text-4xl uppercase font-[800] text-[#003142] tracking-wide">
          Chosen by <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-blue-500 font-[800]">Leading Brands</span>
        </h2>
        <p className="text-gray-500 text-sm sm:text-base md:text-lg mt-3 max-w-xl mx-auto font-normal">
          We collaborate closely with top enterprises, schools and real-estate leaders to create lasting digital impact.
        </p>
      </div>

      <div className="relative w-full flex flex-col gap-6 md:gap-10 overflow-hidden select-none marquee-hardware-container">
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-44 bg-gradient-to-r from-gray-50 via-gray-50/20 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-44 bg-gradient-to-l from-gray-50 via-gray-50/20 to-transparent z-10 pointer-events-none" />

        {/* Row 1 */}
        <div className="w-full overflow-hidden flex execution-layer">
          <div className="pure-css-marquee-left-v2 flex gap-6 md:gap-10 items-center">
            {row1Logos.map((logo, index) => (
              <div 
                key={`row1-1-${index}`} 
                className="bg-white rounded-[1.2rem] md:rounded-[1.6rem] border border-gray-100 flex-shrink-0 flex items-center justify-center w-[180px] md:w-[250px] h-[105px] md:h-[135px] p-3 md:p-4 cursor-pointer hover:border-gray-300 transition-all duration-300"
              >
                <img 
                  src={logo.src} 
                  alt={logo.alt} 
                  className="w-full h-full object-contain pointer-events-none" 
                  onError={(e) => { e.currentTarget.style.display = 'none'; }} 
                />
              </div>
            ))}
            {row1Logos.map((logo, index) => (
              <div 
                key={`row1-2-${index}`} 
                className="bg-white rounded-[1.2rem] md:rounded-[1.6rem] border border-gray-100 flex-shrink-0 flex items-center justify-center w-[180px] md:w-[250px] h-[105px] md:h-[135px] p-3 md:p-4 cursor-pointer hover:border-gray-300 transition-all duration-300"
              >
                <img 
                  src={logo.src} 
                  alt={logo.alt} 
                  className="w-full h-full object-contain pointer-events-none" 
                  onError={(e) => { e.currentTarget.style.display = 'none'; }} 
                />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 */}
        <div className="w-full overflow-hidden flex execution-layer">
          <div className="pure-css-marquee-right-v2 flex gap-6 md:gap-10 items-center">
            {row2Logos.map((logo, index) => (
              <div 
                key={`row2-1-${index}`} 
                className="bg-white rounded-[1.2rem] md:rounded-[1.6rem] border border-gray-100 flex-shrink-0 flex items-center justify-center w-[180px] md:w-[250px] h-[105px] md:h-[135px] p-3 md:p-4 cursor-pointer hover:border-gray-300 transition-all duration-300"
              >
                <img 
                  src={logo.src} 
                  alt={logo.alt} 
                  className="w-full h-full object-contain pointer-events-none" 
                  onError={(e) => { e.currentTarget.style.display = 'none'; }} 
                />
              </div>
            ))}
            {row2Logos.map((logo, index) => (
              <div 
                key={`row2-2-${index}`} 
                className="bg-white rounded-[1.2rem] md:rounded-[1.6rem] border border-gray-100 flex-shrink-0 flex items-center justify-center w-[180px] md:w-[250px] h-[105px] md:h-[135px] p-3 md:p-4 cursor-pointer hover:border-gray-300 transition-all duration-300"
              >
                <img 
                  src={logo.src} 
                  alt={logo.alt} 
                  className="w-full h-full object-contain pointer-events-none" 
                  onError={(e) => { e.currentTarget.style.display = 'none'; }} 
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .execution-layer:hover .pure-css-marquee-left-v2,
        .execution-layer:hover .pure-css-marquee-right-v2 {
          animation-play-state: paused !important;
        }
        .pure-css-marquee-left-v2, 
        .pure-css-marquee-right-v2 {
          display: flex !important;
          flex-direction: row !important;
          flex-wrap: nowrap !important;
          width: max-content !important;
        }
        .pure-css-marquee-left-v2 {
          animation: trueHardwareScrollLeft 45s linear infinite !important;
        }
        .pure-css-marquee-right-v2 {
          animation: trueHardwareScrollRight 45s linear infinite !important;
        }
        @keyframes trueHardwareScrollLeft {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes trueHardwareScrollRight {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
      `}</style>
    </section>
  );
}