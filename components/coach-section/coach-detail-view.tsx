"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  ChampionIcon,
  CheckmarkCircle02Icon,
  Certificate01Icon,
  Time02Icon,
  Calendar03Icon,
  Dumbbell01Icon,
} from "@hugeicons/core-free-icons";
import { Coach } from "./coaches";

interface CoachDetailViewProps {
  coach: Coach;
}

export default function CoachDetailView({ coach }: CoachDetailViewProps) {
  const firstName = coach.name.split(" ")[0];

  const stats = [
    { label: "Experience", value: coach.experience, icon: Time02Icon },
    { label: "Tier", value: coach.level, icon: ChampionIcon },
    {
      label: "Specialties",
      value: `${coach.specialties.length}`,
      icon: Dumbbell01Icon,
    },
    {
      label: "Certifications",
      value: `${coach.certifications.length}`,
      icon: Certificate01Icon,
    },
  ];

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#f7efe6] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      {/* ───────── Animations ───────── */}
      <style>{`
        @keyframes cd-fade-up {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes cd-fade-left {
          from { opacity: 0; transform: translateX(-32px) scale(.97); }
          to   { opacity: 1; transform: translateX(0) scale(1); }
        }
        @keyframes cd-float {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-9px); }
        }
        @keyframes cd-blob {
          0%, 100% { transform: translate(0,0) scale(1); }
          50%      { transform: translate(24px,-20px) scale(1.08); }
        }
        @keyframes cd-shine {
          0%   { transform: translateX(-120%) skewX(-20deg); }
          60%, 100% { transform: translateX(260%) skewX(-20deg); }
        }
        @keyframes cd-ring {
          0%   { transform: scale(1);   opacity: .55; }
          100% { transform: scale(1.6); opacity: 0; }
        }
        .cd-fade-up   { opacity: 0; animation: cd-fade-up .8s cubic-bezier(.22,1,.36,1) forwards; }
        .cd-fade-left { opacity: 0; animation: cd-fade-left .9s cubic-bezier(.22,1,.36,1) forwards; }
        .cd-float     { animation: cd-float 5s ease-in-out infinite; }
        .cd-float-2   { animation: cd-float 6.5s ease-in-out infinite .8s; }
        .cd-blob      { animation: cd-blob 12s ease-in-out infinite; }
        .cd-shine::after {
          content: ""; position: absolute; inset: 0; width: 40%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.35), transparent);
          animation: cd-shine 3.6s ease-in-out infinite;
        }
        .cd-ring { animation: cd-ring 2s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .cd-fade-up, .cd-fade-left { animation: none; opacity: 1; }
          .cd-float, .cd-float-2, .cd-blob, .cd-ring, .cd-shine::after { animation: none; }
        }
      `}</style>

      {/* ───────── Ambient background ───────── */}
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#e8c9a3]/60 blur-3xl cd-blob" />
      <div
        className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-[#d9a877]/40 blur-3xl cd-blob"
        style={{ animationDelay: "3s" }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(#c9a883 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* ───────── Left: Portrait ───────── */}
          <div className="cd-fade-left lg:sticky lg:top-8 lg:col-span-5">
            <div className="relative">
              {/* glowing frame */}
              <div className="absolute -inset-2 rounded-[36px] bg-linear-to-br from-[#d9a877] via-[#8c5a32] to-[#42220d] opacity-30 blur-xl" />

              <div className="group relative aspect-[4/4.8] w-full overflow-hidden rounded-[30px] border-[3px] border-white/70 bg-linear-to-b from-[#d8c1aa] to-[#c4a78a] shadow-[0_28px_60px_-20px_rgba(66,34,13,0.55)]">
                <Image
                  src={coach.image}
                  alt={coach.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top transition-transform duration-1200 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-[#1f0f05]/70 to-transparent" />

                {/* name on image (mobile friendly) */}
                <div className="absolute inset-x-0 bottom-0 p-5 lg:hidden">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#f5d9a8]">
                    {coach.level}
                  </p>
                  <p className="text-2xl font-bold text-white drop-shadow">
                    {coach.name}
                  </p>
                </div>
              </div>

              {/* Floating badge: level */}
              <div className="cd-float absolute -right-2 top-6 flex items-center gap-2 rounded-2xl border border-white/80 bg-white/90 px-3.5 py-2.5 shadow-xl backdrop-blur sm:-right-5">
                <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-[#d9a877] to-[#a66a27] text-white">
                  <span className="cd-ring absolute inset-0 rounded-xl bg-[#d9a877]" />
                  <HugeiconsIcon
                    icon={ChampionIcon}
                    size={20}
                    strokeWidth={2}
                    className="relative"
                  />
                </span>
                <div className="leading-tight">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7a5840]">
                    Tier
                  </p>
                  <p className="text-xs font-bold text-[#2d180a]">
                    {coach.level}
                  </p>
                </div>
              </div>

              {/* Floating badge: experience */}
              <div className="cd-float-2 absolute -left-2 bottom-24 flex items-center gap-2 rounded-2xl border border-white/80 bg-white/90 px-3.5 py-2.5 shadow-xl backdrop-blur sm:-left-5 lg:bottom-10">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-[#8c5a32] to-[#42220d] text-white">
                  <HugeiconsIcon icon={Time02Icon} size={20} strokeWidth={2} />
                </span>
                <div className="leading-tight">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7a5840]">
                    Experience
                  </p>
                  <p className="text-xs font-bold text-[#2d180a]">
                    {coach.experience}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ───────── Right: Content ───────── */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {/* Header */}
            <div>
              <span
                className="cd-fade-up inline-flex items-center gap-2 rounded-full border border-[#e2ccb4] bg-[#fbf6f0] px-4 py-1.5 text-xs font-semibold text-[#6b3918] shadow-sm"
                style={{ animationDelay: "0.1s" }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#a66a27]" />
                {coach.role}
              </span>

              <h1
                className="cd-fade-up mt-4 font-serif text-4xl font-bold leading-[1.05] tracking-tight text-[#2d180a] sm:text-5xl lg:text-6xl"
                style={{ animationDelay: "0.2s" }}
              >
                {firstName}{" "}
                <span className="bg-linear-to-r from-[#8c5a32] to-[#c28a4a] bg-clip-text text-transparent">
                  {coach.name.split(" ").slice(1).join(" ")}
                </span>
              </h1>

              <div
                className="cd-fade-up mt-4 h-1 w-16 rounded-full bg-linear-to-r from-[#a66a27] to-transparent"
                style={{ animationDelay: "0.3s" }}
              />

              <p
                className="cd-fade-up mt-5 text-[15px] leading-relaxed text-[#4f3320] sm:text-base lg:text-[17px]"
                style={{ animationDelay: "0.35s" }}
              >
                {coach.bio}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className="cd-fade-up group rounded-2xl border border-[#e5d1bc] bg-[#fbf6f0] p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#cfa982] hover:shadow-[0_12px_24px_-10px_rgba(78,42,18,0.25)]"
                  style={{ animationDelay: `${0.45 + i * 0.08}s` }}
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f2e3d2] text-[#8c5a32] transition-colors duration-300 group-hover:bg-[#5e3419] group-hover:text-white">
                    <HugeiconsIcon icon={s.icon} size={18} strokeWidth={2} />
                  </div>
                  <p className="mt-2.5 text-[10px] font-semibold uppercase tracking-wider text-[#7a5840]">
                    {s.label}
                  </p>
                  <p className="text-sm font-bold leading-tight text-[#2d180a]">
                    {s.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Specialties */}
            <div
              className="cd-fade-up rounded-3xl border border-[#e5d1bc] bg-[#fbf6f0]/90 p-5 sm:p-6"
              style={{ animationDelay: "0.8s" }}
            >
              <div className="mb-4 flex items-center gap-2 text-sm font-bold text-[#2d180a]">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f2e3d2] text-[#6b3918]">
                  <HugeiconsIcon icon={Dumbbell01Icon} size={17} />
                </span>
                Core Specialties
              </div>
              <div className="flex flex-wrap gap-2">
                {coach.specialties.map((item) => (
                  <span
                    key={item}
                    className="cursor-default rounded-full border border-[#dfc7ad] bg-[#f2e3d2] px-4 py-2 text-xs font-semibold text-[#3d2210] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#5e3419] hover:bg-[#5e3419] hover:text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Achievements & Certifications */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div
                className="cd-fade-up rounded-3xl border border-[#e5d1bc] bg-[#fbf6f0]/90 p-5 sm:p-6"
                style={{ animationDelay: "0.9s" }}
              >
                <h2 className="mb-4 text-sm font-bold text-[#2d180a]">
                  Key Achievements
                </h2>
                <ul className="space-y-3">
                  {coach.achievements.map((a) => (
                    <li
                      key={a}
                      className="flex items-start gap-2.5 text-[13px] leading-snug text-[#4f3320]"
                    >
                      <HugeiconsIcon
                        icon={CheckmarkCircle02Icon}
                        size={18}
                        className="mt-px shrink-0 text-[#b87324]"
                      />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="cd-fade-up rounded-3xl border border-[#e5d1bc] bg-[#fbf6f0]/90 p-5 sm:p-6"
                style={{ animationDelay: "1s" }}
              >
                <h2 className="mb-4 text-sm font-bold text-[#2d180a]">
                  Certifications
                </h2>
                <ul className="space-y-3">
                  {coach.certifications.map((c) => (
                    <li
                      key={c}
                      className="flex items-start gap-2.5 text-[13px] leading-snug text-[#4f3320]"
                    >
                      <HugeiconsIcon
                        icon={Certificate01Icon}
                        size={18}
                        className="mt-px shrink-0 text-[#5e3419]"
                      />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA */}
            <div
              className="cd-fade-up pt-1"
              style={{ animationDelay: "1.1s" }}
            >
              <div className="flex w-full flex-row items-stretch gap-3">
                {/* Back */}
                <Link
                  href="/"
                  aria-label="Back to coaches"
                  className="group inline-flex shrink-0 items-center justify-center gap-1.5 rounded-2xl border border-[#dfc7ad] bg-[#fbf6f0] px-4 py-3.5 text-sm font-semibold text-[#5e3419] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#5e3419] hover:bg-[#5e3419] hover:text-white active:scale-[0.98] sm:px-6"
                >
                  <HugeiconsIcon
                    icon={ArrowLeft01Icon}
                    size={18}
                    strokeWidth={2.4}
                    className="transition-transform duration-300 group-hover:-translate-x-1"
                  />
                  <span>Back</span>
                </Link>

                {/* Book */}
                <button
                  type="button"
                  className="cd-shine group relative inline-flex min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-2xl bg-linear-to-b from-[#6b3a1c] to-[#42220d] px-4 py-3.5 text-sm font-semibold text-[#fdf8f3] shadow-[0_14px_28px_-10px_rgba(66,34,13,0.6)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_34px_-10px_rgba(66,34,13,0.7)] active:scale-[0.98] sm:flex-none sm:gap-3 sm:px-8"
                >
                  <HugeiconsIcon
                    icon={Calendar03Icon}
                    size={18}
                    strokeWidth={2.2}
                    className="shrink-0"
                  />
                  <span className="truncate">
                    Book a Session<span className="hidden sm:inline"> with {firstName}</span>
                  </span>
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    size={18}
                    strokeWidth={2.4}
                    className="shrink-0 transition-transform duration-300 group-hover:translate-x-1.5"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}