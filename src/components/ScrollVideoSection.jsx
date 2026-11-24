import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { LuArrowUpRight } from 'react-icons/lu'; 
const VIDEO_URL =
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/45567745-d826-44a2-a5ce-7ef670944e60.mp4'; 
const CUES = [
  [0.0, 0.0, 0.15, 0.23],
  [0.35, 0.43, 0.57, 0.65],
  [0.77, 0.85, 1.1, 1.2],
];

const DRIFT = 22; 

const PANEL_DATA = [
  {
    id: 'panel-1',
    eyebrowLeft: 'Objects studio',
    eyebrowRight: 'No. 112 Render Lane',
    titleLines: ['Built at four.', 'Out by seven.'],
    sub: 'Six kinds of mesh, one render farm, and a queue that starts before the sun does.',
    ctaText: 'View the reel',
    ctaHref: '#board',
  },
  {
    id: 'panel-2',
    eyebrowLeft: 'Across the studio',
    eyebrowRight: null,
    titleLines: ['Flat, never bent.'],
    sub: 'The mesh should still be clean when it reaches the viewport. We export to order, never before.',
    ctaText: 'Tour our space',
    ctaHref: '#visit',
  },
  {
    id: 'panel-3',
    eyebrowLeft: 'The surface',
    eyebrowRight: null,
    titleLines: ['Smooth enough to', 'hold a light pass.'],
    sub: 'Custom surface shaders whipped every morning, spread to the edge and weighed by the quarter pound.',
    ctaText: 'Start a brief',
    ctaHref: '#order',
  },
]; 
const GRAIN_SVG_URI = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3'/></filter><rect width='140' height='140' filter='url(%23n)' opacity='.45'/></svg>")`;

export default function ScrollVideoSection() {
  const trackRef = useRef(null);
  const clipRef = useRef(null);
  const meterRef = useRef(null);
  const panelRefs = useRef([]);

  useEffect(() => {
    const clip = clipRef.current;
    const meter = meterRef.current;
    const track = trackRef.current;
    const panels = panelRefs.current;

    if (!clip || !meter || !track) return;

    let progress = 0;
    let seekTo = 0;
    let seekAt = 0;
    let duration = 0;
    let ready = false;
    let started = false;
    let attached = false;
    let rafId = null;
    let objectUrl = null;
    let bailTimer = null;
    let decodeTimer = null; 
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const smooth = (t) => t * t * (3 - 2 * t);
    const ramp = (p, a, b) => {
      if (b <= a) return p >= b ? 1 : 0;
      return smooth(clamp((p - a) / (b - a), 0, 1));
    }; 
    const readScroll = () => {
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const max = rect.height - window.innerHeight;
      const scrolled = -rect.top;
      progress = max > 0 ? clamp(scrolled / max, 0, 1) : 0;
      if (duration) {
        seekTo = progress * duration;
      }
    }; 
    const paint = () => {
      if (meter) {
        meter.style.transform = `scaleX(${progress})`;
      }

      for (let i = 0; i < panels.length; i++) {
        const el = panels[i];
        const c = CUES[i];
        if (!el || !c) continue;

        const enter = ramp(progress, c[0], c[1]);
        const leave = ramp(progress, c[2], c[3]);
        const o = enter * (1 - leave);
        const y = (1 - enter) * DRIFT - leave * DRIFT;

        el.style.opacity = o;
        el.style.transform = `translate3d(0, ${y}px, 0)`;
        el.style.pointerEvents = o > 0.6 ? 'auto' : 'none';
      }
    };
 
    const frame = () => {
      if (ready && duration) {
        const gap = seekTo - seekAt;
        if (Math.abs(gap) > 0.0008) {
          seekAt += gap * 0.115; // easing factor
          if (clip.readyState >= 2 && !clip.seeking) {
            try {
              clip.currentTime = seekAt;
            } catch (e) {
              // Ignore rapid seek exceptions on mobile browsers
            }
          }
        }
      }
      paint();
      rafId = requestAnimationFrame(frame);
    };

    const start = () => {
      if (started) return;
      started = true;
      ready = true;
      readScroll();
      seekAt = seekTo;
    };

    const onLoadedMetadata = () => {
      duration = clip.duration || 0;
      clip.pause();
      readScroll();
      seekAt = seekTo;
      try {
        clip.currentTime = seekAt;
      } catch (e) {}
    };

    const attach = (src) => {
      if (attached) return;
      attached = true;

      clip.addEventListener('loadedmetadata', onLoadedMetadata);
      clip.addEventListener('loadeddata', start);
      clip.addEventListener('canplaythrough', start);
      clip.addEventListener('error', start);

      clip.src = src;
      clip.load();

      decodeTimer = setTimeout(start, 12000);
    };

    // --- Silent Background Blob Preload for Instant Frame Seeking ---
    const preload = () => {
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;

      bailTimer = setTimeout(() => {
        if (!attached) {
          if (ctrl) ctrl.abort();
          attach(VIDEO_URL);
        }
      }, 15000);

      fetch(VIDEO_URL, ctrl ? { signal: ctrl.signal } : undefined)
        .then((res) => {
          if (!res.ok || !res.body) throw new Error('Stream unavailable');
          const reader = res.body.getReader();
          const chunks = [];

          function pump() {
            return reader.read().then((r) => {
              if (r.done) {
                return new Blob(chunks, { type: 'video/mp4' });
              }
              chunks.push(r.value);
              return pump();
            });
          }
          return pump();
        })
        .then((blob) => {
          clearTimeout(bailTimer);
          objectUrl = URL.createObjectURL(blob);
          attach(objectUrl);
        })
        .catch(() => {
          clearTimeout(bailTimer);
          attach(VIDEO_URL);
        });
    };

    // --- iOS Safari Frame Unlock ---
    const unlock = () => {
      const p = clip.play();
      if (p && p.then) {
        p.then(() => clip.pause()).catch(() => {});
      } else {
        clip.pause();
      }
    };

    const unlockEvents = ['touchstart', 'pointerdown', 'wheel', 'keydown'];
    unlockEvents.forEach((ev) => {
      window.addEventListener(ev, unlock, { once: true, passive: true });
    });

    // --- Event Wiring ---
    window.addEventListener('scroll', readScroll, { passive: true });
    window.addEventListener('resize', readScroll);

    readScroll();
    paint();
    preload();
    rafId = requestAnimationFrame(frame);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(bailTimer);
      clearTimeout(decodeTimer);
      window.removeEventListener('scroll', readScroll);
      window.removeEventListener('resize', readScroll);
      unlockEvents.forEach((ev) => window.removeEventListener(ev, unlock));
      clip.removeEventListener('loadedmetadata', onLoadedMetadata);
      clip.removeEventListener('loadeddata', start);
      clip.removeEventListener('canplaythrough', start);
      clip.removeEventListener('error', start);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  return (
    <section
      ref={trackRef}
      style={{ fontFamily: "'ITC Avant Garde Gothic', sans-serif" }}
      className="relative w-full h-[560vh] min-h-[3200px] bg-white text-slate-950 font-avant select-none antialiased"
    >
      {/* Sticky Full-Viewport Stage */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-white">
        
        {/* 1. BACKGROUND VIDEO STAGE */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-white">
          <video
            ref={clipRef}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            className="absolute top-1/2 left-1/2 w-full h-full -translate-x-1/2 -translate-y-1/2 scale-[1.02] object-cover contrast-[1.03] will-change-transform"
          />

          {/* Pure White + Blue-400 Subtle Editorial Veil */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `
                linear-gradient(to bottom, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.16) 24%, rgba(255,255,255,0.16) 76%, rgba(255,255,255,0.86) 100%),
                radial-gradient(100% 80% at 50% 48%, rgba(255,255,255,0) 0%, rgba(248,250,252,0.45) 100%),
                radial-gradient(60% 50% at 50% 50%, rgba(96,165,250,0.08) 0%, rgba(255,255,255,0) 100%),
                rgba(255,255,255,0.22)
              `,
            }}
          />

          {/* Fine SVG Turbulence Grain */}
          <div
            className="absolute -inset-1/2 opacity-[0.11] mix-blend-multiply pointer-events-none"
            style={{ backgroundImage: GRAIN_SVG_URI }}
          />
        </div>

        {/* 2. TOP SCROLL PROGRESS METER (Blue-400 Hairline) */}
        <i
          ref={meterRef}
          className="absolute top-0 left-0 z-50 h-[3px] w-full bg-blue-400 origin-left scale-x-0 shadow-[0_0_12px_rgba(96,165,250,0.65)]"
        />

        {/* 3. CHROME HEADER */}
        <header
          className="absolute top-0 left-0 right-0 z-40 flex items-center justify-between gap-3 px-4 sm:px-8 md:px-12 pt-4 pb-4"
          style={{
            paddingTop: 'max(16px, calc(env(safe-area-inset-top, 0px) + 12px))',
            background:
              'linear-gradient(to bottom, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.80) 72%, rgba(255,255,255,0) 100%)',
          }}
        >
          {/* Brand Mark */}
          <div className="flex items-center gap-2.5 text-[15px] sm:text-base font-bold tracking-[-0.015em] text-slate-950 min-w-0 shrink">
            <span
              className="text-blue-400 text-lg leading-none hidden xs:inline-block"
              aria-hidden="true"
            >
              &#10037;
            </span>
            <span>Cast &amp; Render</span>
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-4 sm:gap-7 shrink-0">
            <a
              href="#board"
              className="hidden md:inline-block text-[14.5px] font-medium tracking-[-0.008em] text-slate-700 hover:text-blue-400 transition-colors duration-300 no-underline"
            >
              Works
            </a>
            <a
              href="#visit"
              className="hidden md:inline-block text-[14.5px] font-medium tracking-[-0.008em] text-slate-700 hover:text-blue-400 transition-colors duration-300 no-underline"
            >
              About
            </a>
            <a
              href="#order"
              style={{ WebkitTextFillColor: '#ffffff' }}
              className="inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-4 sm:px-5 rounded-full bg-slate-950 hover:bg-blue-400 text-white text-[13px] sm:text-[14.5px] font-medium tracking-[-0.008em] whitespace-nowrap no-underline border border-slate-900/10 shadow-[0_4px_14px_rgba(15,23,42,0.12)] hover:shadow-[0_6px_20px_rgba(96,165,250,0.4)] hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
            >
              <span>Start a brief</span>
              <LuArrowUpRight className="text-blue-400 group-hover:text-white text-sm" />
            </a>
          </nav>
        </header>

        {/* 4. CROSS-FADING PANELS LAYER */}
        <main className="absolute inset-0 z-20 pointer-events-none">
          {PANEL_DATA.map((panel, index) => (
            <div
              key={panel.id}
              ref={(el) => (panelRefs.current[index] = el)}
              style={{
                paddingTop: 'max(100px, calc(env(safe-area-inset-top, 0px) + 84px))',
                paddingBottom: 'max(92px, calc(env(safe-area-inset-bottom, 0px) + 76px))',
              }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center px-5 sm:px-10 md:px-16 opacity-0 will-change-[opacity,transform]"
            >
              {/* Eyebrow Badge */}
              <div className="inline-flex items-center justify-center flex-wrap gap-x-2.5 gap-y-1 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-blue-400/30 shadow-[0_2px_12px_rgba(96,165,250,0.12)] text-[11px] sm:text-[12.5px] font-semibold tracking-[0.06em] uppercase text-slate-700 mb-4 sm:mb-6 max-w-[46ch]">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                <span>{panel.eyebrowLeft}</span>
                {panel.eyebrowRight && (
                  <>
                    <span className="text-blue-400 font-bold">&middot;</span>
                    <span className="text-slate-500">{panel.eyebrowRight}</span>
                  </>
                )}
              </div>

              {/* Display Heading */}
              <h1 className="font-normal text-[clamp(30px,9.5vw,52px)] md:text-[clamp(44px,7.1vw,102px)] leading-[0.98] tracking-[-0.036em] text-slate-950 max-w-[12ch] md:max-w-[15ch] [text-wrap:balance]">
                {panel.titleLines.map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i < panel.titleLines.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </h1>

              {/* Subtitle */}
              <p className="mt-4 sm:mt-6 text-[15px] sm:text-[clamp(15px,1.28vw,19px)] leading-[1.55] tracking-[-0.008em] text-slate-600 font-normal max-w-[34ch] sm:max-w-[46ch] [text-wrap:pretty]">
                {panel.sub}
              </p>

              {/* CTA Pill Button */}
              <div className="mt-7 sm:mt-10 pointer-events-auto w-full flex justify-center">
                <Link
                  to={panel.ctaHref}
                  style={{ WebkitTextFillColor: '#ffffff' }}
                  className="group inline-flex items-center justify-center gap-2.5 h-11 sm:h-12 px-6 sm:px-7 w-full max-w-[260px] sm:max-w-[240px] rounded-full bg-slate-950 hover:bg-blue-400 text-white text-[14px] sm:text-[15px] font-medium tracking-[-0.008em] no-underline border border-blue-400/25 shadow-[0_10px_25px_rgba(15,23,42,0.16)] hover:shadow-[0_12px_30px_rgba(96,165,250,0.45)] hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
                >
                  <span>{panel.ctaText}</span>
                  <span className="w-6 h-6 rounded-full bg-blue-400 group-hover:bg-white text-slate-950 flex items-center justify-center transition-colors duration-300">
                    <LuArrowUpRight className="text-sm stroke-[2.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </main>

      </div>
    </section>
  );
}