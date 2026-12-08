import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Send, ChevronDown, Mail, Phone, MapPin } from "lucide-react";

const itcStyle = {
  fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif",
};

const SERVICES_LIST = [
  "UGC & AI Content",
  "Web Design & Development",
  "Branding & Communication",
  "Lead Generation",
  "Podcast & Video Production",
  "SEO, AEO & GEO",
  "E-commerce Marketing",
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
        navigate("/thankyou");
      } else {
        setErrorMessage(
          result.message || "Failed to transmit message. Please try again."
        );
      }
    } catch (error) {
      console.log("Transmission Error:", error);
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

      {/* Main Full-Width Section */}
      <section
        style={itcStyle}
        className="relative w-full min-h-screen flex flex-col gap-8 lg:gap-10 px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 pb-14 bg-[#FAFBFD] font-avant select-none antialiased overflow-x-hidden"
      >
        {/* ================= ROW 1: FULL-WIDTH CONTACT CARDS ================= */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeCinematic }}
          className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6"
        >
          {/* Email Card */}
          <div className="bg-white rounded-[1.5rem] p-5 sm:p-6 flex items-center gap-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-200/70 hover:border-[#0A95DC]/50 transition-all">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0A95DC] to-[#0066FF] text-white flex items-center justify-center shrink-0 shadow-sm">
              <Mail size={20} />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-400 leading-tight">
                Email Address
              </p>
              <a
                href="mailto:marketing@beingingenious.in"
                className="text-sm sm:text-[15px] font-medium text-[#003142] hover:text-[#0A95DC] transition-colors block break-all no-underline mt-1"
              >
                marketing@beingingenious.in
              </a>
            </div>
          </div>

          {/* Phone Card */}
          <div className="bg-white rounded-[1.5rem] p-5 sm:p-6 flex items-center gap-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-200/70 hover:border-[#0A95DC]/50 transition-all">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0A95DC] to-[#0066FF] text-white flex items-center justify-center shrink-0 shadow-sm">
              <Phone size={20} />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-400 leading-tight">
                Phone Number
              </p>
              <a
                href="tel:+911244917817"
                className="text-sm sm:text-[15px] font-medium text-[#003142] hover:text-[#0A95DC] transition-colors block no-underline mt-1"
              >
                +91 1244917817
              </a>
              <a
                href="tel:+918527840856"
                className="text-sm sm:text-[15px] font-medium text-[#003142] hover:text-[#0A95DC] transition-colors block no-underline mt-0.5"
              >
                +91 8527840856
              </a>
            </div>
          </div>

          {/* Office Card */}
          <div className="bg-white rounded-[1.5rem] p-5 sm:p-6 flex items-center gap-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-200/70 hover:border-[#0A95DC]/50 transition-all">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0A95DC] to-[#0066FF] text-white flex items-center justify-center shrink-0 shadow-sm">
              <MapPin size={20} />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-400 leading-tight">
                Our Office
              </p>
              <p className="text-xs sm:text-[13.5px] font-medium text-[#003142] leading-snug mt-1">
                Office no. 815, platinum tower, badshahpur sohna rd, malibu town, sector 47, gurugram, haryana 122018
              </p>
            </div>
          </div>
        </motion.div>

        {/* ================= ROW 2: MAP (LEFT) & FORM (RIGHT) ================= */}
        <div className="w-full flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: easeCinematic }}
            className="w-full min-h-[340px] lg:min-h-[500px] rounded-[1.8rem] overflow-hidden bg-white border border-slate-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.04)]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3061.180120822468!2d77.0378599!3d28.4212234!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d23a6e10f739d%3A0xfd1e601ecaec5197!2sBEING%20INGENIOUS%20MEDIA%20PRIVATE%20LIMITED!5e1!3m2!1sen!2sin!4v1796474702290!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Being Ingenious Office Location"
            ></iframe>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.aside
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: easeCinematic }}
            className="w-full bg-white rounded-[1.8rem] border border-slate-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.04)] p-6 sm:p-8 lg:p-10 flex flex-col justify-center"
          >
            <div className="w-full">
              <span className="inline-block text-[11px] uppercase tracking-[0.24em] text-[#830FBC] mb-1.5">
                Direct Channel
              </span>
              <h2 className="text-[#003142] text-2xl sm:text-3xl xl:text-[36px] tracking-[-0.02em] leading-[1.1] mb-2 font-bold">
                Contact Us
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm font-normal leading-relaxed mb-6">
                Interested in building something together? Choose a service and get in touch with our team.
              </p>

              {errorMessage && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-xs font-medium">
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-name" className="text-xs text-[#003142] font-medium">
                      Name <span className="text-[#0A95DC]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Input your name"
                      className="w-full h-11 bg-[#FAFBFD] border border-slate-200 rounded-xl px-3.5 text-[13px] text-[#003142] placeholder:text-slate-400 outline-none focus:bg-white focus:border-[#0A95DC] focus:ring-2 focus:ring-[#0A95DC]/20 transition-all select-text"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-company" className="text-xs text-[#003142] font-medium">
                      Company
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={formState.company}
                      onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                      placeholder="Company Corp."
                      className="w-full h-11 bg-[#FAFBFD] border border-slate-200 rounded-xl px-3.5 text-[13px] text-[#003142] placeholder:text-slate-400 outline-none focus:bg-white focus:border-[#0A95DC] focus:ring-2 focus:ring-[#0A95DC]/20 transition-all select-text"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-email" className="text-xs text-[#003142] font-medium">
                      Email <span className="text-[#0A95DC]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="Input your email"
                      className="w-full h-11 bg-[#FAFBFD] border border-slate-200 rounded-xl px-3.5 text-[13px] text-[#003142] placeholder:text-slate-400 outline-none focus:bg-white focus:border-[#0A95DC] focus:ring-2 focus:ring-[#0A95DC]/20 transition-all select-text"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-service" className="text-xs text-[#003142] font-medium">
                      Services <span className="text-[#0A95DC]">*</span>
                    </label>
                    <div className="relative w-full">
                      <select
                        id="contact-service"
                        required
                        value={formState.service}
                        onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                        className={`w-full h-11 bg-[#FAFBFD] border border-slate-200 rounded-xl px-3.5 pr-9 text-[13px] outline-none focus:bg-white focus:border-[#0A95DC] focus:ring-2 focus:ring-[#0A95DC]/20 transition-all appearance-none cursor-pointer ${
                          formState.service === "" ? "text-slate-400" : "text-[#003142]"
                        }`}
                      >
                        <option value="" disabled>
                          Choose your services
                        </option>
                        {SERVICES_LIST.map((srv) => (
                          <option key={srv} value={srv} className="text-[#003142]">
                            {srv}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-message" className="text-xs text-[#003142] font-medium">
                    Message <span className="text-[#0A95DC]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Tell us about your project goals, timelines, and requirements..."
                    className="w-full bg-[#FAFBFD] border border-slate-200 rounded-xl p-3.5 text-[13px] text-[#003142] placeholder:text-slate-400 outline-none focus:bg-white focus:border-[#0A95DC] focus:ring-2 focus:ring-[#0A95DC]/20 transition-all resize-none select-text"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-12 rounded-full bg-gradient-to-r from-[#003142] via-[#0A95DC] to-[#0066FF] hover:from-[#0A95DC] hover:to-[#830FBC] text-white text-xs sm:text-sm uppercase tracking-[0.18em] font-medium flex items-center justify-center gap-2.5 shadow-[0_8px_24px_rgba(10,149,220,0.28)] hover:shadow-[0_12px_28px_rgba(131,15,188,0.32)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 disabled:opacity-50 cursor-pointer"
                  >
                    <span>{isSubmitting ? "Transmitting..." : "Send Message"}</span>
                    <Send size={15} className="text-white" />
                  </button>
                </div>
              </form>
            </div>
          </motion.aside>
        </div>
      </section>
    </HelmetProvider>
  );
}