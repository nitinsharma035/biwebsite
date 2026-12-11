import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { CheckCircle, ArrowRight } from "lucide-react";

const itcStyle = {
  fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif",
};

export default function ThankYouPage() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>Thank You | Being Ingenious</title>
        <meta
          name="description"
          content="Thank you for reaching out. We have received your inquiry."
        />
      </Helmet>

      <section
        style={itcStyle}
        className="relative w-full min-h-screen flex items-center justify-center bg-[#FAFBFD] font-avant select-none antialiased overflow-hidden px-6"
      >
        {/* Subtle Ambient Glow & Dot Grid */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-[#0A95DC]/10 via-[#830FBC]/10 to-transparent blur-[130px] pointer-events-none rounded-full" />
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:28px_28px] opacity-35 pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-lg bg-white rounded-[24px] border border-slate-200/80 shadow-[0_20px_60px_rgba(0,49,66,0.06)] p-8 sm:p-12 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-blue-50 text-[#0A95DC] flex items-center justify-center mx-auto mb-6 shadow-sm">
            <CheckCircle size={32} />
          </div>

          <span className="inline-block text-[11px] uppercase tracking-[0.24em] text-[#0A95DC] font-semibold mb-2">
            Message Received
          </span>

          <h1 className="text-[#003142] text-3xl sm:text-4xl font-bold tracking-[-0.03em] mb-3">
            Thank You!
          </h1>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
            We have received your project inquiry and selected service. Our team will review your details and get back to you shortly.
          </p>

          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2.5 w-full h-12 rounded-full bg-[#003142] hover:bg-[#0A95DC] text-white text-sm font-semibold tracking-wide shadow-[0_6px_20px_rgba(0,49,66,0.18)] transition-all duration-300 no-underline"
          >
            <span>Back to Homepage</span>
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </section>
    </HelmetProvider>
  );
}