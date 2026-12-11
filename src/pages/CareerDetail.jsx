import React, { useState, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  MapPin,
  Clock,
  Briefcase,
  CheckCircle2,
  UploadCloud,
  FileText,
  Trash2,
  Send,
  Share2,
  Check,
} from "lucide-react";

const itcStyle = {
  fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif",
};

const jobDictionary = {
  "performance-marketing-apply": {
    role: "Performance Marketing Executive",
    dept: "MARKETING GROWTH",
    type: "Full-Time",
    loc: "Jaipur (On-Site)",
    exp: "1.5 – 3 Years",
    applyBefore: "August 19, 2025",
    postedOn: "Sept 1, 2025",
    salary: "Market standard",
    accent: "#0A95DC",
    heroImg:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop",
    summary:
      "We are looking for a Performance Marketing Executive with 1.5–3 years of hands-on experience in managing Google Ads campaigns. You will own planning, scaling, and conversion testing for high-growth brand accounts.",
    responsibilities: [
      "Plan, deploy, and scale paid campaigns across Google Search, Display, YouTube, and Performance Max.",
      "Manage GA4 analytics, Google Tag Manager (GTM) event tags, and multi-touch conversion tracking.",
      "Conduct in-depth keyword analysis, audience segmentation, bidding strategies, and creative A/B testing.",
      "Continuously optimize campaign return on ad spend (ROAS) while lowering customer acquisition costs (CAC).",
      "Deliver clear bi-weekly analytical reports to key stakeholders and lead growth reviews.",
    ],
    requirements: [
      "1.5–3 years of verifiable experience managing paid Google Ads budgets.",
      "Deep practical knowledge of GA4, GTM, conversion tagging, and attribution modeling.",
      "Strong analytical mindset with proven capabilities in Excel/Google Sheets data modeling.",
      "Demonstrated ability to turn performance metrics into actionable creative recommendations.",
    ],
  },
  "sales-executive-apply": {
    role: "Sales Intern / Sales Executive",
    dept: "BUSINESS DEVELOPMENT",
    type: "Full-Time / Intern",
    loc: "Jaipur (On-Site)",
    exp: "Freshers Welcome / 0 – 1 Year",
    applyBefore: "August 19, 2025",
    postedOn: "Sept 1, 2025",
    salary: "Market standard",
    accent: "#830FBC",
    heroImg:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1600&auto=format&fit=crop",
    summary:
      "We're looking for a Sales Intern / Sales Executive with a natural passion for communication and relationship building. Perfect for energetic talent eager to generate high-intent leads and engage prospective clients.",
    responsibilities: [
      "Identify, qualify, and prospect high-value leads across key enterprise and startup sectors.",
      "Conduct introductory discovery calls, product demonstrations, and requirement audits.",
      "Collaborate with marketing to follow up on inbound inquiries and organic touchpoints.",
      "Maintain tidy CRM pipelines, call logs, and customer interaction histories.",
    ],
    requirements: [
      "Freshers are warmly welcome to apply.",
      "Exceptional verbal and written English communication skills.",
      "Strong interpersonal, active listening, and relationship-building abilities.",
      "Familiarity with CRM tools (HubSpot, Notion, or Excel) is a clear advantage.",
    ],
  },
  "social-media-apply": {
    role: "Social Media & Content Marketing Executive",
    dept: "SOCIAL BRANDING",
    type: "Full-Time",
    loc: "Jaipur (On-Site)",
    exp: "0 – 2 Years",
    applyBefore: "August 19, 2025",
    postedOn: "Sept 1, 2025",
    salary: "Market standard",
    accent: "#0A95DC",
    heroImg:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1600&auto=format&fit=crop",
    summary:
      "We are seeking a creative Social Media & Content Marketing Executive who lives on digital trends, understands short-form video hooks, and crafts compelling brand narratives across modern social channels.",
    responsibilities: [
      "Create, schedule, and execute high-engagement content calendars for Instagram, LinkedIn, and X.",
      "Script engaging short-form video concepts (Reels, TikToks) and interactive carousels.",
      "Drive real-time community engagement, comment responses, and relevant brand outreach.",
      "Monitor engagement analytics, reach metrics, and trending formats to iterate weekly strategy.",
    ],
    requirements: [
      "Freshers with impressive personal handles or 1-2 years agency experience welcome.",
      "Sharp writing chops, visual curation taste, and trend awareness.",
      "Familiarity with Canva, CapCut, Meta Business Suite, and ChatGPT workflows.",
      "A proactive, creative mindset ready to experiment with new formats.",
    ],
  },
  "graphic-designer-apply": {
    role: "Graphic Designer",
    dept: "CREATIVE EXPERIENCE",
    type: "Full-Time",
    loc: "Jaipur (On-Site)",
    exp: "1 – 3 Years",
    applyBefore: "August 19, 2025",
    postedOn: "Sept 1, 2025",
    salary: "Market standard",
    accent: "#830FBC",
    heroImg:
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1600&auto=format&fit=crop",
    summary:
      "We're looking for an inventive Graphic Designer who transforms raw brand narratives into striking visuals across brand identities, digital campaigns, interactive carousels, and print touchpoints.",
    responsibilities: [
      "Design scroll-stopping digital banners, social assets, pitch decks, and print collateral.",
      "Collaborate with the frontend and marketing teams to establish unified typographic and visual standards.",
      "Prepare production-ready vector assets, export pipelines, and mockups.",
      "Uphold meticulous grid alignments, kerning rules, and color palettes across all client outputs.",
    ],
    requirements: [
      "1–3 years of dedicated design experience (agency background preferred).",
      "Proficiency in Adobe Illustrator, Photoshop, Figma, and InDesign.",
      "Solid command of typography hierarchy, color balance, and spatial composition.",
      "A portfolio of real-world visual projects is strictly mandatory.",
    ],
  },
};

export default function CareerDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const formRef = useRef(null);
  const fileInputRef = useRef(null);

  const [resumeFile, setResumeFile] = useState(null);
  const [fileError, setFileError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    portfolio: "",
    coverNote: "",
  });

  const job =
    jobDictionary[slug] || jobDictionary["performance-marketing-apply"];

  const handleFile = (file) => {
    setFileError("");
    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      setFileError("Please upload a valid PDF or DOC/DOCX file.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setFileError("File size cannot exceed 10MB.");
      return;
    }

    setResumeFile(file);
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: `${job.role} | Being Ingenious`,
      text: `Check out this opening for ${job.role} (${job.loc}) at Being Ingenious:`,
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err.name === "AbortError") return;
      }
    }

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = shareUrl;
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch (err) {
      console.error("Share failed:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    if (!resumeFile) {
      setFileError("Resume / CV file is required to proceed.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = new FormData();
      payload.append("role", job.role);
      payload.append("dept", job.dept);
      payload.append("location", job.loc);
      payload.append("name", formData.name);
      payload.append("email", formData.email);
      payload.append("phone", formData.phone);
      payload.append("portfolio", formData.portfolio);
      payload.append("coverNote", formData.coverNote);
      payload.append("resume", resumeFile);

      const response = await fetch(
        "https://www.beingingenious.in/api/careermail.php",
        {
          method: "POST",
          body: payload,
        }
      );

      const result = await response.json();

      if (response.ok && result.status === "success") {
        setFormData({
          name: "",
          email: "",
          phone: "",
          portfolio: "",
          coverNote: "",
        });
        setResumeFile(null);

        navigate("/career/thankyou", {
          state: {
            candidateName: formData.name,
            role: job.role,
          },
        });
      } else {
        setSubmitError(
          result.message || "Unable to submit application. Please try again."
        );
      }
    } catch (error) {
      console.error("Application submission error:", error);
      setSubmitError(
        "Network error. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>{`${job.role} | Careers | Being Ingenious`}</title>
        <meta name="description" content={job.summary} />
        <meta property="og:title" content={`${job.role} | Being Ingenious`} />
        <meta property="og:description" content={job.summary} />
      </Helmet>

      <div
        style={itcStyle}
        className="w-full bg-[#FAFBFD] text-slate-900 flex flex-col min-h-screen select-none overflow-x-hidden relative font-avant pt-20 sm:pt-24 md:pt-14"
      >
        <div className="absolute top-0 left-1/3 -translate-x-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-[#0A95DC]/10 via-[#830FBC]/10 to-transparent blur-[140px] pointer-events-none rounded-full" />
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:28px_28px] opacity-35 pointer-events-none" />

        <header className="relative w-full py-14 sm:py-18 md:py-20 px-6 sm:px-12 md:px-20 bg-white border-b border-slate-200/70">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <Link
                to="/career"
                className="inline-flex items-center gap-2 text-xs font-normal uppercase tracking-[0.2em] text-slate-400 hover:text-[#003142] transition-colors group no-underline"
              >
                <ArrowLeft
                  size={16}
                  className="group-hover:-translate-x-1 transition-transform"
                />
                <span>Back to Careers</span>
              </Link>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-normal text-slate-500 hover:text-[#003142] hover:bg-slate-100 transition-colors cursor-pointer"
              >
                {copiedLink ? (
                  <Check size={14} className="text-[#0A95DC]" />
                ) : (
                  <Share2 size={14} />
                )}
                <span>{copiedLink ? "Link Copied" : "Share Role"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-4 text-left">
                <span
                  style={{ color: job.accent }}
                  className="text-xs font-normal tracking-[0.25em] uppercase block"
                >
                  {job.dept} // {job.type}
                </span>

                <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-normal text-[#003142] uppercase leading-[1.08]">
                  {job.role}
                </h1>

                <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-slate-400 font-normal pt-2">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={14} /> {job.loc}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={14} /> {job.type}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Briefcase size={14} /> Exp: {job.exp}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section className="relative w-full px-6 sm:px-12 md:px-20 pt-10 sm:pt-14 z-20">
          <div className="max-w-7xl mx-auto">
            <div className="relative w-full h-[260px] sm:h-[360px] md:h-[420px] rounded-[2rem] overflow-hidden bg-slate-900 border-[5px] border-white shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
              <img
                src={job.heroImg}
                alt={job.role}
                className="w-full h-full object-cover object-center filter saturate-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#003142]/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </section>

        <section
          ref={formRef}
          className="relative w-full py-14 sm:py-20 px-6 sm:px-12 md:px-20"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-4">
                <span className="text-xs font-normal tracking-[0.25em] text-[#0A95DC] uppercase block">
                  POSITION SCOPE
                </span>
                <h2 className="text-2xl sm:text-3xl font-normal text-[#003142] tracking-tight">
                  Role Overview
                </h2>
                <p className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed font-normal">
                  {job.summary}
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-slate-200">
                <h3 className="text-lg sm:text-xl font-normal text-[#003142] tracking-tight">
                  Core Responsibilities
                </h3>
                <div className="space-y-3">
                  {job.responsibilities.map((resp, rIdx) => (
                    <div key={rIdx} className="flex items-start gap-3">
                      <CheckCircle2
                        size={16}
                        className="text-[#0A95DC] shrink-0 mt-0.5"
                      />
                      <span className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                        {resp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-slate-200">
                <h3 className="text-lg sm:text-xl font-normal text-[#003142] tracking-tight">
                  Requirements & Mindset
                </h3>
                <div className="space-y-3">
                  {job.requirements.map((req, qIdx) => (
                    <div key={qIdx} className="flex items-start gap-3">
                      <span className="text-[#830FBC] mt-0.5">•</span>
                      <span className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                        {req}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-[2.2rem] bg-white border border-slate-200/80 p-7 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.03)] space-y-6">
                <div className="space-y-1.5">
                  <span className="text-xs font-normal tracking-[0.25em] text-[#830FBC] uppercase block">
                    DIRECT INTAKE PORTAL
                  </span>
                  <h2 className="text-xl sm:text-2xl font-normal tracking-tight text-[#003142]">
                    Apply For {job.role}
                  </h2>
                  <p className="text-xs text-slate-500 font-normal">
                    Submit your CV/Resume and portfolio directly to the hiring
                    team.
                  </p>
                </div>

                {submitError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-medium">
                    {submitError}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1.5 text-left">
                      <label className="text-[11px] font-normal uppercase tracking-wider text-slate-400 block">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="e.g. Rahul Sharma"
                        className="w-full px-3.5 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0A95DC] transition-colors font-normal select-text"
                      />
                    </div>
                    <div className="space-y-1.5 text-left">
                      <label className="text-[11px] font-normal uppercase tracking-wider text-slate-400 block">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="rahul@example.com"
                        className="w-full px-3.5 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0A95DC] transition-colors font-normal select-text"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1.5 text-left">
                      <label className="text-[11px] font-normal uppercase tracking-wider text-slate-400 block">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0A95DC] transition-colors font-normal select-text"
                      />
                    </div>
                    <div className="space-y-1.5 text-left">
                      <label className="text-[11px] font-normal uppercase tracking-wider text-slate-400 block">
                        Portfolio / LinkedIn *
                      </label>
                      <input
                        type="url"
                        required
                        value={formData.portfolio}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            portfolio: e.target.value,
                          })
                        }
                        placeholder="https://..."
                        className="w-full px-3.5 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0A95DC] transition-colors font-normal select-text"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 text-left">
                    <label className="text-[11px] font-normal uppercase tracking-wider text-slate-400 block">
                      Resume / CV (PDF, DOC, DOCX up to 10MB) *
                    </label>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          handleFile(e.target.files[0]);
                        }
                      }}
                    />

                    {!resumeFile ? (
                      <div
                        onClick={() =>
                          fileInputRef.current && fileInputRef.current.click()
                        }
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                            handleFile(e.dataTransfer.files[0]);
                          }
                        }}
                        className="w-full p-5 border-2 border-dashed border-slate-200 hover:border-[#0A95DC] rounded-2xl bg-slate-50/70 hover:bg-[#FAFBFD] cursor-pointer transition-colors flex flex-col items-center justify-center space-y-1.5 text-center"
                      >
                        <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#0A95DC] shadow-sm">
                          <UploadCloud size={18} />
                        </div>
                        <p className="text-xs text-slate-600 font-normal">
                          <span className="text-[#0A95DC] underline underline-offset-2">
                            Click to select resume
                          </span>{" "}
                          or drag & drop here
                        </p>
                        <span className="text-[10px] text-slate-400 uppercase tracking-widest">
                          PDF, DOC, DOCX (Max 10MB)
                        </span>
                      </div>
                    ) : (
                      <div className="w-full px-4 py-3 rounded-xl bg-[#FAFBFD] border border-slate-200 flex items-center justify-between">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-8 h-8 rounded-lg bg-[#0A95DC]/10 text-[#0A95DC] flex items-center justify-center shrink-0">
                            <FileText size={16} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs text-slate-800 font-normal truncate">
                              {resumeFile.name}
                            </p>
                            <span className="text-[10px] text-slate-400 font-normal">
                              {(resumeFile.size / (1024 * 1024)).toFixed(2)} MB
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setResumeFile(null)}
                          className="text-slate-400 hover:text-red-500 transition-colors p-1.5 cursor-pointer"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    )}

                    {fileError && (
                      <p className="text-[11px] text-red-500 pt-1 font-normal">
                        {fileError}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-[11px] font-normal uppercase tracking-wider text-slate-400 block">
                      Cover Note / Brief Introduction
                    </label>
                    <textarea
                      rows={3}
                      value={formData.coverNote}
                      onChange={(e) =>
                        setFormData({ ...formData, coverNote: e.target.value })
                      }
                      placeholder="Share a brief overview of your background or relevant projects..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0A95DC] transition-colors resize-none font-normal select-text"
                    />
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex flex-col gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#003142] text-white text-xs uppercase tracking-[0.2em] font-normal hover:bg-[#830FBC] transition-colors shadow-md cursor-pointer disabled:opacity-60"
                    >
                      <span>
                        {isSubmitting
                          ? "Submitting Profile..."
                          : "Submit Profile"}
                      </span>
                      <Send size={13} />
                    </button>
                    <span className="text-[11px] text-slate-400 font-normal text-center">
                      Your information is handled strictly for hiring review.
                    </span>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}