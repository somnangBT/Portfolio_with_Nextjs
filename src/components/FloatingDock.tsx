"use client";

import React from "react";
import { Mail, Phone, Send, MessageCircle } from "lucide-react";
import { GitHubIcon } from "@/components/Icons";
import { PROFILE } from "@/data/portfolioData";

interface FloatingDockProps {
  onOpenIntake: () => void;
}

export default function FloatingDock({ onOpenIntake }: FloatingDockProps) {
  return (
    <aside
      aria-label="Quick contact shortcuts"
      className="no-print fixed left-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-full border border-zinc-200/90 bg-white/95 p-1.5 shadow-lg shadow-zinc-900/5 backdrop-blur-md xl:flex 2xl:left-5 2xl:p-2 2xl:gap-2.5"
    >
      {/* Live Availability Indicator */}
      <div
        className="flex h-6 w-6 items-center justify-center"
        title="Open to Software Engineering opportunities"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
        </span>
      </div>

      <a
        href={`mailto:${PROFILE.email}`}
        title={`Email: ${PROFILE.email}`}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-50 text-rose-600 transition hover:scale-105 hover:bg-rose-100"
      >
        <Mail className="h-4 w-4" />
      </a>

      <a
        href={PROFILE.githubUrl}
        target="_blank"
        rel="noreferrer"
        title={`GitHub: ${PROFILE.handle}`}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition hover:scale-105 hover:bg-blue-100"
      >
        <GitHubIcon className="h-4 w-4" />
      </a>

      <a
        href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
        title={`Phone: ${PROFILE.phone}`}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 transition hover:scale-105 hover:bg-emerald-100"
      >
        <Phone className="h-4 w-4" />
      </a>

      <a
        href={PROFILE.telegramUrl}
        target="_blank"
        rel="noreferrer"
        title={`Telegram: ${PROFILE.telegramHandle}`}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-50 text-sky-600 transition hover:scale-105 hover:bg-sky-100"
      >
        <MessageCircle className="h-4 w-4" />
      </a>

      <button
        type="button"
        onClick={onOpenIntake}
        title="Send Project / Hiring Inquiry"
        className="bg-theme flex h-9 w-9 items-center justify-center rounded-full text-white shadow-sm transition hover:scale-105"
      >
        <Send className="h-4 w-4" />
      </button>
    </aside>
  );
}
