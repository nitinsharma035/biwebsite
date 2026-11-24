import React, { useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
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
    Sparkles,
    Share2,
    Check
} from "lucide-react";
 

const itcStyle = { fontFamily: "'ITC Avant Garde Gothic', 'ITCAvantGardeStd', sans-serif" };

const jobDictionary = {
    "performance-marketing-apply": {
        role: "Performance Marketing Executive",
        dept: "MARKETING GROWTH",
        type: "Full-Time",
        loc: "Jaipur (On-Site)",
        exp: "1.5 – 3 Years",
        accent: "#0A95DC",
        heroImg: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop",
        summary: "We are looking for a Performance Marketing Executive with 1.5–3 years of hands-on experience in managing Google Ads campaigns. You will own planning, scaling, and conversion testing for high-growth brand accounts.",
        responsibilities: [
            "Plan, deploy, and scale paid campaigns across Google Search, Display, YouTube, and Performance Max.",
            "Manage GA4 analytics, Google Tag Manager (GTM) event tags, and multi-touch conversion tracking.",
            "Conduct in-depth keyword analysis, audience segmentation, bidding strategies, and creative A/B testing.",
            "Continuously optimize campaign return on ad spend (ROAS) while lowering customer acquisition costs (CAC).",
            "Deliver clear bi-weekly analytical reports to key stakeholders and lead growth reviews."
        ],
        requirements: [
            "1.5–3 years of verifiable experience managing paid Google Ads budgets.",
            "Deep practical knowledge of GA4, GTM, conversion tagging, and attribution modeling.",
            "Strong analytical mindset with proven capabilities in Excel/Google Sheets data modeling.",
            "Demonstrated ability to turn performance metrics into actionable creative recommendations."
        ]
    },
    "sales-executive-apply": {
        role: "Sales Intern / Sales Executive",
        dept: "BUSINESS DEVELOPMENT",
        type: "Full-Time / Intern",
        loc: "Jaipur (On-Site)",
        exp: "Freshers Welcome / 0 – 1 Year",
        accent: "#830FBC",
        heroImg: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1600&auto=format&fit=crop",
        summary: "We're looking for a Sales Intern / Sales Executive with a natural passion for communication and relationship building. Perfect for energetic talent eager to generate high-intent leads and engage prospective clients.",
        responsibilities: [
            "Identify, qualify, and prospect high-value leads across key enterprise and startup sectors.",
            "Conduct introductory discovery calls, product demonstrations, and requirement audits.",
            "Collaborate with marketing to follow up on inbound inquiries and organic touchpoints.",
            "Maintain tidy CRM pipelines, call logs, and customer interaction histories."
        ],
        requirements: [
            "Freshers are warmly welcome to apply.",
            "Exceptional verbal and written English communication skills.",
            "Strong interpersonal, active listening, and relationship-building abilities.",
            "Familiarity with CRM tools (HubSpot, Notion, or Excel) is a clear advantage."
        ]
    },
    "social-media-apply": {
        role: "Social Media & Content Marketing Executive",
        dept: "SOCIAL BRANDING",
        type: "Full-Time",
        loc: "Jaipur (On-Site)",
        exp: "0 – 2 Years",
        accent: "#0A95DC",
        heroImg: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1600&auto=format&fit=crop",
        summary: "We are seeking a creative Social Media & Content Marketing Executive who lives on digital trends, understands short-form video hooks, and crafts compelling brand narratives across modern social channels.",
        responsibilities: [
            "Create, schedule, and execute high-engagement content calendars for Instagram, LinkedIn, and X.",
            "Script engaging short-form video concepts (Reels, TikToks) and interactive carousels.",
            "Drive real-time community engagement, comment responses, and relevant brand outreach.",
            "Monitor engagement analytics, reach metrics, and trending formats to iterate weekly strategy."
        ],
        requirements: [
            "Freshers with impressive personal handles or 1-2 years agency experience welcome.",
            "Sharp writing chops, visual curation taste, and trend awareness.",
            "Familiarity with Canva, CapCut, Meta Business Suite, and ChatGPT workflows.",
            "A proactive, creative mindset ready to experiment with new formats."
        ]
    },
    "graphic-designer-apply": {
        role: "Graphic Designer",
        dept: "CREATIVE EXPERIENCE",
        type: "Full-Time",
        loc: "Jaipur (On-Site)",
        exp: "1 – 3 Years",
        accent: "#830FBC",
        heroImg: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1600&auto=format&fit=crop",
        summary: "We're looking for an inventive Graphic Designer who transforms raw brand narratives into striking visuals across brand identities, digital campaigns, interactive carousels, and print touchpoints.",
        responsibilities: [
            "Design scroll-stopping digital banners, social assets, pitch decks, and print collateral.",
            "Collaborate with the frontend and marketing teams to establish unified typographic and visual standards.",
            "Prepare production-ready vector assets, export pipelines, and mockups.",
            "Uphold meticulous grid alignments, kerning rules, and color palettes across all client outputs."
        ],
        requirements: [
            "1–3 years of dedicated design experience (agency background preferred).",
            "Proficiency in Adobe Illustrator, Photoshop, Figma, and InDesign.",
            "Solid command of typography hierarchy, color balance, and spatial composition.",
            "A portfolio of real-world visual projects is strictly mandatory."
        ]
    }
};

export default function CareerDetail() {
    const { slug } = useParams();
    const formRef = useRef(null);
    const fileInputRef = useRef(null);

    const [resumeFile, setResumeFile] = useState(null);
    const [fileError, setFileError] = useState("");
    const [copiedLink, setCopiedLink] = useState(false);

    // Fallback to performance marketing if not matched
    const job = jobDictionary[slug] || jobDictionary["performance-marketing-apply"];

    const handleFile = (file) => {
        setFileError("");
        if (!file) return;

        const allowedTypes = [
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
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

    const handleShare = () => {
        navigator.clipboard.writeText(window.location.href);
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!resumeFile) {
            setFileError("Resume / CV file is required to proceed.");
            return;
        }
        alert(`Thank you! Your application for ${job.role} has been submitted.`);
        setResumeFile(null);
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

                {/* Ambient Gradient Glow */}
                <div className="absolute top-0 left-1/3 -translate-x-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-[#0A95DC]/10 via-[#830FBC]/10 to-transparent blur-[140px] pointer-events-none rounded-full" />
                <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:28px_28px] opacity-35 pointer-events-none" />
                <header className="relative w-full py-16 sm:py-20 md:py-24 px-6 sm:px-12 md:px-20 bg-white border-b border-slate-200/70">
                    <div className="max-w-7xl mx-auto space-y-8">

                        {/* Back Navigation & Share */}
                        <div className="flex items-center justify-between">
                            <Link
                                to="/career"
                                className="inline-flex items-center gap-2 text-xs font-normal uppercase tracking-[0.2em] text-slate-400 hover:text-[#003142] transition-colors group no-underline"
                            >
                                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                                <span>Back to Careers</span>
                            </Link>

                            <button
                                type="button"
                                onClick={handleShare}
                                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-normal text-slate-500 hover:text-[#003142] hover:bg-slate-100 transition-colors"
                            >
                                {copiedLink ? <Check size={14} className="text-[#0A95DC]" /> : <Share2 size={14} />}
                                <span>{copiedLink ? "Link Copied" : "Share Role"}</span>
                            </button>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                            <div className="lg:col-span-8 space-y-4 text-left">
                                <span
                                    style={{ color: job.accent }}
                                    className="text-xs font-normal tracking-[0.25em] uppercase font-mono block"
                                >
                                    {job.dept} // {job.type}
                                </span>

                                <h1 className="text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#003142] uppercase leading-[1.08]">
                                    {job.role}
                                </h1>
                                <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-slate-400 font-normal pt-2">
                                    <span className="flex items-center gap-1.5"><MapPin size={14} /> {job.loc}</span>
                                    <span className="flex items-center gap-1.5"><Clock size={14} /> {job.type}</span>
                                    <span className="flex items-center gap-1.5"><Briefcase size={14} /> Exp: {job.exp}</span>
                                </div>
                            </div>

                            <div className="lg:col-span-4 text-left lg:text-right">
                                <button
                                    type="button"
                                    onClick={() => formRef.current?.scrollIntoView({ behavior: "smooth" })}
                                    className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#003142] text-white text-xs uppercase tracking-[0.2em] font-normal hover:bg-[#830FBC] transition-all duration-300 shadow-xl"
                                >
                                    <span>Apply For This Position</span>
                                </button>
                            </div>
                        </div>

                    </div>
                </header>

                {/* ================= 2. MEDIA SHOWCASE ================= */}
                <section className="relative w-full px-6 sm:px-12 md:px-20 -mt-8 sm:-mt-12 z-20">
                    <div className="max-w-7xl mx-auto">
                        <div className="relative w-full aspect-[16/7] rounded-[2rem] sm:rounded-[2.8rem] overflow-hidden bg-slate-900 border-[6px] border-white shadow-[0_25px_60px_rgba(0,0,0,0.06)]">
                            <img
                                src={job.heroImg}
                                alt={job.role}
                                className="w-full h-full object-cover object-center filter saturate-[1.05]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#003142]/40 via-transparent to-transparent pointer-events-none" />
                        </div>
                    </div>
                </section>

                {/* ================= 3. ROLE OVERVIEW & REQUIREMENTS ================= */}
                <section className="relative w-full py-20 sm:py-28 px-6 sm:px-12 md:px-20 max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

                        {/* Left Column: Scope & Requirements */}
                        <div className="lg:col-span-7 space-y-12">

                            <div className="space-y-4">
                                <span className="text-xs font-normal tracking-[0.25em] text-[#0A95DC] uppercase block">
                                    POSITION SCOPE
                                </span>
                                <h2 className="text-2xl sm:text-4xl font-normal text-[#003142] tracking-tight">
                                    About The Role
                                </h2>
                                <p className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed font-normal">
                                    {job.summary}
                                </p>
                            </div>

                            <div className="space-y-4 pt-4 border-t border-slate-200">
                                <h3 className="text-lg sm:text-xl font-normal text-[#003142] tracking-tight">
                                    Core Responsibilities
                                </h3>
                                <div className="space-y-3">
                                    {job.responsibilities.map((resp, rIdx) => (
                                        <div key={rIdx} className="flex items-start gap-3">
                                            <CheckCircle2 size={16} className="text-[#0A95DC] shrink-0 mt-0.5" />
                                            <span className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                                                {resp}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-4 pt-4 border-t border-slate-200">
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
                        <div className="lg:col-span-5 sticky top-28">
                            <div className="rounded-[2.2rem] bg-white border border-slate-200/80 p-8 sm:p-10 shadow-sm space-y-6">
                                <div className="space-y-1.5">
                                    <span className="text-xs font-normal tracking-[0.2em] uppercase text-[#830FBC] font-mono">
                                        BEING INGENIOUS CULTURE
                                    </span>
                                    <h3 className="text-xl sm:text-2xl font-normal text-[#003142] tracking-tight">
                                        Why You'll Love It Here
                                    </h3>
                                </div>

                                <div className="space-y-4 text-xs sm:text-sm text-slate-600 font-normal">
                                    <div className="flex items-start gap-3">
                                        <span className="text-[#0A95DC] mt-0.5">✓</span>
                                        <span>Autonomous ownership over projects without bureaucratic approval layers.</span>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <span className="text-[#0A95DC] mt-0.5">✓</span>
                                        <span>High-spec hardware workstations, displays, and premium design/dev tooling.</span>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <span className="text-[#0A95DC] mt-0.5">✓</span>
                                        <span>Transparent reviews, learning allowances, and team offsite hackathons.</span>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-slate-100">
                                    <span className="text-[11px] text-slate-400 uppercase tracking-widest font-normal block">
                                        Have questions first?
                                    </span>
                                    <p className="text-xs text-slate-600 font-normal mt-1">
                                        Reach our people team at <span className="text-[#0A95DC]">hr@beingingenious.in</span>
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </section>

                {/* ================= 4. INLINE APPLICATION FORM (NO POPUP) ================= */}
                <section
                    ref={formRef}
                    className="relative w-full py-20 sm:py-28 px-6 sm:px-12 md:px-20 max-w-4xl mx-auto border-t border-slate-200/80"
                >
                    <div className="rounded-[2.5rem] bg-white border border-slate-200/80 p-8 sm:p-12 md:p-14 shadow-[0_20px_50px_rgba(0,0,0,0.02)] space-y-8">

                        <div className="text-center space-y-2">
                            <span className="text-xs font-normal tracking-[0.25em] text-[#830FBC] uppercase">
                                DIRECT INTAKE PORTAL
                            </span>
                            <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-[#003142]">
                                Apply For {job.role}
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-500 font-normal">
                                Submit your CV/Resume and portfolio directly to the hiring team.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5 text-left">
                                    <label className="text-[11px] font-normal uppercase tracking-wider text-slate-400 block">
                                        Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. Rahul Sharma"
                                        className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0A95DC] transition-colors font-normal"
                                    />
                                </div>
                                <div className="space-y-1.5 text-left">
                                    <label className="text-[11px] font-normal uppercase tracking-wider text-slate-400 block">
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        placeholder="rahul@example.com"
                                        className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0A95DC] transition-colors font-normal"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5 text-left">
                                    <label className="text-[11px] font-normal uppercase tracking-wider text-slate-400 block">
                                        Phone Number *
                                    </label>
                                    <input
                                        type="tel"
                                        required
                                        placeholder="+91 98765 43210"
                                        className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0A95DC] transition-colors font-normal"
                                    />
                                </div>
                                <div className="space-y-1.5 text-left">
                                    <label className="text-[11px] font-normal uppercase tracking-wider text-slate-400 block">
                                        Portfolio / LinkedIn / Work Link *
                                    </label>
                                    <input
                                        type="url"
                                        required
                                        placeholder="https://..."
                                        className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0A95DC] transition-colors font-normal"
                                    />
                                </div>
                            </div>

                            {/* PDF / DOC File Uploader Dropzone */}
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
                                        onClick={() => fileInputRef.current && fileInputRef.current.click()}
                                        className="w-full p-8 border-2 border-dashed border-slate-200 hover:border-[#0A95DC] rounded-2xl bg-slate-50/70 hover:bg-[#FAFBFD] cursor-pointer transition-colors flex flex-col items-center justify-center space-y-2 text-center"
                                    >
                                        <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#0A95DC] shadow-sm">
                                            <UploadCloud size={22} />
                                        </div>
                                        <p className="text-xs text-slate-600 font-normal">
                                            <span className="text-[#0A95DC] underline underline-offset-2">Click to select resume</span> or drag & drop here
                                        </p>
                                        <span className="text-[10px] text-slate-400 uppercase tracking-widest">
                                            PDF, DOC, DOCX Formats Accepted (Max 10MB)
                                        </span>
                                    </div>
                                ) : (
                                    <div className="w-full px-5 py-4 rounded-xl bg-[#FAFBFD] border border-slate-200 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-[#0A95DC]/10 text-[#0A95DC] flex items-center justify-center">
                                                <FileText size={18} />
                                            </div>
                                            <div>
                                                <p className="text-xs text-slate-800 font-normal truncate max-w-[200px] sm:max-w-md">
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
                                            className="text-slate-400 hover:text-red-500 transition-colors p-1.5"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                )}

                                {fileError && (
                                    <p className="text-[11px] text-red-500 pt-1 font-normal">{fileError}</p>
                                )}
                            </div>

                            {/* Cover Note */}
                            <div className="space-y-1.5 text-left">
                                <label className="text-[11px] font-normal uppercase tracking-wider text-slate-400 block">
                                    Cover Note / Brief Introduction
                                </label>
                                <textarea
                                    rows={4}
                                    placeholder="Share a brief overview of your background or relevant projects..."
                                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0A95DC] transition-colors resize-none font-normal"
                                />
                            </div>

                            {/* Submit Button */}
                            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                                <span className="text-[11px] text-slate-400 font-normal">
                                    Your information is handled strictly for hiring review.
                                </span>
                                <button
                                    type="submit"
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-9 py-3.5 rounded-full bg-[#003142] text-white text-xs uppercase tracking-[0.2em] font-normal hover:bg-[#830FBC] transition-colors shadow-md"
                                >
                                    <span>Submit Profile</span>
                                    <Send size={13} />
                                </button>
                            </div>

                        </form>
                    </div>
                </section>
 
            </div>
        </>
    );
}