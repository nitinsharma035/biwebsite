import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { CheckCircle2, Home, Calendar } from "lucide-react";

const itcStyle = {
  fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif",
};

export default function CareerThankYou() {
  const location = useLocation();
  const candidateName = location.state?.candidateName || "Applicant";
  const appliedRole = location.state?.role || "the open position"; 
  const scheduleInterviewLink =
    "https://calendly.com/hr-beingingenious/interview-schedule";

  return (
    <>
      <Helmet>
        <title>Application Received | Careers | Being Ingenious</title>
        <meta
          name="description"
          content="Thank you for applying to Being Ingenious. Schedule your introductory interview or return to home."
        />
      </Helmet>

      <main
        style={itcStyle}
        className="w-full min-h-screen bg-[#FAFBFD] text-slate-900 flex items-center justify-center px-6 pt-28 pb-16 relative overflow-hidden"
      >
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-[#0A95DC]/12 via-[#830FBC]/12 to-transparent blur-[130px] pointer-events-none rounded-full" />
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:28px_28px] opacity-35 pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 w-full max-w-xl bg-white rounded-[2.2rem] border border-slate-200/80 p-8 sm:p-12 shadow-[0_20px_60px_rgba(0,49,66,0.06)] text-center space-y-6"
        >
          <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 size={32} />
          </div>

          <div className="space-y-2.5">
            <span className="inline-block text-[11px] font-semibold tracking-[0.25em] uppercase text-[#830FBC]">
              APPLICATION RECEIVED
            </span>

            <h1 className="text-2xl sm:text-4xl font-bold text-[#003142] tracking-tight leading-tight">
              Thank You, {candidateName}!
            </h1>

            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-md mx-auto">
              Your profile and resume for{" "}
              <span className="font-semibold text-[#003142]">{appliedRole}</span>{" "}
              have been shared with our hiring team. You can book a quick
              introductory slot right away or return to our homepage.
            </p>
          </div>

          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href={scheduleInterviewLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#0A95DC] to-[#830FBC] text-white text-xs sm:text-sm font-semibold shadow-lg shadow-blue-500/20 hover:opacity-95 transition-all active:scale-95 no-underline"
            >
              <Calendar size={16} />
              <span>Schedule Interview</span>
            </a>

            <Link
              to="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200/80 text-[#003142] text-xs sm:text-sm font-semibold transition-all active:scale-95 no-underline"
            >
              <Home size={16} />
              <span>Back to Home</span>
            </Link>
          </div>
        </motion.div>
      </main>
    </>
  );
}