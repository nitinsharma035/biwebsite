import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Send, ChevronDown, Mail, Phone, MapPin } from "lucide-react";

const itcStyle = {
  fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif",
};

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

      {/* Main Container */}
      <section
        style={itcStyle}
        className="relative w-full min-h-screen lg:h-screen flex flex-col lg:flex-row overflow-x-hidden lg:overflow-hidden bg-[#ffffff] font-avant select-none antialiased"
      >
        {/* Left Column: Details + Map */}
        <div className="relative z-10 flex-1 flex flex-col justify-between gap-5 px-5 sm:px-8 lg:px-10 xl:px-12 pt-24 sm:pt-28 lg:pt-24 pb-8 lg:pb-8 bg-white">
          {/* Top Details Block */}
          <motion.div
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeCinematic }}
            className="w-full"
          >
             

            {/* 3 Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
              {/* Email Card */}
              <div className="bg-white rounded-2xl p-3.5 flex items-center gap-3 shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-">
                <div className="w-9 h-9 rounded-full bg-[#0066FF] text-white flex items-center justify-center shrink-0">
                  <Mail size={16} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-slate-400 leading-tight">
                    Email Address
                  </p>
                  <a
                    href="mailto:Consulting@Gmail.Com"
                    className="text-xs xl:text-[13px] font-medium text-slate-900 hover:text-[#0066FF] transition-colors truncate block no-underline mt-0.5"
                  >
                    Consulting@Gmail.Com
                  </a>
                </div>
              </div>

              {/* Phone Card */}
              <div className="bg-white rounded-2xl p-3.5 flex items-center gap-3 shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-slate-100">
                <div className="w-9 h-9 rounded-full bg-[#0066FF] text-white flex items-center justify-center shrink-0">
                  <Phone size={16} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-slate-400 leading-tight">
                    Phone Number
                  </p>
                  <a
                    href="tel:+11234567890"
                    className="text-xs xl:text-[13px] font-medium text-slate-900 hover:text-[#0066FF] transition-colors truncate block no-underline mt-0.5"
                  >
                    +1 (123) 456-7890
                  </a>
                </div>
              </div>

              {/* Office Card */}
              <div className="bg-white rounded-2xl p-3.5 flex items-center gap-3 shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-slate-100">
                <div className="w-9 h-9 rounded-full bg-[#0066FF] text-white flex items-center justify-center shrink-0">
                  <MapPin size={16} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-slate-400 leading-tight">
                    Our Office
                  </p>
                  <p className="text-xs xl:text-[13px] font-medium text-slate-900 truncate mt-0.5">
                    456 Business Ave, New York
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bottom Map Block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: easeCinematic }}
            className="w-full flex-1 min-h-[280px] lg:min-h-0 rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.04)]"
          >
            <iframe
              title="Office Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              className="w-full h-full border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>

        {/* Right Column: Flush Form Panel (Unchanged) */}
        <motion.aside
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: easeCinematic }}
          className="relative z-10 w-full lg:w-[48%] xl:w-[44%] lg:h-full bg-[#efefef] flex flex-col justify-center px-6 sm:px-10 lg:px-12 xl:px-14 pt-8 pb-8 lg:pt-24 lg:pb-6 overflow-hidden"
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