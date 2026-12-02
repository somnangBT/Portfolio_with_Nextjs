"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Globe,
  Palette,
  FileText,
  Share2,
  Check,
  Lock,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";
import { COPY, Lang, PROFILE, THEME_PRESETS, ThemePreset } from "@/data/portfolioData";

interface NavbarProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
  activeTheme: ThemePreset;
  onSelectTheme: (preset: ThemePreset) => void;
  onOpenCv: () => void;
  onOpenCms: () => void;
  onOpenIntake: () => void;
  isReadonly: boolean;
}

export default function Navbar({
  lang,
  onToggleLang,
  activeTheme,
  onSelectTheme,
  onOpenCv,
  onOpenCms,
  onOpenIntake,
  isReadonly,
}: NavbarProps) {
  const t = COPY[lang].nav;
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");
  const themeDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sectionIds = ["hero", "services", "projects", "experience", "about", "contact"];
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollPct(pct);

      let current = "hero";
      const offset = scrollTop + 140;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const rafId = window.requestAnimationFrame(updateScroll);
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateScroll);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        themeDropdownRef.current &&
        !themeDropdownRef.current.contains(e.target as Node)
      ) {
        setThemeMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCopyShareLink = async () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("readonly", "true");
      await navigator.clipboard.writeText(url.toString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const navItems = [
    { href: "#hero", label: t.home },
    { href: "#services", label: t.services },
    { href: "#projects", label: t.work },
    { href: "#experience", label: t.experience },
    { href: "#about", label: t.about },
    { href: "#contact", label: t.contact },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-zinc-200/75 bg-[#FBFBFA]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1260px] items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <a
          href="#hero"
          className="font-display shrink-0 whitespace-nowrap text-xl font-bold tracking-tight text-zinc-900"
        >
          {PROFILE.brandFirst}{" "}
          <span className="font-semibold text-zinc-800">{PROFILE.brandLast}</span>
          <span className="text-theme">.</span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-3.5 lg:flex xl:gap-5">
          {navItems.map((item) => {
            const id = item.href.slice(1);
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap py-1 text-[13px] transition-colors ${
                  isActive
                    ? "text-theme font-bold"
                    : "font-medium text-zinc-600 hover:text-zinc-950"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="bg-theme absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Utility Controls */}
        <div className="hidden shrink-0 items-center gap-1.5 md:flex xl:gap-2">
          {isReadonly && (
            <span className="hidden items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 xl:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {t.readonlyBadge}
            </span>
          )}

          {/* Language Switcher EN / ខ្មែរ */}
          <div className="inline-flex items-center rounded-full border border-zinc-200 bg-white p-0.5 text-xs shadow-xs">
            <Globe className="ml-2 mr-1 h-3.5 w-3.5 text-zinc-500" />
            <button
              type="button"
              onClick={() => onToggleLang("en")}
              className={`rounded-full px-2.5 py-1 font-semibold transition-colors ${
                lang === "en"
                  ? "bg-zinc-900 text-white"
                  : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              EN
            </button>
            <span className="px-0.5 text-zinc-300">/</span>
            <button
              type="button"
              onClick={() => onToggleLang("km")}
              className={`rounded-full px-2.5 py-1 font-semibold transition-colors ${
                lang === "km"
                  ? "bg-zinc-900 text-white"
                  : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              ខ្មែរ
            </button>
          </div>

          {/* 8-Color Theme Dropdown */}
          <div className="relative" ref={themeDropdownRef}>
            <button
              type="button"
              onClick={() => setThemeMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-800 shadow-xs transition hover:border-zinc-300"
              aria-label="Choose accent color scheme"
            >
              <span
                className="h-3 w-3 rounded-full border border-black/10"
                style={{ backgroundColor: activeTheme.primary }}
              />
              <span className="hidden xl:inline">{activeTheme.name}</span>
              <Palette className="h-3.5 w-3.5 text-zinc-500" />
            </button>

            {themeMenuOpen && (
              <div className="absolute right-0 mt-2 w-52 rounded-2xl border border-zinc-200 bg-white p-2 shadow-xl">
                <p className="px-2.5 py-1.5 text-[10px] font-bold tracking-wider text-zinc-400 uppercase">
                  Accent Color Scheme
                </p>
                <div className="space-y-0.5">
                  {THEME_PRESETS.map((preset) => {
                    const selected = preset.id === activeTheme.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          onSelectTheme(preset);
                          setThemeMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium transition ${
                          selected
                            ? "bg-zinc-100 font-semibold text-zinc-900"
                            : "text-zinc-700 hover:bg-zinc-50"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-black/10"
                            style={{ backgroundColor: preset.primary }}
                          />
                          {preset.name}
                        </span>
                        {selected && <Check className="h-3.5 w-3.5 text-theme" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* CV Button */}
          <button
            type="button"
            onClick={onOpenCv}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 shadow-xs transition hover:border-zinc-300 hover:bg-zinc-50"
          >
            <FileText className="h-3.5 w-3.5 text-theme" />
            {t.cv}
          </button>

          {/* Share View-Only Link Button */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={handleCopyShareLink}
              title={t.shareTooltip}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition ${
                copied
                  ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                  : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50"
              }`}
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
            </button>
            {copied && (
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-zinc-900 px-2 py-0.5 text-[11px] font-semibold text-white shadow-md">
                {t.copied}
              </span>
            )}
          </div>

          {/* Dev CMS Button */}
          <button
            type="button"
            onClick={onOpenCms}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 shadow-xs transition hover:border-zinc-300 hover:bg-zinc-50"
          >
            <Lock className="h-3.5 w-3.5 text-zinc-500" />
            <span className="hidden xl:inline">{t.cms}</span>
          </button>

          {/* Primary CTA */}
          <button
            type="button"
            onClick={onOpenIntake}
            className="bg-theme inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition active:scale-95"
          >
            {t.letsTalk}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => onToggleLang(lang === "en" ? "km" : "en")}
            className="rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-xs font-semibold text-zinc-800"
          >
            {lang === "en" ? "ខ្មែរ" : "EN"}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-800"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-zinc-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2 border-t border-zinc-100 pt-3">
            {THEME_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSelectTheme(preset)}
                className={`h-6 w-6 rounded-full border ${
                  preset.id === activeTheme.id ? "ring-2 ring-zinc-900 ring-offset-1" : "border-black/15"
                }`}
                style={{ backgroundColor: preset.primary }}
                title={preset.name}
              />
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCv();
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 px-3 py-2 text-xs font-semibold text-zinc-800"
            >
              <FileText className="h-3.5 w-3.5 text-theme" />
              {t.cv}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenIntake();
              }}
              className="bg-theme inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-white"
            >
              {t.letsTalk}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Top Reading Scroll Progress Bar */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent">
        <div
          className="bg-theme h-full transition-[width] duration-150 ease-out"
          style={{ width: `${scrollPct}%` }}
        />
      </div>
    </header>
  );
}
