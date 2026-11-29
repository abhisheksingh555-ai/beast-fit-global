"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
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
  return (
    <section className="min-h-screen w-full bg-[#f7efe6] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Back Navigation */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#5c3d28] hover:text-[#2d180a] transition-colors mb-6"
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} size={18} strokeWidth={2.2} />
          <span>Back to Coaches</span>
        </Link>

        {/* Main Profile Card using #f2e3d2 */}
        <div className="rounded-[32px] bg-[#f2e3d2] border border-[#e2ccb4] shadow-[0_16px_40px_-14px_rgba(78,42,18,0.14)] overflow-hidden p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            
            {/* Left Column: Portrait & Quick Stats */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="relative w-full aspect-[4/4.5] rounded-2xl bg-gradient-to-b from-[#d8c1aa] to-[#c4a78a] border border-[#dfc7ad] overflow-hidden shadow-inner">
                <Image
                  src={coach.image}
                  alt={coach.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>

              {/* Level & Experience Pill Row */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2.5 rounded-2xl bg-[#fbf6f0] border border-[#e5d1bc] p-3.5">
                  <div className="p-2 rounded-xl bg-[#f2e3d2] text-[#b87324]">
                    <HugeiconsIcon icon={ChampionIcon} size={20} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#7a5840] font-semibold">
                      Tier
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-[#2d180a]">
                      {coach.level}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-2xl bg-[#fbf6f0] border border-[#e5d1bc] p-3.5">
                  <div className="p-2 rounded-xl bg-[#f2e3d2] text-[#5e3419]">
                    <HugeiconsIcon icon={Time02Icon} size={20} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#7a5840] font-semibold">
                      Experience
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-[#2d180a]">
                      {coach.experience}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Detailed Bio, Specialties & Achievements */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div>
                <span className="inline-block rounded-full bg-[#fbf6f0] border border-[#e2ccb4] px-3.5 py-1 text-xs font-semibold text-[#6b3918]">
                  {coach.role}
                </span>
                <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-[#2d180a]">
                  {coach.name}
                </h1>
                <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#4f3320]">
                  {coach.bio}
                </p>
              </div>

              {/* Specialties */}
              <div className="rounded-2xl bg-[#fbf6f0]/80 border border-[#e5d1bc] p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#2d180a] mb-3">
                  <HugeiconsIcon icon={Dumbbell01Icon} size={18} className="text-[#6b3918]" />
                  <span>Core Specialties</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {coach.specialties.map((item) => (
                    <span
                      key={item}
                      className="rounded-xl bg-[#f2e3d2] border border-[#dfc7ad] px-3.5 py-1.5 text-xs font-semibold text-[#3d2210]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Achievements & Certifications */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#fbf6f0]/80 border border-[#e5d1bc] p-5">
                  <h2 className="text-sm font-bold text-[#2d180a] mb-3">
                    Key Achievements
                  </h2>
                  <ul className="space-y-2.5">
                    {coach.achievements.map((achievement) => (
                      <li
                        key={achievement}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#4f3320]"
                      >
                        <HugeiconsIcon
                          icon={CheckmarkCircle02Icon}
                          size={17}
                          className="text-[#b87324] shrink-0 mt-0.5"
                        />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-[#fbf6f0]/80 border border-[#e5d1bc] p-5">
                  <h2 className="text-sm font-bold text-[#2d180a] mb-3">
                    Certifications
                  </h2>
                  <ul className="space-y-2.5">
                    {coach.certifications.map((cert) => (
                      <li
                        key={cert}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#4f3320]"
                      >
                        <HugeiconsIcon
                          icon={Certificate01Icon}
                          size={17}
                          className="text-[#5e3419] shrink-0 mt-0.5"
                        />
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action CTA */}
              <div className="pt-2">
                <button
                  type="button"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-b from-[#5e3419] to-[#42220d] px-7 py-3.5 text-sm font-semibold text-[#fdf8f3] shadow-md shadow-[#42220d]/20 transition-all hover:brightness-110 hover:-translate-y-0.5 cursor-pointer"
                >
                  <HugeiconsIcon icon={Calendar03Icon} size={18} strokeWidth={2.2} />
                  <span>Book a Session with {coach.name.split(" ")[0]}</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}