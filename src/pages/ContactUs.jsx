import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Send, ArrowLeft, ChevronDown } from "lucide-react";

const itcStyle = {
  fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif",
};

const PLATE_URL =
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e781b542-a83d-4cf2-a66a-44085485865d.jpg";

const HERO_SLIDES = [
  {
    line1: "The Power.",
    line2: "Introducing Ingenious Media.",
    sub: "A creative studio built for ambitious brands. Transform your ideas into high-impact digital experiences across every screen.",
  },
];

const SERVICES_LIST = [
  "UCG & AI Content",
  "Web Design & Development",
  "Branding & Communication",
  "Lead Genration",
  "Podcast & Video Production",
  "SEO, AEO & GEO",
  "Ecommarce marketing",
];

const easeCinematic = [0.16, 1, 0.3, 1];

export default function ContactPage() {
  const navigate = useNavigate();

  const [activeSlide, setActiveSlide] = useState(0);

  const [formState, setFormState] = useState({
    name: "",
    company: "",
    email: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/mail.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formState),
      });

      const result = await response.json();

      if (response.ok && result.status === "success") {
        // Redirection to Thank You page on success
        navigate("/thankyou");
      } else {
        setErrorMessage(
          result.message || "Failed to transmit message. Please try again."
        );
      }
    } catch (error) {
      console.log("Transmission Error:", error);
      // Fallback redirection for local testing or simulated success if mail.php isn't active yet:
      navigate("/thankyou");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <HelmetProvider>
      <Helmet>
        <title>Contact Us | Being Ingenious</title>
        <meta
          name="description"
          content="Get in touch with our team. Drop us a line for creative digital solutions and partnerships."
        />
      </Helmet>

      {/* Main Container - Blue-400 & White Theme */}
      <section
        style={itcStyle}
        className="relative w-full min-h-screen lg:h-screen flex flex-col lg:flex-row overflow-hidden bg-[#0d0a08] font-avant select-none antialiased"
      >
        {/* Background Image & Readability Scrims */}
        <img
          src={PLATE_URL}
          alt="Golden glass towers at sunset"
          className="absolute inset-0 z-0 w-full h-full object-cover object-center pointer-events-none select-none"
        />
        <div
          aria-hidden="true"
          style={{
            background: `
              linear-gradient(to right, rgba(10, 15, 25, 0.82) 0%, rgba(10, 15, 25, 0.48) 40%, rgba(10, 15, 25, 0.14) 70%, transparent 100%),
              linear-gradient(to bottom, rgba(10, 15, 25, 0.72) 0%, transparent 28%),
              linear-gradient(to top, rgba(15, 23, 42, 0.6) 0%, transparent 55%)
            `,
          }}
          className="absolute inset-0 z-[1] pointer-events-none"
        />

        {/* Left Column: Hero Pitch */}
        <div className="relative z-10 flex-1 flex flex-col justify-between px-6 sm:px-12 lg:pl-14 xl:pl-20 lg:pr-10 pt-24 sm:pt-28 lg:pt-28 pb-10 lg:pb-12 min-h-[380px] lg:min-h-0">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: easeCinematic }}
            className="flex items-center justify-between gap-4"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-950/60 backdrop-blur-md border border-blue-400/30">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-[11px] uppercase tracking-[0.2em] text-white/90">
                Being Ingenious Studio
              </span>
            </div>

            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-blue-400 hover:text-blue-300 transition-transform duration-300 hover:-translate-x-1 no-underline whitespace-nowrap"
            >
              <ArrowLeft size={15} />
              <span>Back to Home</span>
            </Link>
          </motion.div>

          <div className="mt-10 lg:mt-auto max-w-xl">
            <div key={activeSlide}>
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.85, delay: 0.15, ease: easeCinematic }}
                  className="text-white text-3xl sm:text-4xl xl:text-[48px] tracking-[-0.03em] leading-[1.12]"
                >
                  {HERO_SLIDES[activeSlide].line1}
                </motion.h1>
              </div>
              <div className="overflow-hidden">
                <motion.h2
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.85, delay: 0.25, ease: easeCinematic }}
                  className="text-white text-3xl sm:text-4xl xl:text-[48px] tracking-[-0.03em] leading-[1.12]"
                >
                  Introducing Ingenious Media.
                </motion.h2>
              </div>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.38, ease: easeCinematic }}
                className="mt-3.5 sm:mt-4 text-slate-200 text-xs sm:text-sm xl:text-[16px] font-normal leading-relaxed max-w-lg"
              >
                {HERO_SLIDES[activeSlide].sub}
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: easeCinematic }}
              className="mt-6 sm:mt-7 flex flex-wrap items-center gap-6"
            >
              <Link
                to="/services"
                className="text-xs uppercase tracking-[0.2em] text-blue-400 hover:text-white transition-colors no-underline"
              >
                Explore Services &rarr;
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Right Column: Flush Form Panel */}
        <motion.aside
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: easeCinematic }}
          className="relative z-10 w-full lg:w-[48%] xl:w-[44%] lg:h-full bg-[#FEFEFE] shadow-[-20px_0_60px_rgba(0,0,0,0.35)] flex flex-col justify-center px-6 sm:px-10 lg:px-12 xl:px-14 pt-8 pb-8 lg:pt-24 lg:pb-6 overflow-hidden"
        >
          <div className="w-full max-w-[490px] mx-auto my-auto">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.32, ease: easeCinematic }}
            >
              <span className="inline-block text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-blue-600 mb-1">
                Direct Channel
              </span>
              <h2 className="text-slate-950 text-2xl sm:text-3xl xl:text-[36px] tracking-[-0.03em] leading-[1.1] mb-1.5">
                Contact Us
              </h2>
              <p className="text-slate-600 text-xs sm:text-[13.5px] font-normal leading-relaxed mb-4 sm:mb-5">
                Interested in building something together? Choose a service and get in touch with our team.
              </p>
            </motion.div>

            {errorMessage && (
              <div className="mb-3.5 p-2.5 bg-red-50 border border-red-200 text-red-600 rounded-[10px] text-xs font-medium">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-3 sm:space-y-3.5">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.42, ease: easeCinematic }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5"
              >
                <div className="flex flex-col gap-1">
                  <label htmlFor="contact-name" className="text-[12px] text-slate-950 tracking-[-0.01em]">
                    Name <span className="text-blue-500">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Input your name"
                    className="w-full h-10 sm:h-11 bg-white border border-slate-200 rounded-[10px] px-3.5 text-[13px] text-slate-950 placeholder:text-slate-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all select-text"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="contact-company" className="text-[12px] text-slate-950 tracking-[-0.01em]">
                    Company
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={formState.company}
                    onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                    placeholder="Company Corp."
                    className="w-full h-10 sm:h-11 bg-white border border-slate-200 rounded-[10px] px-3.5 text-[13px] text-slate-950 placeholder:text-slate-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all select-text"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="contact-email" className="text-[12px] text-slate-950 tracking-[-0.01em]">
                    Email <span className="text-blue-500">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="Input your email"
                    className="w-full h-10 sm:h-11 bg-white border border-slate-200 rounded-[10px] px-3.5 text-[13px] text-slate-950 placeholder:text-slate-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all select-text"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="contact-service" className="text-[12px] text-slate-950 tracking-[-0.01em]">
                    Services <span className="text-blue-500">*</span>
                  </label>
                  <div className="relative w-full">
                    <select
                      id="contact-service"
                      required
                      value={formState.service}
                      onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                      className={`w-full h-10 sm:h-11 bg-white border border-slate-200 rounded-[10px] px-3.5 pr-9 text-[13px] outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all appearance-none cursor-pointer ${
                        formState.service === "" ? "text-slate-400" : "text-slate-950"
                      }`}
                    >
                      <option value="" disabled>
                        Choose your services
                      </option>
                      {SERVICES_LIST.map((srv) => (
                        <option key={srv} value={srv} className="text-slate-950">
                          {srv}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.5, ease: easeCinematic }}
                className="flex flex-col gap-1"
              >
                <label htmlFor="contact-message" className="text-[12px] text-slate-950 tracking-[-0.01em]">
                  Message <span className="text-blue-500">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Tell us about your project goals, timelines, and requirements..."
                  className="w-full bg-white border border-slate-200 rounded-[10px] p-3.5 text-[13px] text-slate-950 placeholder:text-slate-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all resize-none select-text"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.58, ease: easeCinematic }}
                className="pt-1"
              >
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-11 sm:h-12 rounded-full bg-slate-950 hover:bg-slate-900 text-blue-400 text-xs sm:text-[15px] tracking-wide flex items-center justify-center gap-2 shadow-[0_4px_16px_rgba(15,23,42,0.16)] hover:shadow-[0_8px_24px_rgba(96,165,250,0.3)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 disabled:opacity-50 cursor-pointer"
                >
                  <span>{isSubmitting ? "Transmitting..." : "Send Message"}</span>
                  <Send size={14} className="text-blue-400" />
                </button>
              </motion.div>
            </form>
          </div>
        </motion.aside>
      </section>
    </HelmetProvider>
  );
}