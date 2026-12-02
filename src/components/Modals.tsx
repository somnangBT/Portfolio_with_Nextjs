"use client";

import React, { useState } from "react";
import Image from "next/image";
import SmartImage from "@/components/SmartImage";
import {
  X,
  Check,
  ZoomIn,
  ZoomOut,
  Heart,
  Eye,
  Calendar,
  Briefcase,
  ArrowUpRight,
  ExternalLink,
  Printer,
  Download,
  Mail,
  Phone,
  MapPin,
  Lock,
  Sparkles,
  Inbox,
  CheckCircle2,
} from "lucide-react";
import { GitHubIcon } from "@/components/Icons";
import {
  Lang,
  PROFILE,
  ProjectItem,
  ServiceItem,
  TECH_STACK_GROUPS,
} from "@/data/portfolioData";

export type InquiryRecord = {
  id: string;
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
  createdAt: string;
};

/* ---------- 1. Service Detail Modal ---------- */
export function ServiceModal({
  service,
  lang,
  onClose,
  onRequestBrief,
}: {
  service: ServiceItem | null;
  lang: Lang;
  onClose: () => void;
  onRequestBrief: (serviceTitle: string) => void;
}) {
  if (!service) return null;

  const title = service.title[lang];

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-[#111315] p-6 text-white shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 transition hover:bg-white/10 hover:text-white"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-[11px] font-bold tracking-[0.18em] text-[#FB923C] uppercase">
          {lang === "km" ? "វិសាលភាព & បច្ចេកទេសលម្អិត" : "FULL SCOPE & DELIVERY"}
        </p>
        <h3 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-300">
          {service.scopeTitle[lang]} — {service.summary[lang]}
        </p>

        <div className="mt-6 rounded-2xl border border-white/10 bg-[#181A1D] p-5">
          <p className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
            {lang === "km" ? "រួមបញ្ចូលក្នុងសេវាកម្ម៖" : "INCLUDED IN SCOPE:"}
          </p>
          <ul className="mt-3.5 space-y-2.5">
            {service.deliverables.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-200">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EA580C]/20 text-[#FB923C]">
                  <Check className="h-3 w-3" />
                </span>
                <span>{item[lang]}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {service.stackTags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-zinc-300 transition hover:bg-white/5"
          >
            {lang === "km" ? "បិទ" : "Close"}
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestBrief(title);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#EA580C] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#c2410c]"
          >
            {lang === "km" ? `ស្នើសុំសេវាកម្ម ${title}` : `Request Brief for ${title}`}
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- 2. Project Case Study Modal ---------- */
export function ProjectCaseStudyModal({
  project,
  lang,
  isLiked,
  likeCount,
  onToggleLike,
  onClose,
  onCommissionSimilar,
}: {
  project: ProjectItem | null;
  lang: Lang;
  isLiked: boolean;
  likeCount: number;
  onToggleLike: (id: string) => void;
  onClose: () => void;
  onCommissionSimilar: (projectTitle: string) => void;
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [zoom, setZoom] = useState(100);

  if (!project) return null;

  const activeSlide = project.images[slideIdx] || project.images[0];

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 bg-white/95 px-5 py-3.5 backdrop-blur-md sm:px-7">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase">
            <span className="text-[#EA580C]">{project.category}</span>
            <span className="text-zinc-300">•</span>
            <span className="text-zinc-500">{project.year}</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Zoom Controls */}
            <div className="hidden items-center gap-1 rounded-full border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs font-semibold text-zinc-700 sm:inline-flex">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(75, z - 25))}
                className="rounded-full p-1 hover:bg-zinc-200/70"
                aria-label="Zoom out"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-10 text-center font-mono text-[11px]">{zoom}%</span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(150, z + 25))}
                className="rounded-full p-1 hover:bg-zinc-200/70"
                aria-label="Zoom in"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Interactive Heart Like Counter */}
            <button
              type="button"
              onClick={() => onToggleLike(project.id)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                isLiked
                  ? "border-rose-200 bg-rose-50 text-rose-600"
                  : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isLiked ? "fill-rose-500 text-rose-500" : ""}`} />
              <span>{likeCount}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-7">
          {/* Interactive Gallery Viewport */}
          <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100">
            <div className="flex max-h-[380px] min-h-[240px] items-center justify-center overflow-auto bg-zinc-100">
              <SmartImage
                key={activeSlide.src}
                src={activeSlide.src}
                alt={activeSlide.caption[lang]}
                width={800}
                height={500}
                wrapperClassName="relative flex w-full items-center justify-center"
                shimmerClassName="bg-zinc-200/80"
                style={{ transform: `scale(${zoom / 100})`, transformOrigin: "center center" }}
                className="h-full max-h-[380px] w-full object-contain transition-transform duration-200"
              />
            </div>

            <div className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-2">
              <span className="rounded-full bg-zinc-950/85 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                {slideIdx + 1} / {project.images.length}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-zinc-950/85 px-3 py-1 text-[11px] font-semibold text-amber-300 backdrop-blur-sm">
                <Sparkles className="h-3 w-3" />
                {lang === "km" ? "រូបភាពបច្ចេកទេស" : "Architecture Blueprint"}
              </span>
            </div>
          </div>

          {/* Caption + Thumbnails */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              {project.images.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => {
                    setSlideIdx(i);
                    setZoom(100);
                  }}
                  className={`h-14 w-20 overflow-hidden rounded-xl border-2 transition ${
                    slideIdx === i
                      ? "border-[#EA580C] shadow-sm"
                      : "border-zinc-200 opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.caption[lang]}
                    width={80}
                    height={56}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
            <p className="text-xs font-medium text-zinc-500">{activeSlide.caption[lang]}</p>
          </div>

          {/* 2-Column Technical Breakdown */}
          <div className="mt-7 grid gap-7 lg:grid-cols-[1.55fr_1fr]">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                {project.title[lang]}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                {project.caseStudy[lang]}
              </p>

              {/* Deliverables */}
              <div className="mt-6">
                <p className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                  {lang === "km"
                    ? "ស្ថាបត្យកម្ម & មុខងារសំខាន់ៗ"
                    : "ENGINEERING DELIVERABLES & SCOPE"}
                </p>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {project.deliverables.map((d, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 rounded-xl border border-zinc-200/90 bg-zinc-50/70 px-3.5 py-2.5 text-xs font-semibold text-zinc-800"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#EA580C]" />
                      <span>{d[lang]}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Architecture Swatch Chips */}
              <div className="mt-6">
                <p className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                  {lang === "km" ? "បច្ចេកវិទ្យាស្នូល" : "SYSTEM ARCHITECTURE STACK"}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.architecturePalette.map((chip) => (
                    <span
                      key={chip.label}
                      className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-zinc-800"
                    >
                      <span
                        className="h-3 w-3 rounded-sm"
                        style={{ backgroundColor: chip.color }}
                      />
                      {chip.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Metadata Card */}
            <div className="h-fit rounded-2xl border border-zinc-200 bg-zinc-50/75 p-5">
              <div className="space-y-3 text-xs">
                <div className="flex items-center gap-2 text-zinc-700">
                  <Briefcase className="h-4 w-4 text-zinc-400" />
                  <span className="text-zinc-500">
                    {lang === "km" ? "គម្រោង:" : "Scope:"}
                  </span>
                  <span className="font-semibold text-zinc-900">
                    {project.clientOrScope[lang]}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-zinc-700">
                  <Calendar className="h-4 w-4 text-zinc-400" />
                  <span className="text-zinc-500">
                    {lang === "km" ? "ឆ្នាំ:" : "Year:"}
                  </span>
                  <span className="font-semibold text-zinc-900">{project.year}</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-700">
                  <Eye className="h-4 w-4 text-zinc-400" />
                  <span className="text-zinc-500">
                    {lang === "km" ? "ចំនួនមើល:" : "Portfolio Views:"}
                  </span>
                  <span className="font-semibold text-zinc-900">{project.initialViews}</span>
                </div>
              </div>

              <div className="mt-5 border-t border-zinc-200 pt-4">
                <p className="text-[10px] font-bold tracking-wider text-zinc-400 uppercase">
                  {lang === "km" ? "ស្លាកបច្ចេកវិទ្យា" : "ENGINEERING TAGS"}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.disciplineTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {(project.liveUrl || project.githubUrl) && (
                <div className="mt-4 flex flex-col gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 transition hover:border-zinc-300 hover:bg-zinc-100"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-theme" />
                      {lang === "km" ? "បើកគេហទំព័រ Live" : "Visit Live Deployment"}
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 transition hover:border-zinc-300 hover:bg-zinc-100"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      {lang === "km" ? "មើលកូដលើ GitHub" : "Inspect GitHub Source"}
                    </a>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onCommissionSimilar(project.title[lang]);
                }}
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#EA580C] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#c2410c]"
              >
                {lang === "km" ? "ពិភាក្សាប្រព័ន្ធស្រដៀងនេះ" : "Discuss Similar System"}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 3. Client / Hiring Intake Form Modal ---------- */
export function IntakeModal({
  open,
  lang,
  prefillTopic,
  onClose,
  onSubmitInquiry,
}: {
  open: boolean;
  lang: Lang;
  prefillTopic: string;
  onClose: () => void;
  onSubmitInquiry: (record: InquiryRecord) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(
    prefillTopic || "Full-Stack Web System (Next.js / Laravel)"
  );
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    onSubmitInquiry({
      id: `INQ-${Date.now().toString().slice(-4)}`,
      name: name.trim(),
      email: email.trim(),
      company: company.trim() || "Direct Inquiry",
      service,
      message: message.trim(),
      createdAt: new Date().toLocaleString(),
    });
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setCompany("");
    setMessage("");
    onClose();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onClick={resetAndClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 hover:bg-zinc-100"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-theme text-[11px] font-bold tracking-[0.16em] uppercase">
          {lang === "km" ? "ទំនាក់ទំនងផ្ទាល់" : "ENGINEERING INQUIRY"}
        </p>
        <h3 className="font-display mt-0.5 text-xl font-bold text-zinc-950 sm:text-2xl">
          {lang === "km" ? "ចាប់ផ្តើមពិភាក្សាការងារ ឬគម្រោង" : "Start a Software or Hiring Inquiry"}
        </h3>

        <div className="mt-4 grid gap-5 md:grid-cols-[1.35fr_1fr]">
          {submitted ? (
            <div className="flex flex-col items-start justify-center rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
              <CheckCircle2 className="h-9 w-9 text-emerald-600" />
              <h4 className="font-display mt-2.5 text-lg font-bold text-zinc-900">
                {lang === "km" ? "បានរក្សាទុកសំណើរួចរាល់!" : "Inquiry Logged Successfully!"}
              </h4>
              <p className="mt-1.5 text-sm text-zinc-600">
                {lang === "km"
                  ? `សូមអរគុណ ${name}។ ព័ត៌មានត្រូវបានរក្សាទុកក្នុង Dev CMS ហើយអ្នកអាចទាក់ទងផ្ទាល់តាម ${PROFILE.email} ផងដែរ។`
                  : `Thank you, ${name}. Your brief is saved inside Dev CMS, or you can reach me directly at ${PROFILE.email}.`}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    `[${service}] Inquiry from ${name}`
                  )}&body=${encodeURIComponent(message)}`}
                  className="bg-theme inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {lang === "km" ? "ផ្ញើតាម Email App" : "Open in Email App"}
                </a>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="rounded-full border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-700"
                >
                  {lang === "km" ? "រួចរាល់" : "Done"}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-zinc-700">
                    {lang === "km" ? "ឈ្មោះ *" : "Your Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex / Sokha"
                    className="mt-1 w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3 py-2 text-sm outline-none focus:border-cyan-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-zinc-700">
                    {lang === "km" ? "អ៊ីមែល *" : "Email Address *"}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="team@company.com"
                    className="mt-1 w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3 py-2 text-sm outline-none focus:border-cyan-500 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-zinc-700">
                    {lang === "km" ? "ក្រុមហ៊ុន / គម្រោង" : "Company / Team"}
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Bank / Tech Startup"
                    className="mt-1 w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3 py-2 text-sm outline-none focus:border-cyan-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-zinc-700">
                    {lang === "km" ? "ប្រធានបទ" : "Core Focus"}
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3 py-2 text-sm outline-none focus:border-cyan-500 focus:bg-white"
                  >
                    <option value="Full-Time Software Engineer Role">
                      Full-Time Software Engineer Role
                    </option>
                    <option value="Bakong & ABA KHQR Payment Integration">
                      Bakong &amp; ABA KHQR Integration
                    </option>
                    <option value="Full-Stack Web System (Next.js / Laravel)">
                      Full-Stack Web System (Next.js / Laravel)
                    </option>
                    <option value="Cross-Platform Mobile (Kotlin Multiplatform / Flutter)">
                      Cross-Platform Mobile (KMP / Flutter)
                    </option>
                    <option value="Backend API & JWT Auth (Spring Boot / ASP.NET / Laravel)">
                      Backend API &amp; JWT Auth (Spring Boot / C# ASP.NET)
                    </option>
                    <option value="REST API & Telegram Bot Automation">
                      REST API &amp; Telegram Bot Automation
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-700">
                  {lang === "km" ? "ព័ត៌មានលម្អិត *" : "Project Scope / Interview Details *"}
                </label>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === "km"
                      ? "សូមរៀបរាប់ពីតួនាទីការងារ ឬមុខងារប្រព័ន្ធដែលអ្នកត្រូវការ..."
                      : "Share the engineering role, technical stack, or KHQR system requirements..."
                  }
                  className="mt-1 w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3 py-2 text-sm outline-none focus:border-cyan-500 focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="bg-theme inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-white shadow-sm transition"
              >
                {lang === "km" ? "ផ្ញើសំណើការងារ" : "Submit Engineering Inquiry"}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
          )}

          {/* Direct Info Sidebar */}
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-zinc-200 bg-zinc-50/80 p-4">
            <div>
              <p className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                {lang === "km" ? "ព័ត៌មានទំនាក់ទំនងផ្ទាល់" : "DIRECT INFORMATION"}
              </p>
              <div className="mt-3 space-y-2.5 text-xs text-zinc-700">
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-theme" />
                  <span className="font-semibold break-all">{PROFILE.email}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-theme" />
                  <span className="font-semibold">{PROFILE.phone}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-4 w-4 text-theme" />
                  <a
                    href={PROFILE.telegramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold underline hover:text-zinc-950"
                  >
                    Telegram: {PROFILE.telegramHandle}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <GitHubIcon className="h-4 w-4 text-theme" />
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold underline hover:text-zinc-950"
                  >
                    github.com/somnangBT
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-theme" />
                  <span>{lang === "km" ? PROFILE.locationKm : PROFILE.locationEn}</span>
                </div>
              </div>
            </div>

            <div className="bg-theme-soft border-theme-soft rounded-xl border p-3.5">
              <p className="text-theme text-xs font-bold">
                {lang === "km"
                  ? "ត្រៀមខ្លួនសម្រាប់ការសម្ភាសបច្ចេកទេស"
                  : "20-minute technical & architecture walkthrough"}
              </p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-zinc-600">
                {lang === "km"
                  ? "ខ្ញុំរីករាយក្នុងការធ្វើ Demo ផ្ទាល់អំពី LuckShop, Next.js UI និងលំហូរ Bakong KHQR Anti-fraud គ្រប់ពេល។"
                  : "Happy to walk through LuckShop live deployments, Laravel locking code, and Bakong KHQR flows in a quick call or interview."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 4. Printable Software Engineer CV Modal ---------- */
export function CvModal({
  open,
  lang,
  onClose,
}: {
  open: boolean;
  lang: Lang;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="print-only-sheet relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar (hidden when printing) */}
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-4">
          <div>
            <p className="text-theme text-[11px] font-bold tracking-wider uppercase">
              SOFTWARE ENGINEER CURRICULUM VITAE
            </p>
            <h3 className="font-display text-lg font-bold text-zinc-900">
              CV_YORN_Somnang_SE.pdf
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={PROFILE.cvPdfUrl}
              download="CV_YORN_Somnang_SE.pdf"
              className="bg-theme inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
            >
              <Download className="h-3.5 w-3.5" />
              {lang === "km" ? "ទាញយក .PDF" : "Download PDF"}
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-50"
            >
              <Printer className="h-3.5 w-3.5" />
              {lang === "km" ? "Print" : "Print"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 hover:bg-zinc-100"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* ATS Printable Resume Body */}
        <div className="space-y-6 text-zinc-800">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-5">
            <div className="flex items-center gap-4">
              <Image
                src={PROFILE.avatarUrl}
                alt={PROFILE.fullName}
                width={64}
                height={64}
                priority
                className="h-16 w-16 rounded-2xl border border-zinc-200 object-cover object-top"
              />
              <div>
                <h1 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                  {PROFILE.fullName}
                </h1>
                <p className="text-theme text-sm font-semibold">{PROFILE.roleEn}</p>
                <p className="mt-0.5 text-xs text-zinc-500">
                  {PROFILE.locationEn} • {PROFILE.email} • {PROFILE.phone}
                </p>
              </div>
            </div>
            <div className="text-right text-xs text-zinc-600">
              <p>GitHub: github.com/somnangBT</p>
              <p>Telegram: {PROFILE.telegramHandle}</p>
              <p>Live App: luckshop-kh.vercel.app</p>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold tracking-widest text-zinc-400 uppercase">
              ENGINEERING SUMMARY
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-700">
              Full-Stack &amp; Cross-Platform Software Engineer experienced in React / Next.js web
              platforms, Kotlin Multiplatform (KMP) and Flutter mobile apps, and scalable backend
              APIs using Java Spring Boot, C# (ASP.NET), and Laravel 12 with stateless JWT
              authentication and MySQL. Built production Cambodia e-commerce and FinTech payment
              workflows supporting NBC Bakong Open API real-time verification, ABA Dual-Currency P2P
              KHQR, server-side pricing guards, atomic row locks, and Telegram webhooks.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold tracking-widest text-zinc-400 uppercase">
              KEY PRODUCTION PROJECT &amp; FINTECH WORK
            </h2>
            <div className="mt-2.5 space-y-3 text-sm">
              <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-zinc-950">
                    LuckShop Cambodia — Full-Stack E-Commerce &amp; KHQR Payment Platform
                  </span>
                  <span className="font-mono text-xs text-zinc-500">2025 – 2026</span>
                </div>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-zinc-700">
                  <li>
                    Implemented pure-JS EMVCo KHQR TLV generator (
                    <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">crc16</code>,
                    RFC 1321{" "}
                    <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">md5</code>) with
                    3-second NBC Bakong Open API (
                    <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">check_transaction_by_md5</code>
                    ) polling and ABA Tag 40 Dual-Currency support solving cross-bank{" "}
                    <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">[Q0625]</code> errors.
                  </li>
                  <li>
                    Hardened Laravel{" "}
                    <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">OrderController</code>{" "}
                    with server-side price recalculation, receiver{" "}
                    <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">toAccountId</code>{" "}
                    verification, USD/KHR underpayment checks, and{" "}
                    <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">DB::transaction()</code>{" "}
                    + <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">lockForUpdate()</code>{" "}
                    replay &amp; stock locks.
                  </li>
                  <li>
                    Built 1-Order-1-Live-Message Telegram Bot integration (
                    <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">editMessageText</code>
                    ) secured with{" "}
                    <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">X-Telegram-Bot-Api-Secret-Token</code>{" "}
                    (<code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">hash_equals</code>) + ImgBB slip proxy.
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-zinc-950">
                    Akuruhi Japanese Shop — Next.js 16 &amp; Supabase F&amp;B Platform
                  </span>
                  <span className="font-mono text-xs text-zinc-500">2026</span>
                </div>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-zinc-700">
                  <li>
                    Built responsive storefront &amp; role-protected admin dashboard on{" "}
                    <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">Next.js 16</code>,{" "}
                    <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">TypeScript</code>, and{" "}
                    <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">Supabase</code>.
                  </li>
                  <li>
                    Implemented interactive 18-page wholesale Quotation PDF viewer,{" "}
                    <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">xlsx</code> export,{" "}
                    <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">@google/genai</code>, and QR + Telegram checkout.
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-zinc-950">
                    Mobile Engineering — Android Kotlin (Compose) &amp; Flutter Book Store
                  </span>
                  <span className="font-mono text-xs text-zinc-500">2026</span>
                </div>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-zinc-700">
                  <li>
                    Built Android Football Live Score &amp; Sports News app with{" "}
                    <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">Kotlin</code>,{" "}
                    <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">Jetpack Compose</code>,{" "}
                    <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">MVVM</code>,{" "}
                    <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">Retrofit 2</code>, and Firebase Auth/Firestore.
                  </li>
                  <li>
                    Engineered cross-platform Book Store app with{" "}
                    <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">Flutter / Dart</code>,{" "}
                    <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">GetX</code> controllers, local{" "}
                    <code className="rounded bg-zinc-200/70 px-1 py-0.5 font-mono text-[11px]">sqflite</code> database, and custom Khmer typography.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold tracking-widest text-zinc-400 uppercase">
              TECHNICAL SKILLS
            </h2>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              {TECH_STACK_GROUPS.map((g) => (
                <div
                  key={g.group.en}
                  className="rounded-xl border border-zinc-200 bg-white p-3 text-xs"
                >
                  <p className="font-bold text-zinc-900">{g.group.en}</p>
                  <p className="mt-1 leading-relaxed text-zinc-600">{g.items.join(", ")}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 5. Dev CMS Admin Sign-In / Inbox Modal ---------- */
export function CmsModal({
  open,
  lang,
  inquiries,
  onClose,
}: {
  open: boolean;
  lang: Lang;
  inquiries: InquiryRecord[];
  onClose: () => void;
}) {
  const [unlocked, setUnlocked] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPass, setAdminPass] = useState("");
  const [err, setErr] = useState("");

  if (!open) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminEmail.trim() === "admin@somnang.dev" && adminPass === "demo2026") {
      setErr("");
      setUnlocked(true);
    } else {
      setErr(
        lang === "km"
          ? "អ៊ីមែល ឬពាក្យសម្ងាត់ Demo មិនត្រឹមត្រូវ។ ចុចប៊ូតុង Demo ខាងក្រោម!"
          : "Invalid credentials. Use the Demo Preview credentials below."
      );
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 hover:bg-zinc-100"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        {!unlocked ? (
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-[11px] font-bold tracking-wider text-[#EA580C] uppercase">
              <Lock className="h-3 w-3" />
              PORTFOLIO SECURITY
            </div>
            <h3 className="font-display mt-3 text-2xl font-bold text-zinc-950">
              Dev CMS Sign In
            </h3>
            <p className="mt-1 text-xs text-zinc-500">
              {lang === "km"
                ? "ចូលផ្ទាំងគ្រប់គ្រងសំណើ និងស្ថិតិគម្រោងរបស់ Yorn Somnang។"
                : "Sign in to view captured hiring inquiries and portfolio status."}
            </p>

            <form onSubmit={handleLogin} className="mt-5 space-y-3.5">
              <div>
                <label className="text-xs font-semibold text-zinc-700">Admin Email</label>
                <input
                  type="email"
                  required
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder="admin@somnang.dev"
                  className="mt-1 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm outline-none focus:border-cyan-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-zinc-700">Password</label>
                <input
                  type="password"
                  required
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm outline-none focus:border-cyan-500 focus:bg-white"
                />
              </div>
              {err && <p className="text-xs font-semibold text-rose-600">{err}</p>}

              <button
                type="submit"
                className="w-full rounded-xl bg-[#EA580C] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#c2410c]"
              >
                Sign In &amp; Enter CMS Dashboard
              </button>
            </form>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-[11px] text-zinc-600">
              <span>Demo: admin@somnang.dev / demo2026</span>
              <button
                type="button"
                onClick={() => {
                  setAdminEmail("admin@somnang.dev");
                  setAdminPass("demo2026");
                }}
                className="font-bold text-theme hover:underline"
              >
                Auto-fill
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-theme text-[11px] font-bold tracking-wider uppercase">
                  DEV CMS INBOX
                </p>
                <h3 className="font-display text-xl font-bold text-zinc-950">
                  Received Inquiries ({inquiries.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setUnlocked(false)}
                className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-semibold text-zinc-600 hover:bg-zinc-100"
              >
                Sign Out
              </button>
            </div>

            <div className="mt-4 max-h-72 space-y-2.5 overflow-y-auto pr-1">
              {inquiries.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-200 py-8 text-center text-xs text-zinc-500">
                  <Inbox className="mb-2 h-6 w-6 text-zinc-300" />
                  No inquiries submitted in this browser yet. Test the Intake Form!
                </div>
              ) : (
                inquiries.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-zinc-200 bg-zinc-50/80 p-3.5 text-xs"
                  >
                    <div className="flex items-center justify-between font-bold text-zinc-900">
                      <span>
                        {item.name} ({item.company})
                      </span>
                      <span className="font-mono text-[10px] text-zinc-500">
                        {item.createdAt}
                      </span>
                    </div>
                    <p className="text-theme mt-0.5 font-semibold">{item.service}</p>
                    <p className="mt-1 text-zinc-600">{item.message}</p>
                    <p className="mt-1 font-mono text-[11px] text-zinc-500">{item.email}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
