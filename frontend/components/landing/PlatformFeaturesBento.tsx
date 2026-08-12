"use client";

import { Brain, TableProperties, Compass, Headset, MessageCircle, Phone } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_E164,
  CONTACT_WHATSAPP_URL,
} from "@/components/FAQAndFooter";

const features = [
  {
    icon: Brain,
    title: "AI Rank Prediction",
    description:
      "Enter your NEET score and get your predicted All-India Rank powered by our ML model trained on real NTA exam data from 2022–2025.",
    color: "emerald" as const,
    span: "wide" as const,
  },
  {
    icon: TableProperties,
    title: "College Predictor",
    description:
      "Filter 700+ medical colleges by category, quota, and state. See closing ranks, fees, and your personalised Dream / Target / Safe chances.",
    color: "cyan" as const,
    span: "single" as const,
  },
  {
    icon: Compass,
    title: "Counseling Assistant",
    description:
      "Round-wise seat predictions for AIQ and state quotas — drag, reorder, and export your choice list for MCC counseling portals.",
    color: "violet" as const,
    span: "single" as const,
  },
];

const iconTone = {
  emerald: "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  cyan: "border-cyan-500/20 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  violet: "border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-violet-400",
} as const;

function RankMockVisual() {
  return (
    <div
      aria-hidden
      className="relative mt-8 overflow-hidden rounded-2xl border border-slate-200/70 bg-gradient-to-br from-white/80 via-emerald-50/40 to-cyan-50/30 p-4 dark:border-white/[0.08] dark:from-white/[0.06] dark:via-emerald-500/[0.06] dark:to-cyan-500/[0.04]"
    >
      <div className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full bg-emerald-400/20 blur-3xl dark:bg-emerald-400/25" />
      <div className="pointer-events-none absolute -bottom-10 left-8 h-28 w-28 rounded-full bg-cyan-400/15 blur-2xl dark:bg-cyan-400/20" />

      <div className="relative mb-4 flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
          Live Prediction
        </span>
        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
          High confidence
        </span>
      </div>

      <div className="relative grid gap-3 sm:grid-cols-[1fr_1.1fr]">
        <div className="rounded-xl border border-slate-200/70 bg-white/70 px-3.5 py-3 dark:border-white/[0.07] dark:bg-white/[0.04]">
          <p className="mb-1 text-[9px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Score
          </p>
          <p className="text-2xl font-black tabular-nums text-slate-900 dark:text-white">648</p>
        </div>
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.08] px-3.5 py-3 dark:border-emerald-500/25 dark:bg-emerald-500/10">
          <p className="mb-1 text-[9px] font-bold uppercase tracking-widest text-emerald-600/80 dark:text-emerald-400/70">
            Predicted AIR
          </p>
          <p className="bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-2xl font-black tabular-nums text-transparent dark:from-emerald-400 dark:to-cyan-400">
            #2,140
          </p>
        </div>
      </div>

      <div className="relative mt-3 flex gap-2">
        {["Dream", "Target", "Safe"].map((tier, i) => (
          <div
            key={tier}
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10"
          >
            <div
              className={`h-full rounded-full ${
                i === 0
                  ? "w-[42%] bg-rose-400/80"
                  : i === 1
                    ? "w-[68%] bg-sky-400/80"
                    : "w-[88%] bg-emerald-400/80"
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function ExpertCounsellingCard() {
  return (
    <div className="md:col-span-2">
      <SpotlightCard className="h-full p-8 sm:p-10">
        <div className="relative mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 shadow-[0_0_24px_rgba(16,185,129,0.25)] dark:shadow-[0_0_28px_rgba(16,185,129,0.35)]">
          <Headset className="h-6 w-6 text-emerald-600 dark:text-emerald-400" strokeWidth={1.5} />
        </div>

        <h3 className="mb-2 text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
          Expert Counselling
        </h3>
        <p className="max-w-2xl text-[15px] leading-relaxed text-slate-500 dark:text-slate-400">
          Speak directly with a Medical Safar expert about your rank, budget, and college shortlist —
          no bots, no waiting queues. Get step-by-step guidance through the entire admission process.
        </p>

        <div className="mt-6 flex flex-wrap gap-4">
          <a
            href={CONTACT_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 font-medium text-white transition-all hover:scale-105 hover:bg-emerald-600 active:scale-95"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Us
          </a>
          <a
            href={`tel:${CONTACT_PHONE_E164}`}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-slate-900/[0.04] px-5 py-2.5 font-medium text-slate-800 transition-all hover:scale-105 hover:bg-slate-900/[0.08] active:scale-95 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
          >
            <Phone className="h-4 w-4" />
            Call {CONTACT_PHONE_DISPLAY}
          </a>
        </div>
      </SpotlightCard>
    </div>
  );
}

export default function PlatformFeaturesBento() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:auto-rows-fr">
      {features.map(({ icon: Icon, title, description, color, span }) => {
        const isWide = span === "wide";
        return (
          <div key={title} className={isWide ? "md:col-span-2" : "md:col-span-1"}>
            <SpotlightCard className={`h-full ${isWide ? "p-8 sm:p-10" : "p-8"}`}>
              <div
                className={`mb-5 inline-flex items-center justify-center rounded-xl border ${iconTone[color]} ${
                  isWide ? "h-12 w-12" : "h-10 w-10"
                }`}
              >
                <Icon className={isWide ? "h-6 w-6" : "h-5 w-5"} strokeWidth={1.5} />
              </div>

              <h3
                className={`mb-2 font-semibold text-slate-900 dark:text-white ${
                  isWide ? "text-xl tracking-tight sm:text-2xl" : "text-sm"
                }`}
              >
                {title}
              </h3>
              <p
                className={`leading-relaxed text-slate-500 dark:text-slate-400 ${
                  isWide ? "max-w-xl text-[15px]" : "text-sm"
                }`}
              >
                {description}
              </p>

              {isWide ? <RankMockVisual /> : null}
            </SpotlightCard>
          </div>
        );
      })}

      <ExpertCounsellingCard />
    </div>
  );
}
