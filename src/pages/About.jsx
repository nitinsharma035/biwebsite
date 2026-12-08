import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  ArrowRight,
  FileText,
  Calendar,
  Users,
  Trophy,
  CheckCircle2
} from "lucide-react";
import LogoSlider from "../components/LogoSlider";
import Valuesection from "../components/Valuesection";

const itcFontFamily = { fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif" };

/* ================= DARTBOARD ASSETS & PHYSICS CONSTANTS ================= */
const boardSrc = "new-images/board.webp";
const dartSrc = "new-images/dart.webp";

const R = Math.PI / 180;
const NX = 400, NY = 24, D = 400, D0 = 205, D1 = 400; // nail position, board size, rope drop range
const TD0 = 0.35, TD = 0.75, SW = 2, FL = 0.35;        // drop delay, drop time, swing-before-hit, flight time
const TS = TD0 + TD, TH = TS + SW, TL = TH - FL;       // swing start, hit time, launch time

// dart image measurements: tip point (px in dart.webp) + original axis angle
const DA = { w: 700, tx: 0, ty: 457, ang: 151.4, len: 802 };
const LD = 310;
const S = LD / DA.len;
const ALPHA = 180;              // 180 = Right side (3 o'clock / board number 6) se aayega
const ROT = ALPHA - DA.ang, DIST = 720;
const HX = -0.0004 * D, HY = -0.01 * D; // bullseye offset from board centre

const DART_CSS = `
.db-root{--blue:#0A95DC;position:relative;width:100%;height:100%;overflow:visible;background:transparent;pointer-events:none}
.db-scene{position:absolute;left:0;top:0;width:800px;height:760px;transform-origin:0 0;pointer-events:none}
.db-pw{position:absolute;inset:0;filter:drop-shadow(0 18px 16px rgba(0,0,0,.22));z-index:1;pointer-events:none}
.db-pend{position:absolute;left:0;top:0;width:0;height:0;will-change:transform;pointer-events:none}
.db-board{position:absolute;left:-200px;width:400px;height:400px;display:block;max-width:none;border-radius:50%;pointer-events:auto;cursor:grab;user-select:none;-webkit-user-drag:none;touch-action:none}
.db-board:active{cursor:grabbing}
.db-nail{position:absolute;left:392px;top:16px;width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#9aa0b5 55%,#4b5068);box-shadow:0 2px 4px rgba(0,0,0,.4);z-index:2;pointer-events:none}
.db-dart{position:absolute;left:0;top:0;width:0;height:0;opacity:0;z-index:4;will-change:transform;pointer-events:none}
.db-dart img{position:absolute;display:block;max-width:none;filter:drop-shadow(5px 7px 5px rgba(0,0,0,.35));pointer-events:auto;cursor:grab;user-select:none;-webkit-user-drag:none;touch-action:none}
.db-dart img:active{cursor:grabbing}
.db-tr{position:absolute;left:0;top:0;width:0;height:0;opacity:0;z-index:3;pointer-events:none}
.db-tr i{position:absolute;left:0;border-radius:3px;background:linear-gradient(90deg,var(--blue),transparent)}
.db-ring{position:absolute;width:60px;height:60px;margin:-30px 0 0 -30px;border:3px solid #fff;box-shadow:0 0 14px var(--blue);border-radius:50%;opacity:0;z-index:3;pointer-events:none}
.db-ring.go{animation:db-rg .6s ease-out}
@keyframes db-rg{from{transform:scale(.2);opacity:.95}to{transform:scale(2.6);opacity:0}}
.db-p{position:absolute;left:0;top:0;border-radius:50%;z-index:5;pointer-events:none}
`;

function DartBoard({ className = "", style }) {
  const refs = useRef({});
  const stateRef = useRef({
    T0: performance.now(),
    impulses: [],
    isDragging: false,
    dragStartX: 0,
    dragStartAngle: 0,
    targetDragAngle: 0,
    currentDragAngle: 0,
  });
  const set = (k) => (e) => (refs.current[k] = e);

  // Click/Hold start (Mouse + Touch dono ke liye)
  const startDrag = (clientX) => {
    stateRef.current.isDragging = true;
    stateRef.current.dragStartX = clientX;
    stateRef.current.dragStartAngle = stateRef.current.currentDragAngle;
    document.body.style.cursor = "grabbing";
  };

  const handleMouseDown = (e) => {
    if (e.button !== 0) return; // sirf left click
    e.preventDefault();
    e.stopPropagation();
    startDrag(e.clientX);
  };

  const handleTouchStart = (e) => {
    if (!e.touches?.length) return;
    e.stopPropagation();
    startDrag(e.touches[0].clientX);
  };

  useEffect(() => {
    const el = refs.current;
    if (!el.root || !el.scene) return;

    const fit = () => {
      if (!el.root || !el.scene) return;
      const w = el.root.clientWidth, h = el.root.clientHeight;
      const s = Math.min(w / 800, h / 760);
      el.scene.style.transform = `translate(${(w - 800 * s) / 2}px,0) scale(${s})`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el.root);

    // Drag move handler
    const updateDrag = (clientX) => {
      if (!stateRef.current.isDragging) return;
      const deltaX = clientX - stateRef.current.dragStartX;

      // Pendulum pivot top par hai:
      // Board ko LEFT le jane ke liye positive angle (+th -> x = -d*sin(th) < 0)
      // Board ko RIGHT le jane ke liye negative angle (-th -> x = -d*sin(th) > 0)
      // Isliye mouse left (deltaX < 0) par angle positive, mouse right (deltaX > 0) par angle negative
      const maxAngle = 28 * R;
      const sensitivity = 0.0038;
      const rawAngle = stateRef.current.dragStartAngle - deltaX * sensitivity;
      stateRef.current.targetDragAngle = Math.max(-maxAngle, Math.min(maxAngle, rawAngle));
    };

    const onMouseMove = (e) => updateDrag(e.clientX);
    const onTouchMove = (e) => {
      if (e.touches?.length) updateDrag(e.touches[0].clientX);
    };

    // Release handler -> damped pendulum swing
    const endDrag = () => {
      if (!stateRef.current.isDragging) return;
      stateRef.current.isDragging = false;
      document.body.style.cursor = "";

      const releaseAngle = stateRef.current.currentDragAngle;
      const elapsed = (performance.now() - stateRef.current.T0) / 1000;

      if (Math.abs(releaseAngle) > 0.004) {
        stateRef.current.impulses.push({
          start: elapsed,
          amp: releaseAngle,
        });
      }

      stateRef.current.targetDragAngle = 0;
      stateRef.current.currentDragAngle = 0;
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", endDrag);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", endDrag);
    window.addEventListener("touchcancel", endDrag);

    // rope length (board drop + bounce when the rope pulls tight)
    const dOf = (t) => {
      if (t < TD0) return D0;
      if (t < TS) { const p = (t - TD0) / TD; return D0 + (D1 - D0) * p * p; }
      const u = t - TS;
      return D1 + 22 * Math.exp(-6 * u) * Math.sin(15 * u);
    };

    // swing angle (initial swing + dart hit wobble + click-drag pendulum motion)
    const thOf = (t, dt) => {
      const u = t - TS;
      let th = 0;

      if (u > 0) {
        const g = u < SW ? Math.exp(-0.08 * u) : Math.exp(-0.16) * Math.exp(-0.5 * (u - SW));
        th += 12 * R * g * Math.sin((2 * Math.PI * u) / 2.7);
        if (t > TH) {
          const s = t - TH;
          th += 2.2 * R * Math.exp(-5 * s) * Math.sin(30 * s);
        }
      }

      if (stateRef.current.isDragging) {
        const dragLerp = 1 - Math.exp(-22 * dt);
        stateRef.current.currentDragAngle +=
          (stateRef.current.targetDragAngle - stateRef.current.currentDragAngle) * dragLerp;
        th += stateRef.current.currentDragAngle;
      }

      stateRef.current.impulses = stateRef.current.impulses.filter((imp) => {
        const dtImp = t - imp.start;
        if (dtImp < 0) return true;
        if (dtImp > 8.0) return false;
        th += imp.amp * Math.exp(-0.52 * dtImp) * Math.cos((2 * Math.PI * dtImp) / 2.3);
        return true;
      });

      return th;
    };

    // local board point -> scene coordinates
    const bp = (lx, ly, th, d) => [
      NX + lx * Math.cos(th) - (d + ly) * Math.sin(th),
      NY + lx * Math.sin(th) + (d + ly) * Math.cos(th),
    ];

    stateRef.current.T0 = performance.now();
    let last = stateRef.current.T0, hit = false, ps = [], raf;

    const impact = (x, y, a) => {
      hit = true;
      if (el.ring) {
        el.ring.style.left = x + "px";
        el.ring.style.top = y + "px";
        el.ring.classList.remove("go");
        void el.ring.offsetWidth;
        el.ring.classList.add("go");
      }
      const cols = ["var(--blue)", "#830FBC", "#003142", "var(--blue)"];
      for (let i = 0; i < 18; i++) {
        const an = (a + 180 + (Math.random() - 0.5) * 130) * R;
        const v = 150 + Math.random() * 320, z = 3 + Math.random() * 3;
        const e = document.createElement("div");
        e.className = "db-p";
        e.style.width = e.style.height = z + "px";
        e.style.background = cols[i % 4];
        el.scene?.appendChild(e);
        ps.push({ e, x, y, vx: Math.cos(an) * v, vy: Math.sin(an) * v, l: 0.5 + Math.random() * 0.4 });
      }
    };

    const draw = (t, dt) => {
      const d = dOf(t), th = thOf(t, dt);
      if (el.pend) el.pend.style.transform = `translate(${NX}px,${NY}px) rotate(${th}rad)`;
      if (el.board) el.board.style.top = d - D / 2 + "px";
      const ax = (D / 2) * Math.sin(36 * R), ay = d - (D / 2) * Math.cos(36 * R);
      if (el.r1) { el.r1.setAttribute("x2", -ax); el.r1.setAttribute("y2", ay); }
      if (el.r2) { el.r2.setAttribute("x2", ax); el.r2.setAttribute("y2", ay); }
      if (el.g1) { el.g1.setAttribute("cx", -ax); el.g1.setAttribute("cy", ay); }
      if (el.g2) { el.g2.setAttribute("cx", ax); el.g2.setAttribute("cy", ay); }

      if (t >= TL) {
        const [tx, ty] = bp(HX, HY, th, d);
        let x = tx, y = ty, rot = ROT + th / R;
        const a = ALPHA + th / R;
        if (t < TH) {
          const p = (t - TL) / FL, rem = DIST * (1 - Math.pow(p, 1.7));
          x -= Math.cos(a * R) * rem;
          y -= Math.sin(a * R) * rem;
          if (el.tr) {
            el.tr.style.opacity = Math.min(1, p * 2.5);
            el.tr.style.transform = `translate(${x - Math.cos(a * R) * LD}px,${y - Math.sin(a * R) * LD}px) rotate(${a + 180}deg)`;
          }
        } else {
          rot += 7 * Math.exp(-6 * (t - TH)) * Math.sin(32 * (t - TH));
          if (el.tr) el.tr.style.opacity = 0;
          if (!hit) impact(tx, ty, a);
        }
        if (el.dart) {
          el.dart.style.opacity = 1;
          el.dart.style.transform = `translate(${x}px,${y}px) rotate(${rot}deg)`;
        }
      }

      ps = ps.filter((p) => {
        p.vy += 900 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.l -= dt;
        if (p.l <= 0) { p.e.remove(); return false; }
        p.e.style.transform = `translate(${p.x}px,${p.y}px)`;
        p.e.style.opacity = Math.min(1, p.l / 0.3);
        return true;
      });
    };

    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      draw((now - stateRef.current.T0) / 1000, dt);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", endDrag);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", endDrag);
      window.removeEventListener("touchcancel", endDrag);
      document.body.style.cursor = "";
      ps.forEach((p) => p.e.remove());
    };
  }, []);

  return (
    <div ref={set("root")} className={`db-root ${className}`} style={style}>
      <style>{DART_CSS}</style>
      <div ref={set("scene")} className="db-scene">
        <div className="db-pw">
          <div ref={set("pend")} className="db-pend">
            <svg width="1" height="1" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
              <g stroke="#003142" strokeWidth="3" strokeLinecap="round">
                <line ref={set("r1")} x1="0" y1="0" />
                <line ref={set("r2")} x1="0" y1="0" />
              </g>
              <circle ref={set("g1")} r="6" fill="#c9cee0" stroke="#003142" strokeWidth="2" />
              <circle ref={set("g2")} r="6" fill="#c9cee0" stroke="#003142" strokeWidth="2" />
            </svg>
            <img
              ref={set("board")}
              className="db-board"
              src={boardSrc}
              alt="Dart board"
              draggable={false}
              onMouseDown={handleMouseDown}
              onTouchStart={handleTouchStart}
            />
          </div>
        </div>
        <div className="db-nail" />
        <div ref={set("tr")} className="db-tr">
          <i style={{ top: -1, width: 240, height: 3 }} />
          <i style={{ top: -15, width: 150, height: 2, opacity: 0.6 }} />
          <i style={{ top: 13, width: 170, height: 2, opacity: 0.6 }} />
        </div>
        <div ref={set("dart")} className="db-dart">
          <img
            src={dartSrc}
            alt="Dart"
            draggable={false}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            style={{ left: -DA.tx * S, top: -DA.ty * S, width: DA.w * S }}
          />
        </div>
        <div ref={set("ring")} className="db-ring" />
      </div>
    </div>
  );
}

/* ================= ABOUT SECTION SLIDER IMAGES ================= */
const aboutImages = [
  "new-images/threesixty-deegree.png",
  "new-images/start.png",
  "new-images/funnel.png",
  "new-images/data-driven.png",
];

/* ================= COUNTER ANIMATION COMPONENT ================= */
const StatCounter = ({ targetString, duration = 1600 }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const isInView = useInView(elementRef, { once: true, amount: 0.3 });

  const targetNumber = parseInt(targetString.replace(/[^0-9]/g, ""), 10) || 0;
  const suffix = targetString.replace(/[0-9]/g, "");

  useEffect(() => {
    if (!isInView) return;

    let startTime = null;

    const animateCounter = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const progressRatio = Math.min(progress / duration, 1);
      const easeOutProgress = 1 - Math.pow(1 - progressRatio, 3);

      setCount(Math.floor(easeOutProgress * targetNumber));

      if (progress < duration) {
        requestAnimationFrame(animateCounter);
      } else {
        setCount(targetNumber);
      }
    };

    requestAnimationFrame(animateCounter);
  }, [isInView, targetNumber, duration]);

  return (
    <span ref={elementRef} className="tabular-nums">
      {count}{suffix}
    </span>
  );
};

const introStats = [
  {
    id: 1,
    value: "150+",
    label: "Projects Delivered",
    icon: <FileText size={20} className="text-[#830FBC]" />,
    bg: "bg-[#faf5ff]",
    border: "border-purple-100/80",
    valColor: "text-[#830FBC]",
    iconBg: "bg-purple-100/60",
  },
  {
    id: 2,
    value: "13+",
    label: "Years of Experience",
    icon: <Calendar size={20} className="text-[#0A95DC]" />,
    bg: "bg-[#f0f9ff]",
    border: "border-sky-100/80",
    valColor: "text-[#0A95DC]",
    iconBg: "bg-sky-100/60",
  },
  {
    id: 3,
    value: "40+",
    label: "Brands Empowered",
    icon: <Users size={20} className="text-[#0A95DC]" />,
    bg: "bg-[#f0f9ff]",
    border: "border-sky-100/80",
    valColor: "text-[#0A95DC]",
    iconBg: "bg-sky-100/60",
  },
  {
    id: 4,
    value: "25+",
    label: "Awards & Recognition",
    icon: <Trophy size={20} className="text-[#830FBC]" />,
    bg: "bg-[#faf5ff]",
    border: "border-purple-100/80",
    valColor: "text-[#830FBC]",
    iconBg: "bg-purple-100/60",
  },
];

const leaders = [
  {
    id: "founder",
    name: "Manoj Kumar",
    role: "Founder",
    image: "new-images/manoj-kumar.png",
    accent: "#0A95DC",
    bio: "With 13+ years in the industry, Manoj brings a blend of strategic thinking, hands-on leadership, and a deep belief in the power of creativity to transform ambitious businesses.",
    linkedin: "https://www.linkedin.com/",
  },
  {
    id: "managing-director",
    name: "Sarita Saini",
    role: "Managing Director",
    image: "new-images/sarita-saini.png",
    accent: "#830FBC",
    bio: "Driving operational excellence, client partnerships, and creative execution — ensuring every brand engagement moves seamlessly from bold concept to real-world market impact.",
    linkedin: "https://www.linkedin.com/",
  },
];

const teamMembers = [
  {
    name: "Tanvi Varshney",
    role: "CMO & Head of Marketing",
    image: "new-images/tanvi-black.png",
    hoverImage: "new-images/tanvi-color.png",
  },
  {
    name: "Nitin Chaudhary",
    role: "COO & Head of Operations",
    image: "new-images/nitin-chaudhary-black.png",
    hoverImage: "new-images/nitin-chaudhary-color.png",
  },
  {
    name: "Shubham Ghosh",
    role: "CCO & Head of Creative",
    image: "new-images/shubham-black.png",
    hoverImage: "new-images/shubham-color.png",
  }
];

const TeamCard = ({ member }) => {
  return (
    <div
      style={itcFontFamily}
      className="w-[240px] sm:w-[270px] lg:w-[280px] flex-shrink-0 group flex flex-col relative select-none cursor-pointer p-4"
    >
      <div
        style={{ perspective: "1200px" }}
        className="w-full aspect-[4/6] relative mb-5 pb-3"
      >
        <div
          className="w-full h-full relative overflow-hidden bg-slate-100 transition-all duration-500 ease-out origin-center rounded-[1.5rem]"
          style={{
            transform: "rotateY(-39deg) skewY(3deg) scale(0.96)",
            transformStyle: "preserve-3d",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "rotateY(0deg) skewY(0deg) scale(1.04)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "rotateY(-25deg) skewY(3deg) scale(0.96)";
          }}
        >
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover object-top filter grayscale-[20%] contrast-[1.05] transition-all duration-500 group-hover:opacity-0"
          />

          {member.hoverImage && (
            <img
              src={member.hoverImage}
              alt={`${member.name} hover`}
              className="absolute inset-0 w-full h-full object-cover object-top opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-white/10 group-hover:opacity-0 transition-opacity duration-400 pointer-events-none" />
        </div>
      </div>

      <div className="pl-1 flex flex-col text-left">
        <h4 className="text-sm sm:text-base font-bold text-[#003142] uppercase tracking-wider group-hover:text-[#0A95DC] transition-colors duration-300">
          {member.name}
        </h4>
        <p className="text-[11px] font-normal text-black tracking-wider uppercase mt-1">
          {member.role}
        </p>
      </div>
    </div>
  );
};

export default function About() {
  const scrollContainerRef = useRef(null);
  const ctaRef = useRef(null);
  const isCtaInView = useInView(ctaRef, { once: true, amount: 0.25 });
  const [currentAboutImg, setCurrentAboutImg] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentAboutImg((prev) => (prev + 1) % aboutImages.length);
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  const handleScroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 320;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <Helmet>
        <title>About Us | Being Ingenious</title>
        <meta
          name="description"
          content="Explore our extensive digital marketing capabilities, creative team, and values."
        />
        <meta property="og:title" content="About Us | Being Ingenious" />
      </Helmet>

      <main
        style={itcFontFamily}
        className="w-full min-h-screen bg-[#FAFBFD] text-black overflow-x-hidden font-avant selection:bg-[#830FBC]/20 selection:text-black"
      >
        {/* ================= 1. HERO SECTION ================= */}
        <section className="w-full pt-[104px] sm:pt-[124px] pb-14 sm:pb-20 bg-[#f7f8f9] border-b border-slate-200/70">
          <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-12 md:px-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-[38vh] sm:h-[52vh] md:h-[64vh] rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-900 mb-10 sm:mb-14"
            >
              <picture className="w-full h-full block">
                <source
                  media="(min-width: 768px)"
                  srcSet="new-images/bi-team.webp"
                />
                <img
                  src="new-images/bi-team.webp"
                  alt="Being Ingenious Team"
                  className="w-full h-full object-cover object-center select-none"
                />
              </picture>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-7"
              >
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#111827] leading-[1.08]">
                  From ideas to <br className="hidden sm:block" />
                  <span className="text-[#003142]">real-world impact.</span>
                </h1>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-5 flex flex-col items-start space-y-5 lg:pt-1"
              >
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal max-w-md">
                  We&apos;re a full-service creative agency helping ambitious brands grow through strategic thinking, compelling design, and meaningful digital experiences.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A95DC] hover:bg-[#003142] text-white text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 shadow-sm no-underline"
                  >
                    <span>Start a Project</span>
                    <ArrowRight size={15} />
                  </Link>

                  <Link
                    to="/work"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white hover:bg-slate-50 text-[#003142] border border-slate-300 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 no-underline"
                  >
                    Explore Work
                  </Link>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 sm:mt-14 bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 px-6 py-8 sm:px-10 sm:py-10"
            >
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 divide-y-0 lg:divide-x divide-slate-100">
                {introStats.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col items-center text-center justify-center px-2"
                  >
                    <span className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#111827]">
                      <StatCounter targetString={item.value} />
                    </span>
                    <p className="text-xs sm:text-sm text-slate-500 font-normal mt-2 max-w-[160px] leading-snug">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================= 2. ABOUT US SECTION ================= */}
        <section
          style={itcFontFamily}
          className="relative w-full py-16 sm:py-24 bg-white border-b border-slate-100 overflow-hidden font-avant"
        >
          <div className="relative z-10 w-full max-w-[1920px] mx-auto px-6 sm:px-12 md:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6"
              >
                <div className="relative rounded-3xl overflow-hidden border border-slate-200/70 aspect-[4/3] bg-slate-100">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentAboutImg}
                      src={aboutImages[currentAboutImg]}
                      alt={`About Being Ingenious ${currentAboutImg + 1}`}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55, ease: "easeInOut" }}
                      className="w-full h-full object-cover object-center"
                    />
                  </AnimatePresence>

                  
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 space-y-6 text-center lg:text-left flex flex-col items-center lg:items-start"
              >
                <div className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#0A95DC]" />
                  <span className="text-[11px] font-bold tracking-[0.25em] text-slate-500 uppercase">
                    ABOUT US
                  </span>
                </div>

                <h2 className="text-3xl sm:text-5xl md:text-6xl font-[800] tracking-tight text-[#003142] leading-[1.08]">
                  Ideas That Perform.{" "}
                  <span className="text-[#0A95DC]">Creativity That Sells.</span>
                </h2>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal max-w-xl">
                  Established in 2019, Being Ingenious is a full-service creative and digital marketing agency headquartered in Gurugram, India. We bring together strategic thinking, creative excellence and technology to help businesses build impactful brands and achieve sustainable growth.
                </p>

                <p className="text-slate-500 text-xs sm:text-sm md:text-[15px] leading-relaxed font-normal max-w-xl">
                  We believe that great marketing is not just about being seen; it is about making a meaningful difference. From building brand identities to creating digital experiences and performance-driven campaigns, we transform business objectives into ideas that connect, communicate and convert.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 w-full max-w-xl">
                  {[
                    "360° Brand Communication",
                    "Strategy-Led Creative Solutions",
                    "Data-Driven Marketing Approach",
                    "Performance & ROI Focused",
                  ].map((point) => (
                    <div
                      key={point}
                      className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#003142]"
                    >
                      <CheckCircle2 size={17} className="text-[#0A95DC] shrink-0" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ================= 3. LEADERSHIP SECTION ================= */}
        <section
          style={itcFontFamily}
          className="relative w-full py-20 sm:py-28 bg-[#fff] border-t border-slate-200/70 overflow-hidden font-avant"
        >
          <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:32px_32px] opacity-30 pointer-events-none" />
          <div className="absolute -top-24 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-[#0A95DC]/10 via-[#830FBC]/10 to-transparent blur-[130px] rounded-full pointer-events-none" />

          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-12 md:px-16">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#830FBC]" />
                  <span className="text-[11px] font-bold tracking-[0.25em] text-slate-500 uppercase">
                    LEADERSHIP
                  </span>
                </div>

                <h2 className="text-4xl sm:text-5xl md:text-6xl font-[800] tracking-tight text-[#003142] leading-[1.06]">
                  Visionaries at{" "}
                  <span className="text-[#0A95DC]">Heart.</span>
                </h2>
              </div>

              <p className="text-slate-500 text-xs sm:text-sm md:text-[15px] leading-relaxed font-normal max-w-md">
                Founded in 2019, we set out to build more than an agency — a space where ideas, technology, and human insight come together to shape brands that matter.
              </p>
            </div>

            <div className="flex flex-col space-y-8 sm:space-y-12">
              {leaders.map((leader, idx) => {
                const isSecond = idx % 2 === 1;

                return (
                  <motion.article
                    key={leader.id}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      background: isSecond
                        ? "linear-gradient(135deg, #003142 0%, #3b1261 48%, #830FBC 100%)"
                        : "linear-gradient(135deg, #07689f 0%, #0A95DC 45%, #003142 100%)",
                    }}
                    className="relative w-full rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(0,49,66,0.14)] grid grid-cols-1 lg:grid-cols-12 items-stretch"
                  >
                    <div
                      className={`pointer-events-none absolute ${
                        isSecond ? "left-0 lg:left-8" : "right-0 lg:right-8"
                      } bottom-0 w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] rounded-full bg-white/20 blur-[90px]`}
                    />

                    <div
                      className={`relative z-10 lg:col-span-8 flex flex-col justify-center text-left px-6 pt-9 pb-6 sm:px-12 sm:py-14 lg:py-14 text-white ${
                        isSecond
                          ? "lg:order-2 lg:pl-8 lg:pr-14"
                          : "lg:order-1 lg:pl-14 lg:pr-8"
                      }`}
                    >
                      <div className="inline-flex items-center gap-2.5 mb-2">
                        <span className="text-[10px] text-white/90">▶</span>
                        <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-white/90">
                          {leader.role}
                        </span>
                      </div>

                      <h3 className="text-3xl sm:text-4xl md:text-5xl font-[800] tracking-tight text-white leading-[1.1] mb-4">
                        {leader.name}
                      </h3>

                      <p className="text-xs sm:text-sm md:text-[15px] text-white/85 leading-relaxed font-normal mb-6">
                        {leader.bio}
                      </p>

                      <div className="flex items-center pt-1">
                        <a
                          href={leader.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${leader.name} LinkedIn`}
                          className="w-10 h-10 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#003142] backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-300 hover:scale-105"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                          </svg>
                        </a>
                      </div>
                    </div>

                    <div
                      className={`relative lg:col-span-4 min-h-[340px] sm:min-h-[420px] lg:min-h-[450px] flex items-end justify-center overflow-hidden select-none ${
                        isSecond
                          ? "lg:order-1 lg:justify-start lg:pl-4"
                          : "lg:order-2 lg:justify-end lg:pr-4"
                      }`}
                    >
                      <img
                        src={leader.image}
                        alt={leader.name}
                        className="relative z-10 w-[82%] sm:w-[65%] lg:w-full h-[340px] sm:h-[420px] lg:h-[450px] object-cover object-top rounded-t-2xl lg:rounded-none shadow-2xl lg:shadow-none"
                      />
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= 4. PEOPLE / TEAM SECTION ================= */}
        <section className="w-full py-10 sm:py-12 bg-[#FAFBFD] border-t border-gray-100 relative z-10 overflow-hidden">
          <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-12 md:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-4 xl:col-span-4 space-y-4 pr-0 lg:pr-4 text-center lg:text-left flex flex-col items-center lg:items-start">
                <span className="inline-flex items-center justify-center lg:justify-start gap-2 text-xs font-bold tracking-widest text-[#830FBC] uppercase">
                  <span className="w-2 h-2 rounded-full bg-[#830FBC]" />
                  OUR PEOPLE
                </span>

                <h3 className="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-[800] text-[#003142] tracking-tight leading-[1.05]">
                  A Team That Brings <br />Ideas to Life.
                </h3>

                <p className="text-gray-500 text-xs sm:text-sm font-normal max-w-md pt-2 leading-relaxed">
                  Strategists, designers, marketers, creators and problem-solvers — we&apos;re a diverse team united by a shared purpose: to build brands that make a difference.
                </p>

                <div className="pt-4 flex items-center justify-center lg:justify-start gap-4">
                  <div className="flex gap-2.5">
                    <button
                      onClick={() => handleScroll("left")}
                      className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-700 hover:bg-[#0A95DC] hover:text-white hover:border-[#0A95DC] transition-all shadow-sm active:scale-95"
                      aria-label="Scroll left"
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <button
                      onClick={() => handleScroll("right")}
                      className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-700 hover:bg-[#0A95DC] hover:text-white hover:border-[#0A95DC] transition-all shadow-sm active:scale-95"
                      aria-label="Scroll right"
                    >
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8 xl:col-span-8 overflow-hidden relative">
                <div
                  ref={scrollContainerRef}
                  className="w-full relative overflow-x-auto no-scrollbar scroll-smooth py-6"
                  style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                  <div className="flex gap-4 sm:gap-6 w-max items-center">
                    {teamMembers.map((member, idx) => (
                      <TeamCard key={`team-flip-${idx}`} member={member} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Valuesection />
        <LogoSlider />

        {/* ================= CTA SECTION WITH CLICK-AND-DRAG DARTBOARD ================= */}
        <section
          ref={ctaRef}
          className="relative w-full pt-16 pb-20 sm:pt-24 sm:pb-32 px-4 sm:px-12 md:px-20 max-w-[1920px] mx-auto border-t border-slate-200/80 overflow-hidden font-avant"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[700px] lg:w-[900px] h-[350px] bg-gradient-to-tr from-[#0A95DC]/10 via-[#830FBC]/10 to-transparent blur-[110px] pointer-events-none rounded-full" />
          <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:28px_28px] opacity-40 pointer-events-none" />

          {/* pointer-events-none on grid wrapper taaki right-side dartboard clicks block na hon */}
          <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start pointer-events-none">
            <div className="hidden lg:flex lg:col-span-3 flex-col justify-start space-y-2 select-none border-l border-slate-200 pl-8 pt-2 pointer-events-auto">
              <span className="text-xs uppercase tracking-[0.3em] font-semibold text-slate-400">Core Engine</span>
              <div className="pt-2 flex flex-col space-y-1 text-sm font-bold tracking-[0.2em] text-[#003142]/80 uppercase">
                <span className="hover:text-[#0A95DC] transition-colors cursor-default">Ideas</span>
                <span className="hover:text-[#830FBC] transition-colors cursor-default">Strategy</span>
                <span className="hover:text-[#0A95DC] transition-colors cursor-default">People</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0A95DC] to-[#830FBC]">Impact</span>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col items-center text-center space-y-5 px-2 pointer-events-auto">
              
              <h2 className="text-4xl sm:text-6xl md:text-7xl font-[800] tracking-tight text-[#003142] leading-[1.05] text-center">
                LET&apos;S CREATE <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0A95DC] via-[#0A95DC] to-[#0A95DC] font-[800]">
                  WHAT&apos;S NEXT.
                </span>
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm md:text-base max-w-md font-normal leading-relaxed text-center">
                Connect directly with our creative panel to turn your vision into high-impact digital products and measurable business growth.
              </p>
              <div className="pt-3 flex flex-col sm:flex-row items-center gap-4">
                <Link
                  to="/contact"
                  className="group relative inline-flex items-center justify-center gap-3 px-9 py-4 rounded-full bg-[#003142] text-white text-xs uppercase tracking-[0.25em] font-semibold overflow-hidden shadow-xl hover:bg-[#830FBC] transition-all duration-300 active:scale-95 no-underline"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </Link>
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-3" />
          </div>

          {/* z-20 rakha hai taaki CTA grid ke upar clicks receive kare, lekin fixed header (z-40/z-50) ke niche rahe */}
          {isCtaInView && (
            <div className="absolute top-0 right-0 sm:right-2 md:right-6 lg:right-10 z-20 pointer-events-none select-none w-[210px] h-[210px] sm:w-[310px] sm:h-[310px] md:w-[390px] md:h-[390px] lg:w-[460px] lg:h-[460px]">
              <DartBoard />
            </div>
          )}
        </section>
      </main>
    </>
  );
}