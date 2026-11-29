"use client";

import Link from "next/link";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  ChampionIcon,
  Award01Icon,
} from "@hugeicons/core-free-icons";
import { coachesData } from "./coaches";

const levelStyle: Record<string, string> = {
  "International Level": "bg-[#2d180a] text-[#f5d9a8]",
  "National Level": "bg-[#8c5a32] text-white",
  "State Level": "bg-[#fbf6f0] text-[#59391f]",
};

export default function MeetOurCoaches() {
  return (
    <section className="w-full bg-[#f2e3d2] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:gap-8">
          {/* ───────── Intro ───────── */}
          <div className="flex w-full flex-col justify-center lg:w-72.5 lg:shrink-0">
            <h2 className="whitespace-nowrap font-serif text-[30px] font-bold leading-tight tracking-tight text-[#2d180a] sm:text-4xl lg:text-[32px]">
              Meet Our <span className="text-[#8c5a32]">Coaches</span>
            </h2>

            <div className="mt-3 h-0.75 w-12 rounded-full bg-[#a66a27]" />

            <p className="mt-4 text-[14px] leading-[1.7] text-[#65462f] sm:max-w-xl lg:max-w-none lg:text-[13px]">
              Train with experienced professionals who bring knowledge,
              dedication and proven expertise to every step of your journey.
            </p>

            <div className="mt-5 grid grid-cols-3 gap-2 lg:max-w-65">
              {[
                { v: `${coachesData.length}`, l: "Expert Coaches" },
                { v: "30+", l: "Years Combined" },
                { v: "500+", l: "Clients Trained" },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-xl border border-[#e3ceb7] bg-[#fbf6f0]/70 px-2 py-2.5 text-center"
                >
                  <p className="text-lg font-bold leading-none text-[#5e3419]">
                    {s.v}
                  </p>
                  <p className="mt-1 text-[10px] font-medium leading-tight text-[#65462f]">
                    {s.l}
                  </p>
                </div>
              ))}
            </div>

            <Link
              href="/coaches"
              className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#5e3419] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_6px_16px_rgba(66,34,13,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#42220d] active:scale-[0.98] sm:w-fit lg:w-full"
            >
              Explore All Coaches
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={16}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="hidden h-64 w-px shrink-0 bg-[#d9bea3] lg:block" />

          {/* ───────── Cards ───────── */}
          <div
            className="
              -mx-4 flex min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto
              scroll-smooth px-4 pb-5
              scrollbar-none [&::-webkit-scrollbar]:hidden
              sm:-mx-6 sm:px-6
              lg:mx-0 lg:grid lg:flex-1 lg:grid-cols-4 lg:gap-4
              lg:overflow-visible lg:px-0 lg:pb-0
            "
          >
            {coachesData.map((coach) => {
              const visible = coach.specialties.slice(0, 2);
              const extra = coach.specialties.length - visible.length;

              return (
                <Link
                  key={coach.id}
                  href={`/coaches/${coach.slug}`}
                  aria-label={`Meet coach ${coach.name}`}
                  className="
                    group relative w-[66%] shrink-0 snap-start scroll-ml-4
                    rounded-[22px] bg-linear-to-b from-[#d9b48a] via-[#e8d2b9] to-[#e3ceb7] p-[1.5px]
                    shadow-[0_6px_18px_rgba(78,42,18,0.12)]
                    transition-all duration-300 active:scale-[0.98]
                    sm:w-[34%] sm:scroll-ml-6
                    lg:w-auto lg:hover:-translate-y-1.5
                    lg:hover:shadow-[0_16px_30px_rgba(78,42,18,0.2)]
                    focus-visible:outline-2 focus-visible:outline-offset-4
                    focus-visible:outline-[#5e3419]
                  "
                >
                  <div className="flex h-full flex-col overflow-hidden rounded-[20.5px] bg-[#fbf6f0]">
                    {/* Image */}
                    <div className="relative aspect-[1/1.05] w-full overflow-hidden bg-[#e5d0b9]">
                      <Image
                        src={coach.image}
                        alt={coach.name}
                        fill
                        sizes="(min-width:1024px) 18vw, (min-width:640px) 34vw, 66vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-[#1f0f05]/80 via-[#1f0f05]/30 to-transparent" />

                      {/* Level */}
                      <span
                        className={`absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full px-2 py-0.75 text-[9px] font-bold uppercase tracking-wide shadow-md ${
                          levelStyle[coach.level] ?? "bg-white text-[#59391f]"
                        }`}
                      >
                        <HugeiconsIcon
                          icon={ChampionIcon}
                          size={11}
                          strokeWidth={2}
                        />
                        {coach.level}
                      </span>

                      {/* Experience */}
                      <span className="absolute right-2.5 top-2.5 rounded-full bg-white/90 px-2 py-0.75 text-[10px] font-bold text-[#5e3419] shadow-md backdrop-blur">
                        {coach.experience}
                      </span>

                      {/* Name + role */}
                      {/* Name + role */}
                      <div className="absolute inset-x-0 bottom-0 px-3 pb-2.5">
                        <h3 className="truncate text-[15px] font-bold tracking-tight text-white! drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
                          {coach.name}
                        </h3>
                        <p className="truncate text-[10.5px] font-medium text-white/85!">
                          {coach.role}
                        </p>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="flex flex-1 flex-col px-3 pb-3 pt-2.5">
                      <div className="flex flex-wrap gap-1">
                        {visible.map((s) => (
                          <span
                            key={s}
                            className="max-w-full truncate rounded-full bg-[#f2e3d2] px-2 py-0.75 text-[10px] font-medium text-[#59391f]"
                          >
                            {s}
                          </span>
                        ))}
                        {extra > 0 && (
                          <span className="rounded-full bg-[#5e3419]/10 px-2 py-0.75 text-[10px] font-semibold text-[#5e3419]">
                            +{extra}
                          </span>
                        )}
                      </div>

                      <div className="mt-2 flex items-center gap-1.5 text-[10.5px] text-[#65462f]">
                        <HugeiconsIcon
                          icon={Award01Icon}
                          size={13}
                          strokeWidth={2}
                          className="shrink-0 text-[#a66a27]"
                        />
                        <span className="truncate">
                          {coach.achievements[0]}
                        </span>
                      </div>

                      {/* CTA row */}
                      <div className="mt-auto flex items-center justify-between border-t border-[#ecdcc9] pt-2.5">
                        <span className="text-[11px] font-bold text-[#5e3419]">
                          View Profile
                        </span>
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#5e3419] text-white transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#a66a27]">
                          <HugeiconsIcon
                            icon={ArrowRight01Icon}
                            size={14}
                            strokeWidth={2.2}
                          />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
