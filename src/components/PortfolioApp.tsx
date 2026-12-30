"use client";

import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import SmartImage from "@/components/SmartImage";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Database,
  Download,
  Eye,
  FileText,
  Globe,
  Heart,
  Layers,
  LayoutTemplate,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  QrCode,
  Server,
  ShieldCheck,
  Sparkles,
  Star,
  Clock,
  ExternalLink,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import FloatingDock from "@/components/FloatingDock";
import ScrollReveal from "@/components/ScrollReveal";
import { GitHubIcon } from "@/components/Icons";
import {
  CmsModal,
  CvModal,
  InquiryRecord,
  IntakeModal,
  ProjectCaseStudyModal,
  ServiceModal,
} from "@/components/Modals";
import {
  COPY,
  EXPERIENCES,
  Lang,
  PROFILE,
  PROJECT_CATEGORIES,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  SERVICES,
  ServiceItem,
  TECH_STACK_GROUPS,
  THEME_PRESETS,
  ThemePreset,
} from "@/data/portfolioData";

const MARQUEE_ITEMS = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Laravel 12",
  "Java Spring Boot",
  "C# ASP.NET",
  "Flutter",
  "Kotlin Multiplatform",
  "EMVCo KHQR",
  "NBC Bakong API",
  "Telegram Bot Webhooks",
  "JWT Security",
  "MySQL & Supabase",
  "Tailwind CSS v4",
];

const LIKES_STORAGE_KEY = "somnang_portfolio_likes_v1";
const INQUIRIES_STORAGE_KEY = "somnang_portfolio_inquiries_v1";
const THEME_STORAGE_KEY = "somnang_portfolio_theme_v1";
const STORE_CHANGE_EVENT = "somnang-portfolio-store-change";

function subscribeClientStore(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORE_CHANGE_EVENT, callback);
  window.addEventListener("popstate", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORE_CHANGE_EVENT, callback);
    window.removeEventListener("popstate", callback);
  };
}

function notifyStoreChanged() {
  window.dispatchEvent(new Event(STORE_CHANGE_EVENT));
}

function readLocalJson(key: string, fallback: string): string {
  try {
    return window.localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

export default function PortfolioApp() {
  const [lang, setLang] = useState<Lang>("en");
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All Projects");
  const [heroSlide, setHeroSlide] = useState<{ idx: number; dir: "next" | "prev" }>({
    idx: 0,
    dir: "next",
  });
  const [isHeroPaused, setIsHeroPaused] = useState<boolean>(false);

  // Modal & Drawer States
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [intakeOpen, setIntakeOpen] = useState<boolean>(false);
  const [intakePrefill, setIntakePrefill] = useState<string>("");
  const [cvOpen, setCvOpen] = useState<boolean>(false);
  const [cmsOpen, setCmsOpen] = useState<boolean>(false);

  // Hydration-safe external browser store subscriptions
  const isReadonly = useSyncExternalStore(
    subscribeClientStore,
    () => new URLSearchParams(window.location.search).get("readonly") === "true",
    () => false
  );

  const savedThemeId = useSyncExternalStore(
    subscribeClientStore,
    () => readLocalJson(THEME_STORAGE_KEY, THEME_PRESETS[0].id),
    () => THEME_PRESETS[0].id
  );
  const activeTheme = useMemo(
    () => THEME_PRESETS.find((p) => p.id === savedThemeId) ?? THEME_PRESETS[0],
    [savedThemeId]
  );

  const likedRaw = useSyncExternalStore(
    subscribeClientStore,
    () => readLocalJson(LIKES_STORAGE_KEY, "{}"),
    () => "{}"
  );
  const likedIds = useMemo<Record<string, boolean>>(() => {
    try {
      return JSON.parse(likedRaw) as Record<string, boolean>;
    } catch {
      return {};
    }
  }, [likedRaw]);

  const inquiriesRaw = useSyncExternalStore(
    subscribeClientStore,
    () => readLocalJson(INQUIRIES_STORAGE_KEY, "[]"),
    () => "[]"
  );
  const inquiries = useMemo<InquiryRecord[]>(() => {
    try {
      return JSON.parse(inquiriesRaw) as InquiryRecord[];
    } catch {
      return [];
    }
  }, [inquiriesRaw]);

  // Apply CSS Custom Properties & Khmer font body class
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--theme-primary", activeTheme.primary);
    root.style.setProperty("--theme-primary-hover", activeTheme.hover);
    root.style.setProperty("--theme-soft", activeTheme.soft);
    root.style.setProperty("--theme-border", activeTheme.border);
    root.style.setProperty("--theme-glow", activeTheme.glow);
    root.style.setProperty("--theme-grad-from", activeTheme.gradFrom);
    root.style.setProperty("--theme-grad-to", activeTheme.gradTo);
  }, [activeTheme]);

  useEffect(() => {
    if (lang === "km") {
      document.body.classList.add("lang-km");
      document.documentElement.lang = "km";
    } else {
      document.body.classList.remove("lang-km");
      document.documentElement.lang = "en";
    }
  }, [lang]);

  // Preload Style 2 & 3 cutouts quietly in background so slide transitions never flicker
  useEffect(() => {
    [PROFILE.cutoutLaptopAvatarUrl, PROFILE.cutoutCasualAvatarUrl].forEach((url) => {
      const preloadImg = new window.Image();
      preloadImg.src = url;
    });
  }, []);

  // Auto-advance 3-style Hero showcase every 4.5s (pauses on hover)
  useEffect(() => {
    if (isHeroPaused) return undefined;
    const timer = window.setInterval(() => {
      setHeroSlide((prev) => ({ idx: (prev.idx + 1) % 3, dir: "next" }));
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isHeroPaused]);

  const goHeroSlide = (nextIdx: number, explicitDir?: "next" | "prev") => {
    setHeroSlide((prev) => {
      const normalized = ((nextIdx % 3) + 3) % 3;
      const dir = explicitDir ?? (normalized >= prev.idx ? "next" : "prev");
      return { idx: normalized, dir };
    });
  };

  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    const rafId = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const t = COPY[lang];

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All Projects") return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const handleSelectTheme = (preset: ThemePreset) => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, preset.id);
    } catch {}
    notifyStoreChanged();
  };

  const handleToggleLike = (projectId: string) => {
    const next = { ...likedIds, [projectId]: !likedIds[projectId] };
    try {
      window.localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(next));
    } catch {}
    notifyStoreChanged();
  };

  const handleAddInquiry = (record: InquiryRecord) => {
    const next = [record, ...inquiries];
    try {
      window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(next));
    } catch {}
    notifyStoreChanged();

    // Also email the inquiry to the site owner via Web3Forms. Fire-and-forget:
    // a network failure must never break the form for the visitor.
    // (The access key is a public form key by design, safe to ship in client code.)
    try {
      void fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: "d71cdfb0-43f2-46f7-ba03-eeaf68c5a9d3",
          subject: `New portfolio inquiry from ${record.name}`,
          from_name: record.name,
          email: record.email,
          company: record.company,
          service: record.service,
          message: record.message,
        }),
      }).catch(() => {});
    } catch {}
  };

  const openIntakeWithTopic = (topic = "") => {
    setIntakePrefill(topic);
    setIntakeOpen(true);
  };

  const getServiceIcon = (name: ServiceItem["iconName"]) => {
    if (name === "layout") return <LayoutTemplate className="h-5 w-5" />;
    if (name === "server") return <Server className="h-5 w-5" />;
    return <QrCode className="h-5 w-5" />;
  };

  const heroSlides = [
    {
      src: PROFILE.cutoutAvatarUrl,
      alt: `${PROFILE.fullName} — Executive Suit Style`,
      width: 681,
      height: 1130,
      boxClass: "h-[385px] w-[280px] sm:h-[445px] sm:w-[325px]",
      pill: t.hero.ratingBadge,
      badgeTitle: t.hero.excellenceTitle,
      badgeSub: t.hero.excellenceSub,
    },
    {
      src: PROFILE.cutoutLaptopAvatarUrl,
      alt: `${PROFILE.fullName} — Modern Blazer Studio Style`,
      width: 680,
      height: 1130,
      boxClass: "h-[385px] w-[280px] sm:h-[445px] sm:w-[325px]",
      pill: lang === "km" ? "ស្ថាបត្យករប្រព័ន្ធ Full-Stack" : "Full-Stack Architect",
      badgeTitle: lang === "km" ? "វិស្វករសូហ្វវែរ Full-Stack" : "System Architecture",
      badgeSub: "Web • KMP/Flutter • Spring • ASP.NET",
    },
    {
      src: PROFILE.cutoutCasualAvatarUrl,
      alt: `${PROFILE.fullName} — Creative Studio Style`,
      width: 680,
      height: 1130,
      boxClass: "h-[385px] w-[280px] sm:h-[445px] sm:w-[325px]",
      pill: lang === "km" ? "ស្ទិល Creative Studio" : "Creative Studio Lead",
      badgeTitle: lang === "km" ? "ប្រព័ន្ធ FinTech & Mobile" : "Production Engineering",
      badgeSub: "JWT • Bakong KHQR • Flutter & KMP",
    },
  ];
  const activeHeroSlide = heroSlides[heroSlide.idx] ?? heroSlides[0];

  return (
    <div className="min-h-screen bg-[#FBFBFA] text-[#1E1E1E]">
      <Navbar
        lang={lang}
        onToggleLang={setLang}
        activeTheme={activeTheme}
        onSelectTheme={handleSelectTheme}
        onOpenCms={() => setCmsOpen(true)}
        onOpenIntake={() => openIntakeWithTopic("")}
        isReadonly={isReadonly}
      />

      <FloatingDock onOpenIntake={() => openIntakeWithTopic("")} />

      {/* Floating Back-to-Top Button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label={lang === "km" ? "ត្រឡប់ទៅខាងលើ" : "Back to top"}
        title={lang === "km" ? "ត្រឡប់ទៅខាងលើ" : "Back to top"}
        className={`fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200/90 bg-white/95 text-zinc-800 shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-theme hover:text-theme focus-visible:outline-none focus-visible:ring-2 active:scale-95 ${
          showBackToTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>

      <main className="overflow-x-clip">
        {/* ================= 1. HERO SECTION ================= */}
        <section id="hero" className="scroll-mt-20 mx-auto max-w-[1180px] px-4 pb-14 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-20 lg:pt-16">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.12fr_0.88fr]">
            {/* Hero Left */}
            <div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-theme shadow-2xs transition hover:border-zinc-300 uppercase"
              >
                <span className="h-2 w-2 rounded-full bg-theme" />
                {t.hero.statusPill}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <h1 className="font-display mt-6 text-4xl font-bold leading-[1.06] tracking-tight text-zinc-950 sm:text-5xl lg:text-[58px]">
                {t.hero.titleLine1}
                <br />
                <span className="text-theme">{t.hero.titleLine2}</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-[17px]">
                {t.hero.subtitle}
              </p>

              {/* CTA Row */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="bg-theme inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-sm transition active:scale-95"
                >
                  {t.hero.exploreBtn}
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => openIntakeWithTopic("")}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 shadow-2xs transition hover:border-zinc-300 hover:bg-zinc-50"
                >
                  {t.hero.talkBtn}
                  <ArrowRight className="h-3.5 w-3.5 text-zinc-500" />
                </button>

                <a
                  href={PROFILE.cvPdfUrl}
                  download="CV_YORN_Somnang_SE.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 shadow-2xs transition hover:border-zinc-300 hover:bg-zinc-50"
                >
                  <Download className="h-4 w-4 text-theme" />
                  {t.hero.downloadCvBtn}
                </a>

                <div className="inline-flex items-center gap-2.5 rounded-2xl border border-zinc-200 bg-white px-4 py-2 shadow-2xs">
                  <span className="bg-theme-soft text-theme flex h-8 w-8 items-center justify-center rounded-full">
                    <Award className="h-4 w-4" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-xs font-bold text-zinc-900">{t.hero.expLabel}</p>
                    <p className="text-[11px] text-zinc-500">{t.hero.expSub}</p>
                  </div>
                </div>
              </div>

              {/* 3 Checkmark Specialty Tags */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-zinc-200/80 pt-6 text-xs font-medium text-zinc-600">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-theme" />
                  {t.hero.tag1}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-theme" />
                  {t.hero.tag2}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-theme" />
                  {t.hero.tag3}
                </span>
              </div>
            </div>

            {/* Hero Right: 3-Style Animated Showcase Slider */}
            <div
              className="relative mx-auto flex w-full max-w-[440px] items-center justify-center pt-14 pb-4"
              onMouseEnter={() => setIsHeroPaused(true)}
              onMouseLeave={() => setIsHeroPaused(false)}
            >
              {/* Top Pagination Dots (3 Styles) */}
              <div className="absolute top-1 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-zinc-200 bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur">
                {[0, 1, 2].map((idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => goHeroSlide(idx)}
                    aria-label={`Hero showcase style ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      heroSlide.idx === idx ? "bg-theme w-6" : "w-1.5 bg-zinc-300 hover:bg-zinc-400"
                    }`}
                  />
                ))}
              </div>

              {/* Top-Right Dynamic Floating Pill */}
              <div className="absolute right-0 top-8 z-30 inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-zinc-800 shadow-md backdrop-blur transition-all duration-300">
                <Star className="h-3.5 w-3.5 fill-theme text-theme" />
                <span>{activeHeroSlide.pill}</span>
              </div>

              {/* Circular Soft Radial Aura Container */}
              <div
                className="relative flex h-[340px] w-[340px] items-end justify-center rounded-full border border-zinc-200/70 sm:h-[400px] sm:w-[400px]"
                style={{
                  background: `radial-gradient(circle at 50% 42%, ${activeTheme.soft} 0%, rgba(251,251,250,0.92) 74%, #FBFBFA 100%)`,
                  boxShadow: `0 22px 60px -16px ${activeTheme.glow}`,
                }}
              >
                <div
                  key={heroSlide.idx}
                  className={
                    heroSlide.dir === "next"
                      ? "animate-hero-slide-next flex w-full items-end justify-center"
                      : "animate-hero-slide-prev flex w-full items-end justify-center"
                  }
                >
                  <div
                    className={`relative z-10 -mb-1 flex items-end justify-center ${activeHeroSlide.boxClass}`}
                    style={{
                      WebkitMaskImage:
                        "linear-gradient(to bottom, #000 0%, #000 76%, transparent 99%)",
                      maskImage:
                        "linear-gradient(to bottom, #000 0%, #000 76%, transparent 99%)",
                    }}
                  >
                    <SmartImage
                      key={activeHeroSlide.src}
                      src={activeHeroSlide.src}
                      alt={activeHeroSlide.alt}
                      width={activeHeroSlide.width}
                      height={activeHeroSlide.height}
                      priority
                      wrapperClassName="relative h-full w-full"
                      shimmerClassName="rounded-full bg-white/50"
                      className="h-full w-full object-contain object-bottom drop-shadow-[0_14px_26px_rgba(15,23,42,0.14)]"
                    />
                  </div>
                </div>

                {/* Prev / Next Slider Arrows */}
                <button
                  type="button"
                  onClick={() => goHeroSlide(heroSlide.idx - 1, "prev")}
                  aria-label="Previous highlight"
                  className="absolute -left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-md transition hover:scale-105 hover:text-zinc-950"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goHeroSlide(heroSlide.idx + 1, "next")}
                  aria-label="Next highlight"
                  className="absolute -right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-md transition hover:scale-105 hover:text-zinc-950"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* Bottom-Left Floating Card (Dynamic per Style) */}
              <div className="absolute -bottom-1 left-2 z-20 flex items-center gap-3 rounded-2xl border border-zinc-200/90 bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur transition-all duration-300 sm:left-0">
                <span className="bg-theme flex h-9 w-9 items-center justify-center rounded-xl text-white">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-zinc-900">
                    {activeHeroSlide.badgeTitle}
                  </p>
                  <p className="text-[11px] text-zinc-500">
                    {activeHeroSlide.badgeSub}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= MARQUEE TICKER ================= */}
        <section
          aria-label="Tech stack ticker"
          className="mx-auto max-w-[1220px] px-4 pb-2 sm:px-6 lg:px-8"
        >
          <div className="group overflow-hidden rounded-2xl bg-[#111315] py-3.5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="animate-marquee flex w-max group-hover:[animation-play-state:paused]">
              {[0, 1].map((half) => (
                <div key={half} aria-hidden={half === 1} className="flex items-center">
                  {MARQUEE_ITEMS.map((item) => (
                    <span
                      key={item}
                      className="flex items-center whitespace-nowrap text-sm font-semibold tracking-wide text-zinc-200"
                    >
                      <span className="px-5">{item}</span>
                      <span className="bg-theme h-1.5 w-1.5 shrink-0 rounded-full" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 2. SERVICES DARK SECTION ================= */}
        <section id="services" className="scroll-mt-20 mx-auto max-w-[1220px] px-4 py-6 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#111315] px-6 py-12 text-white shadow-xl sm:px-10 sm:py-16 lg:px-14">
            {/* Subtle Ambient Radial Glow */}
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-35 blur-3xl"
              style={{ backgroundColor: activeTheme.primary }}
            />

            <ScrollReveal variant="fade-up">
              <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div>
                  <p className="text-theme text-[11px] font-bold tracking-[0.18em] uppercase">
                    {t.services.eyebrow}
                  </p>
                  <h2 className="font-display mt-3 max-w-xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
                    {t.services.title}{" "}
                    <span className="block sm:inline">
                      {t.services.titleEnd.replace(".", "")}
                      <span className="text-theme">.</span>
                    </span>
                  </h2>
                </div>

                <div className="flex max-w-sm items-center gap-4">
                  <p className="text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    {t.services.rightSummary}
                  </p>
                  <a
                    href="#projects"
                    className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 transition hover:bg-white/10 hover:text-white sm:flex"
                    aria-label="Jump to projects"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </ScrollReveal>

            {/* 3 Dark Service Cards */}
            <div className="relative mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {SERVICES.map((svc, idx) => (
                <ScrollReveal key={svc.id} variant="fade-up" delayMs={idx * 100} className="h-full">
                  <button
                    type="button"
                    onClick={() => setActiveService(svc)}
                    className="group flex h-full w-full flex-col justify-between rounded-2xl border border-white/10 bg-[#181A1D] p-7 text-left transition duration-200 hover:-translate-y-1 hover:border-white/20 hover:bg-[#1E2125]"
                  >
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EA580C] text-white shadow-md">
                        {getServiceIcon(svc.iconName)}
                      </div>
                      <h3 className="font-display mt-6 text-xl font-bold text-white">
                        {svc.title[lang]}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        {svc.summary[lang]}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                      <span className="text-xs font-medium text-zinc-400">
                        {svc.deliverablesCount[lang]}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EA580C] text-white transition group-hover:scale-110">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </button>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 3. SELECTED WORK / PROJECTS ================= */}
        <section id="projects" className="scroll-mt-20 mx-auto max-w-[1180px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-theme text-[11px] font-bold tracking-[0.18em] uppercase">
                {t.projects.eyebrow}
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold leading-tight tracking-tight text-zinc-950 sm:text-4xl lg:text-[42px]">
                {t.projects.title}
                <br />
                {t.projects.titleEnd.replace(".", "")}
                <span className="text-theme">.</span>
              </h2>
            </div>

            {/* Category Filter Pill Bar */}
            <div className="flex max-w-full flex-wrap gap-1.5 rounded-2xl border border-zinc-200/90 bg-zinc-100/80 p-1.5">
              {PROJECT_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-theme text-white shadow-xs"
                        : "text-zinc-600 hover:bg-white/70 hover:text-zinc-900"
                    }`}
                  >
                    {cat.label[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3-Column Project Cards Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => {
              const isLiked = Boolean(likedIds[project.id]);
              const likesCount = project.initialLikes + (isLiked ? 1 : 0);

              return (
                <ScrollReveal
                  key={project.id}
                  variant="fade-up"
                  delayMs={(idx % 3) * 90}
                  className="h-full"
                >
                  <article
                    onClick={() => setActiveProject(project)}
                    className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white transition duration-200 hover:-translate-y-1 hover:shadow-xl"
                  >
                  {/* Top Badge Bar (Cleanly separated so 16:10 screenshots display unobstructed) */}
                  <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-zinc-100 bg-zinc-50/90 px-4 py-2.5">
                    <span className="rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 text-[11px] font-bold text-zinc-900">
                      {project.category}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {project.featured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#EA580C] px-2.5 py-0.5 text-[10.5px] font-bold text-white">
                          <Star className="h-2.5 w-2.5 fill-white" />
                          {t.projects.featured}
                        </span>
                      )}
                      <span className="rounded-full border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[10.5px] font-bold text-zinc-800">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  {/* Full 16:10 Screenshot / Blueprint Preview */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-100">
                    <SmartImage
                      key={project.images[0].src}
                      src={project.images[0].src}
                      alt={project.title[lang]}
                      width={800}
                      height={500}
                      wrapperClassName="relative h-full w-full"
                      shimmerClassName="bg-zinc-200/80"
                      className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                        <span className="min-w-0 truncate font-medium">
                          {project.clientOrScope[lang]}
                        </span>
                        <div
                          className="flex shrink-0 items-center gap-3 font-mono text-[11px]"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span className="inline-flex items-center gap-1 text-zinc-500">
                            <Eye className="h-3.5 w-3.5" />
                            {project.initialViews}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleToggleLike(project.id)}
                            aria-label="Like project"
                            className={`inline-flex items-center gap-1 transition ${
                              isLiked ? "font-bold text-rose-500" : "text-zinc-500 hover:text-rose-500"
                            }`}
                          >
                            <Heart className={`h-3.5 w-3.5 ${isLiked ? "fill-rose-500" : ""}`} />
                            {likesCount}
                          </button>
                        </div>
                      </div>

                      <h3 className="font-display mt-2.5 text-lg font-bold leading-snug text-zinc-950 group-hover:text-theme transition-colors">
                        {project.title[lang]}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-600 sm:text-[13px]">
                        {project.shortDesc[lang]}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-zinc-100 pt-3.5">
                      {project.deliverables.slice(0, 3).map((d, i) => (
                        <span
                          key={i}
                          className="rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-zinc-700"
                        >
                          {d[lang]}
                        </span>
                      ))}
                    </div>
                  </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* ================= 4. EXPERIENCE & TECH STACK ================= */}
        <section
          id="experience"
          className="scroll-mt-20 border-y border-zinc-200/80 bg-zinc-50/75 py-14 sm:py-20"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
            <ScrollReveal variant="fade-up">
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-theme text-[11px] font-bold tracking-[0.18em] uppercase">
                  {t.experience.eyebrow}
                </p>
                <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
                  {t.experience.title} {t.experience.titleEnd.replace(".", "")}
                  <span className="text-theme">.</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                  {t.experience.subtitle}
                </p>
              </div>
            </ScrollReveal>

            {/* 3 Elevated Experience Cards */}
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {EXPERIENCES.map((exp, idx) => (
                <ScrollReveal key={exp.id} variant="fade-up" delayMs={idx * 100} className="h-full">
                  <div className="flex h-full flex-col items-center rounded-2xl border border-zinc-200/80 bg-white p-6 text-center shadow-2xs transition hover:shadow-md">
                    <div className="font-display flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900 text-sm font-bold tracking-wider text-white">
                      {exp.badge}
                    </div>
                    <h3 className="font-display mt-4 text-base font-bold text-zinc-950">
                      {exp.organization[lang]}
                    </h3>
                    <p className="text-theme mt-0.5 text-xs font-semibold">
                      {exp.role[lang]} • {exp.period}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-zinc-600">
                      {exp.summary[lang]}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Technical Stack Matrix */}
            <ScrollReveal variant="scale-in" delayMs={120} className="mt-10">
              <div className="rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-2xs">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-zinc-500 uppercase">
                  <Code2 className="h-4 w-4 text-theme" />
                  {t.experience.stackHeading}
                </div>
                <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
                  {TECH_STACK_GROUPS.map((group) => (
                    <div key={group.group.en} className="space-y-2.5">
                      <p className="flex items-center gap-1.5 text-xs font-bold text-zinc-900">
                        <Cpu className="h-3.5 w-3.5 text-theme" />
                        {group.group[lang]}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Claude Academy completion badges */}
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            <ScrollReveal variant="fade-up" delayMs={160} className="h-full">
              <div className="flex h-full flex-col items-center gap-5 rounded-2xl border border-zinc-200/80 bg-white p-6 text-center shadow-2xs">
                <a
                  href="https://www.hackerrank.com/certificates/6e13b2992ec4"
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 overflow-hidden rounded-xl border border-zinc-200"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/hackerrank-sql-basic-certificate.png"
                    alt="SQL (Basic) certificate from HackerRank"
                    className="h-auto w-56 sm:w-64"
                    loading="lazy"
                  />
                </a>
                <div className="text-center">
                  <p className="flex items-center justify-center gap-2 text-xs font-bold tracking-wider text-zinc-500 uppercase">
                    <Award className="h-4 w-4 text-theme" />
                    {t.experience.badgeHeading}
                  </p>
                  <h3 className="font-display mt-2 text-lg font-bold text-zinc-950">
                    {t.experience.badge4Title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-600">{t.experience.badge4Sub}</p>
                  <a
                    href="https://www.hackerrank.com/certificates/6e13b2992ec4"
                    target="_blank"
                    rel="noreferrer"
                    className="text-theme mt-3 inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                  >
                    {t.experience.badgeVerify}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delayMs={200} className="h-full">
              <div className="flex h-full flex-col items-center gap-5 rounded-2xl border border-zinc-200/80 bg-white p-6 text-center shadow-2xs">
                <a
                  href="https://www.hackerrank.com/certificates/d6ba9cf050ab"
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 overflow-hidden rounded-xl border border-zinc-200"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/hackerrank-frontend-react-certificate.png"
                    alt="Frontend Developer (React) certificate from HackerRank"
                    className="h-auto w-56 sm:w-64"
                    loading="lazy"
                  />
                </a>
                <div className="text-center">
                  <p className="flex items-center justify-center gap-2 text-xs font-bold tracking-wider text-zinc-500 uppercase">
                    <Award className="h-4 w-4 text-theme" />
                    {t.experience.badgeHeading}
                  </p>
                  <h3 className="font-display mt-2 text-lg font-bold text-zinc-950">
                    {t.experience.badge5Title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-600">{t.experience.badge5Sub}</p>
                  <a
                    href="https://www.hackerrank.com/certificates/d6ba9cf050ab"
                    target="_blank"
                    rel="noreferrer"
                    className="text-theme mt-3 inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                  >
                    {t.experience.badgeVerify}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delayMs={240} className="h-full">
              <div className="flex h-full flex-col items-center gap-5 rounded-2xl border border-zinc-200/80 bg-white p-6 text-center shadow-2xs">
                <div className="shrink-0 overflow-hidden rounded-xl border border-zinc-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/cisco-cybersecurity-certificate.png"
                    alt="Introduction to Cybersecurity certificate from Cisco Networking Academy"
                    className="h-auto w-56 sm:w-64"
                    loading="lazy"
                  />
                </div>
                <div className="text-center">
                  <p className="flex items-center justify-center gap-2 text-xs font-bold tracking-wider text-zinc-500 uppercase">
                    <Award className="h-4 w-4 text-theme" />
                    {t.experience.badgeHeading}
                  </p>
                  <h3 className="font-display mt-2 text-lg font-bold text-zinc-950">
                    {t.experience.badge6Title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-600">{t.experience.badge6Sub}</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delayMs={280} className="h-full">
              <div className="flex h-full flex-col items-center gap-5 rounded-2xl border border-zinc-200/80 bg-white p-6 text-center shadow-2xs">
                <a
                  href="https://academy.claude.com/verify/6b72302262756c8b73dfcb2441840e86"
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 overflow-hidden rounded-xl border border-zinc-200"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/claude-code-101-badge.png"
                    alt="Claude Code 101 course completion badge from Claude Academy"
                    className="h-auto w-56 sm:w-64"
                    loading="lazy"
                  />
                </a>
                <div className="text-center">
                  <p className="flex items-center justify-center gap-2 text-xs font-bold tracking-wider text-zinc-500 uppercase">
                    <Award className="h-4 w-4 text-theme" />
                    {t.experience.badgeHeading}
                  </p>
                  <h3 className="font-display mt-2 text-lg font-bold text-zinc-950">
                    {t.experience.badgeTitle}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-600">{t.experience.badgeSub}</p>
                  <a
                    href="https://academy.claude.com/verify/6b72302262756c8b73dfcb2441840e86"
                    target="_blank"
                    rel="noreferrer"
                    className="text-theme mt-3 inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                  >
                    {t.experience.badgeVerify}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delayMs={320} className="h-full">
              <div className="flex h-full flex-col items-center gap-5 rounded-2xl border border-zinc-200/80 bg-white p-6 text-center shadow-2xs">
                <a
                  href="https://academy.claude.com/verify/9205d2dd1e1fed817d47377dc5fb1d5a"
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 overflow-hidden rounded-xl border border-zinc-200"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/claude-code-in-action-badge.png"
                    alt="Claude Code in Action course completion badge from Claude Academy"
                    className="h-auto w-56 sm:w-64"
                    loading="lazy"
                  />
                </a>
                <div className="text-center">
                  <p className="flex items-center justify-center gap-2 text-xs font-bold tracking-wider text-zinc-500 uppercase">
                    <Award className="h-4 w-4 text-theme" />
                    {t.experience.badgeHeading}
                  </p>
                  <h3 className="font-display mt-2 text-lg font-bold text-zinc-950">
                    {t.experience.badge2Title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-600">{t.experience.badgeSub}</p>
                  <a
                    href="https://academy.claude.com/verify/9205d2dd1e1fed817d47377dc5fb1d5a"
                    target="_blank"
                    rel="noreferrer"
                    className="text-theme mt-3 inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                  >
                    {t.experience.badgeVerify}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delayMs={360} className="h-full">
              <div className="flex h-full flex-col items-center gap-5 rounded-2xl border border-zinc-200/80 bg-white p-6 text-center shadow-2xs">
                <a
                  href="https://www.credly.com/badges/c53a22ef-704b-4483-8ccf-460b838cf601"
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 overflow-hidden rounded-xl border border-zinc-200"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/cisco-python-essentials-badge.png"
                    alt="Python Essentials 1 certificate from Cisco Networking Academy"
                    className="h-auto w-56 sm:w-64"
                    loading="lazy"
                  />
                </a>
                <div className="text-center">
                  <p className="flex items-center justify-center gap-2 text-xs font-bold tracking-wider text-zinc-500 uppercase">
                    <Award className="h-4 w-4 text-theme" />
                    {t.experience.badgeHeading}
                  </p>
                  <h3 className="font-display mt-2 text-lg font-bold text-zinc-950">
                    {t.experience.badge3Title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-600">{t.experience.badge3Sub}</p>
                  <a
                    href="https://www.credly.com/badges/c53a22ef-704b-4483-8ccf-460b838cf601"
                    target="_blank"
                    rel="noreferrer"
                    className="text-theme mt-3 inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                  >
                    {t.experience.badgeVerify}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ================= 5. ABOUT / BIO, METRICS & CV ================= */}
        <section id="about" className="scroll-mt-20 mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <ScrollReveal variant="fade-up">
            <div className="mb-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[0.95fr_1.35fr] lg:gap-12">
              <div>
                <p className="text-theme text-[11px] font-bold tracking-[0.18em] uppercase">
                  {t.about.eyebrow}
                </p>
                <h2 className="font-display mt-2 text-3xl font-bold leading-tight tracking-tight text-zinc-950 sm:text-4xl">
                  {t.about.title}{" "}
                  <span className="text-theme">{t.about.titleEnd}</span>
                </h2>
              </div>

              <div>
                <p className="text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
                  {t.about.bio}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {t.about.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 shadow-2xs"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-theme" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="scale-in" delayMs={80}>
            <div className="bg-theme-soft border-theme-soft rounded-3xl border p-6 sm:p-10">
              <div className="grid grid-cols-1 gap-6 divide-y divide-zinc-900/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
                {t.about.stats.map((stat, idx) => {
                  const icons = [
                    <Layers key="layers" className="h-4 w-4 text-theme" />,
                    <Globe key="globe" className="h-4 w-4 text-theme" />,
                    <QrCode key="qr" className="h-4 w-4 text-theme" />,
                    <ShieldCheck key="shield" className="h-4 w-4 text-theme" />,
                  ];
                  return (
                    <div
                      key={idx}
                      className="flex flex-col items-center pt-4 text-center first:pt-0 sm:pt-0 lg:px-4"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white bg-white shadow-xs">
                        {icons[idx]}
                      </span>
                      <span className="font-display mt-3 text-3xl font-bold tracking-tight text-zinc-950">
                        {stat.value}
                      </span>
                      <span className="mt-1 text-xs font-bold text-zinc-900">
                        {stat.label}
                      </span>
                      <span className="mt-0.5 text-[11px] text-zinc-500">
                        {stat.sub}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Bottom CV Bar */}
              <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-zinc-900/10 pt-6 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white bg-white shadow-xs">
                    <FileText className="h-5 w-5 text-theme" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-zinc-950">{t.about.cvFileName}</p>
                    <p className="text-xs text-zinc-600">{t.about.cvSub}</p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                  <a
                    href={PROFILE.cvPdfUrl}
                    download="CV_YORN_Somnang_SE.pdf"
                    className="bg-theme inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition active:scale-95"
                  >
                    <Download className="h-4 w-4" />
                    {t.about.downloadPdfBtn}
                  </a>
                  <button
                    type="button"
                    onClick={() => setCvOpen(true)}
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-300/90 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-800 shadow-2xs transition hover:bg-zinc-50 active:scale-95"
                  >
                    <FileText className="h-4 w-4 text-theme" />
                    {t.about.cvBtn}
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* ================= 6. CTA GRADIENT BANNER ================= */}
        <section id="cta" className="scroll-mt-20 mx-auto max-w-[1180px] px-4 py-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="scale-in">
            <div className="cta-gradient-card relative overflow-hidden rounded-3xl px-6 py-10 text-white shadow-lg sm:px-12 sm:py-14">
              <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <p className="text-[11px] font-bold tracking-[0.18em] text-white/85 uppercase">
                    {t.cta.eyebrow}
                  </p>
                  <h2 className="font-display mt-2 text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                    {t.cta.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-white/90">{t.cta.sub}</p>
                </div>

                <div className="flex shrink-0 flex-col items-start gap-2 lg:items-end">
                  <button
                    type="button"
                    onClick={() => openIntakeWithTopic("")}
                    className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3.5 text-xs font-bold text-white shadow-lg transition hover:bg-zinc-900 active:scale-95"
                  >
                    {t.cta.btn}
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <span className="text-[11px] font-medium text-white/85">
                    {t.cta.replyNote}
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* ================= 7. CONTACT & INQUIRIES ================= */}
        <section id="contact" className="scroll-mt-20 mx-auto max-w-[1180px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            {/* Left Info */}
            <div>
              <p className="text-theme text-[11px] font-bold tracking-[0.18em] uppercase">
                {t.contact.eyebrow}
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold leading-tight tracking-tight text-zinc-950 sm:text-4xl">
                {t.contact.title}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600">
                {t.contact.sub}
              </p>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-2xs transition hover:border-zinc-300 hover:shadow-sm"
                >
                  <span className="bg-theme-soft text-theme flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-zinc-500">
                      {t.contact.emailLabel}
                    </p>
                    <p className="truncate text-sm font-bold text-zinc-950">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-2xs transition hover:border-zinc-300 hover:shadow-sm"
                >
                  <span className="bg-theme-soft text-theme flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-zinc-500">
                      {t.contact.phoneLabel}
                    </p>
                    <p className="truncate text-sm font-bold text-zinc-950">
                      {PROFILE.phone}
                    </p>
                  </div>
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-600">
                <a
                  href={PROFILE.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold hover:text-zinc-950"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-theme" />
                  Telegram: {PROFILE.telegramHandle}
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium hover:text-zinc-950"
                >
                  <GitHubIcon className="h-3.5 w-3.5 text-theme" />
                  {t.contact.githubLabel}: {PROFILE.handle}
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-zinc-400" />
                  {lang === "km" ? PROFILE.hoursKm : PROFILE.hoursEn}
                </span>
              </div>
            </div>

            {/* Right Dark Intake Card */}
            <div className="rounded-3xl bg-[#111315] p-7 text-white shadow-xl sm:p-8">
              <p className="text-theme text-[11px] font-bold tracking-[0.18em] uppercase">
                {t.contact.fastTrackEyebrow}
              </p>
              <h3 className="font-display mt-2 text-2xl font-bold text-white">
                {t.contact.fastTrackTitle}
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                {t.contact.fastTrackDesc}
              </p>

              <button
                type="button"
                onClick={() => openIntakeWithTopic("")}
                className="bg-theme mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-xs font-bold text-white shadow-md transition active:scale-95"
              >
                <MessageSquare className="h-4 w-4" />
                {t.contact.fastTrackBtn}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* ================= 8. DARK FOOTER ================= */}
      <footer className="no-print bg-[#0E1012] text-zinc-300">
        <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_0.8fr_1fr]">
            <div>
              <a
                href="#hero"
                className="font-display text-2xl font-bold tracking-tight text-white"
              >
                {PROFILE.brandFirst}{" "}
                <span className="font-semibold text-zinc-200">{PROFILE.brandLast}</span>
                <span className="text-theme">.</span>
              </a>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-zinc-400 sm:text-sm">
                {t.footer.bio}
              </p>

              {/* Social Squares */}
              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  title="GitHub"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition hover:bg-white/10 hover:text-white"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  title={`Telegram ${PROFILE.telegramHandle}`}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition hover:bg-white/10 hover:text-white"
                >
                  <MessageSquare className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.liveStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  title="Live Storefront"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition hover:bg-white/10 hover:text-white"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.akuruhiRepoUrl}
                  target="_blank"
                  rel="noreferrer"
                  title="Akuruhi Shop Repo"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition hover:bg-white/10 hover:text-white"
                >
                  <Code2 className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.backendRepoUrl}
                  target="_blank"
                  rel="noreferrer"
                  title="Laravel API Repo"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition hover:bg-white/10 hover:text-white"
                >
                  <Database className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  title="Email"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition hover:bg-white/10 hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  title="Call"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition hover:bg-white/10 hover:text-white"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div>
              <p className="text-[11px] font-bold tracking-[0.16em] text-zinc-500 uppercase">
                {t.footer.quickLinksTitle}
              </p>
              <ul className="mt-4 space-y-2.5 text-xs">
                <li>
                  <a href="#hero" className="hover:text-white">
                    {t.nav.home}
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white">
                    {t.nav.services}
                  </a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-white">
                    {t.nav.work}
                  </a>
                </li>
                <li>
                  <a href="#experience" className="hover:text-white">
                    {t.nav.experience}
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white">
                    {t.nav.contact}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setCvOpen(true)}
                    className="text-theme inline-flex items-center gap-1 font-semibold hover:underline"
                  >
                    {t.footer.viewCv}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-bold tracking-[0.16em] text-zinc-500 uppercase">
                {t.footer.inquiriesTitle}
              </p>
              <ul className="mt-4 space-y-3 text-xs">
                <li className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-theme" />
                  <a href={`mailto:${PROFILE.email}`} className="font-semibold text-white hover:underline">
                    {PROFILE.email}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-theme" />
                  <span className="font-semibold text-white">{PROFILE.phone}</span>
                </li>
                <li className="flex items-center gap-2">
                  <MessageSquare className="h-3.5 w-3.5 text-theme" />
                  <a
                    href={PROFILE.telegramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-white hover:underline"
                  >
                    Telegram: {PROFILE.telegramHandle}
                  </a>
                </li>
                <li className="flex items-center gap-2 text-zinc-400">
                  <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                  <span>{lang === "km" ? PROFILE.locationKm : PROFILE.locationEn}</span>
                </li>
                <li className="flex items-center gap-2 text-zinc-400">
                  <Clock className="h-3.5 w-3.5 text-zinc-500" />
                  <span>{lang === "km" ? PROFILE.hoursKm : PROFILE.hoursEn}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-500">
            <p>{t.footer.copyright}</p>
            <p className="flex items-center gap-1.5">
              <span>{t.footer.powered}</span>
              <span>•</span>
              <button
                type="button"
                onClick={() => setCmsOpen(true)}
                className="text-theme font-semibold hover:underline"
              >
                {t.footer.adminDash}
              </button>
            </p>
          </div>
        </div>
      </footer>

      {/* ================= MODALS ================= */}
      <ServiceModal
        service={activeService}
        lang={lang}
        onClose={() => setActiveService(null)}
        onRequestBrief={(title) => openIntakeWithTopic(title)}
      />

      <ProjectCaseStudyModal
        key={`project-${activeProject?.id ?? "closed"}`}
        project={activeProject}
        lang={lang}
        isLiked={activeProject ? Boolean(likedIds[activeProject.id]) : false}
        likeCount={
          activeProject
            ? activeProject.initialLikes + (likedIds[activeProject.id] ? 1 : 0)
            : 0
        }
        onToggleLike={handleToggleLike}
        onClose={() => setActiveProject(null)}
        onCommissionSimilar={(title) => openIntakeWithTopic(title)}
      />

      <IntakeModal
        key={`intake-${intakePrefill || (intakeOpen ? "open" : "closed")}`}
        open={intakeOpen}
        lang={lang}
        prefillTopic={intakePrefill}
        onClose={() => setIntakeOpen(false)}
        onSubmitInquiry={handleAddInquiry}
      />

      <CvModal open={cvOpen} lang={lang} onClose={() => setCvOpen(false)} />

      <CmsModal
        open={cmsOpen}
        lang={lang}
        inquiries={inquiries}
        onClose={() => setCmsOpen(false)}
      />
    </div>
  );
}
