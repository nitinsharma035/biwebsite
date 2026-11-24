import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { CheckCircle, ArrowRight } from "lucide-react";

const itcStyle = {
  fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif",
};

const PLATE_URL =
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e781b542-a83d-4cf2-a66a-44085485865d.jpg";

export default function ThankYouPage() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>Thank You | Being Ingenious</title>
        <meta name="description" content="Thank you for reaching out. We have received your inquiry." />
      </Helmet>

      <section
        style={itcStyle}
        className="relative w-full h-screen flex items-center justify-center bg-[#0d0a08] font-avant select-none antialiased overflow-hidden px-6"
      >
        {/* Background Image & Scrim */}
        <img
          src={PLATE_URL}
          alt="Golden glass towers at sunset"
          className="absolute inset-0 z-0 w-full h-full object-cover object-center pointer-events-none select-none"
        />
        <div
          aria-hidden="true"
          style={{
            background: "linear-gradient(to bottom, rgba(10, 15, 25, 0.85) 0%, rgba(15, 23, 42, 0.75) 100%)",
          }}
          className="absolute inset-0 z-[1] pointer-events-none"
        />

        {/* Thank You Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-lg bg-[#FEFEFE] rounded-[24px] shadow-[0_24px_64px_rgba(0,0,0,0.4)] p-8 sm:p-12 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center mx-auto mb-6 shadow-sm">
            <CheckCircle size={32} />
          </div>

          <span className="inline-block text-[11px] uppercase tracking-[0.24em] text-blue-600 font-semibold mb-2">
            Message Received
          </span>

          <h1 className="text-slate-950 text-3xl sm:text-4xl font-bold tracking-[-0.03em] mb-3">
            Thank You!
          </h1>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
            We have received your project inquiry and selected service. Our team will review your details and get back to you shortly.
          </p>

          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2.5 w-full h-12 rounded-full bg-slate-950 hover:bg-slate-900 text-blue-400 text-sm font-semibold tracking-wide shadow-[0_4px_16px_rgba(15,23,42,0.16)] transition-all no-underline"
          >
            <span>Back to Homepage</span>
            <ArrowRight size={16} className="text-blue-400" />
          </Link>
        </motion.div>
      </section>
    </HelmetProvider>
  );
}