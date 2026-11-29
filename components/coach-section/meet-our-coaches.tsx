"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon, ChampionIcon } from "@hugeicons/core-free-icons";
import { coachesData } from "./coaches";

export default function MeetOurCoaches() {
  return (
    <section className="w-full py-10 px-4 sm:px-6 lg:px-8">
      {/* Main Container with #f2e3d2 background */}
      <div className="max-w-7xl mx-auto rounded-[28px] bg-[#f2e3d2] border border-[#e3ceb7] shadow-[0_12px_36px_-12px_rgba(78,42,18,0.12)] p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-8 lg:gap-10">
          
          {/* Left Header & CTA */}
          <div className="xl:max-w-[300px] shrink-0 space-y-4">
            <h2 className="font-serif text-3xl sm:text-[34px] font-bold tracking-tight text-[#2d180a] leading-[1.15]">
              Meet Our Coaches
            </h2>
            <p className="text-[15px] leading-relaxed text-[#5c3d28]">
              Certified experts with real experience, competitive achievements and a
              passion for your transformation.
            </p>
            <div className="pt-1">
              <Link
                href="/coaches"
                className="group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-b from-[#5e3419] to-[#42220d] px-6 py-3.5 text-sm font-semibold text-[#fdf8f3] shadow-md shadow-[#42220d]/20 transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>View All Coaches</span>
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={18}
                  strokeWidth={2.2}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          {/* Right Coach Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 flex-1">
            {coachesData.map((coach) => (
              <Link
                key={coach.id}
                href={`/coaches/${coach.slug}`}
                className="group relative flex flex-col items-center rounded-2xl bg-[#fbf6f0] border border-[#e6d3be] p-2.5 pb-4 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-[#4e2a18]/10 hover:border-[#cfa982]"
              >
                {/* Portrait Backdrop Box */}
                <div className="relative w-full h-44 rounded-xl bg-gradient-to-b from-[#d8c1aa] to-[#cbb095] overflow-hidden">
                  <Image
                    src={coach.image}
                    alt={coach.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Coach Name */}
                <h3 className="mt-3.5 text-[17px] font-bold text-[#261408] group-hover:text-[#6b3918] transition-colors">
                  {coach.name}
                </h3>

                {/* Achievement Badge */}
                <div className="mt-2 inline-flex items-center justify-center gap-1.5 w-full rounded-xl bg-[#f2e3d2]/90 border border-[#e3ceb7] px-3 py-1.5 text-xs font-semibold text-[#4a2b16]">
                  <HugeiconsIcon
                    icon={ChampionIcon}
                    size={16}
                    strokeWidth={2}
                    className="text-[#b87324] shrink-0"
                  />
                  <span className="truncate">{coach.level}</span>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}