"use client";

import Link from "next/link";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  ChampionIcon,
  Award01Icon,
} from "@hugeicons/core-free-icons";

import CommonHeroSection from "@/components/common/common-hero-section/common-hero-section";
import CommonCTA from "@/components/common/buttons/button-cta";
import { coachesData } from "../../components/coach-section/coaches";

const levelStyle: Record<string, string> = {
  "International Level": "bg-[#2d180a] text-[#f5d9a8]",
  "National Level": "bg-[#8c5a32] text-white",
  "State Level": "bg-[#fbf6f0] text-[#59391f]",
};

export default function AllCoaches() {
  return (
    <main className="w-full bg-[#f2e3d2] text-[#2d180a]">
      {/* Hero */}
      <CommonHeroSection
        name="Meet Our Team"
        title="Experts Who Inspire Your Transformation"
        description="Train with experienced professionals who bring knowledge, dedication and proven expertise to every step of your fitness journey."
        image="/hero-section-02.png"
        imageAlt="Beast Fit Global fitness coaching team"
        button={{
          label: "Explore Our Coaches",
          href: "#our-coaches",
        }}
      />

      {/* Coaches Section */}
      <section
        id="our-coaches"
        className="mx-auto max-w-375 px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
      >
        {/* Heading */}
        <div className="mb-7 text-center">
          <h2 className="mt-3 font-serif text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
            Train With Our{" "}
            <span className="text-[#8c5a32]">Expert Coaches</span>
          </h2>

          <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#a66a27]" />

          <p className="mx-auto mt-3 max-w-2xl text-xs leading-6 text-[#65462f] sm:text-sm">
            Meet the passionate professionals behind every transformation.
            Discover their expertise, achievements and specialties.
          </p>
        </div>

        {/* Coaches Grid */}
        {coachesData.length > 0 ? (
          <div
            className="flex gap-4 overflow-x-auto overflow-y-hidden
      snap-x snap-mandatory scroll-smooth
      pb-4
      scrollbar-none
      [&::-webkit-scrollbar]:hidden"
          >
            {coachesData.map((coach) => {
              const visible = coach.specialties.slice(0, 2);
              const extra = coach.specialties.length - visible.length;

              return (
                <Link
                  key={coach.id}
                  href={`/coaches/${coach.slug}`}
                  aria-label={`View ${coach.name}'s profile`}
                  className="
                     group flex w-[82%] min-w-[82%] snap-start
            flex-col overflow-hidden rounded-[20px]
            border border-[#dfc5a9] bg-[#fbf6f0]
            shadow-[0_4px_14px_rgba(78,42,18,0.08)]
            transition-all duration-300
            hover:shadow-[0_12px_25px_rgba(78,42,18,0.15)]
            sm:w-[48%] sm:min-w-[48%]
            lg:w-[32%] lg:min-w-[32%]
            xl:w-[24%] xl:min-w-[24%]
                  "
                >
                  {/* Image */}
                  <div className="relative aspect-[1/1.05] w-full overflow-hidden bg-[#e5d0b9]">
                    <Image
                      src={coach.image}
                      alt={coach.name}
                      fill
                      sizes="(min-width:1280px) 23vw, (min-width:640px) 48vw, 48vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-[#1f0f05]/85 via-[#1f0f05]/30 to-transparent" />

                    {/* Level */}
                    <span
                      className={`absolute left-2 top-2 inline-flex items-center gap-1 rounded-full px-2 py-1 text-[8px] font-bold uppercase tracking-wide shadow-md sm:left-3 sm:top-3 sm:text-[10px] ${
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
                    <span className="absolute right-2 top-2 rounded-full bg-white/90 px-2 py-1 text-[9px] font-bold text-[#5e3419] shadow-md backdrop-blur sm:right-3 sm:top-3 sm:text-[10px]">
                      {coach.experience}
                    </span>

                    {/* Name */}
                    <div className="absolute inset-x-0 bottom-0 px-3 pb-3">
                      <h3 className="truncate text-sm font-bold text-white drop-shadow-md sm:text-base">
                        {coach.name}
                      </h3>
                      <p className="mt-0.5 line-clamp-2 text-[10px] font-medium leading-relaxed text-white/85 sm:text-xs">
                        {coach.role}
                      </p>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex flex-1 flex-col p-3 sm:p-4">
                    {/* Specialties */}
                    <div className="flex flex-wrap gap-1.5">
                      {visible.map((specialty) => (
                        <span
                          key={specialty}
                          className="max-w-full truncate rounded-full bg-[#f2e3d2] px-2 py-1 text-[9px] font-medium text-[#59391f] sm:text-[10px]"
                        >
                          {specialty}
                        </span>
                      ))}

                      {extra > 0 && (
                        <span className="rounded-full bg-[#5e3419]/10 px-2 py-1 text-[9px] font-semibold text-[#5e3419]">
                          +{extra}
                        </span>
                      )}
                    </div>

                    {/* Achievement */}
                    <div className="mt-2 flex min-w-0 items-start gap-1.5 text-[10px] leading-relaxed text-[#65462f] sm:text-xs">
                      <HugeiconsIcon
                        icon={Award01Icon}
                        size={14}
                        strokeWidth={2}
                        className="mt-0.5 shrink-0 text-[#a66a27]"
                      />
                      <span className="line-clamp-2">
                        {coach.achievements[0]}
                      </span>
                    </div>

                    {/* Profile CTA */}
                    <div className="mt-auto flex items-center justify-between border-t border-[#ecdcc9] pt-2.5">
                      <span className="text-[11px] font-bold text-[#5e3419] sm:text-xs">
                        View Profile
                      </span>

                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#5e3419] text-white transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#a66a27]">
                        <HugeiconsIcon
                          icon={ArrowRight01Icon}
                          size={14}
                          strokeWidth={2}
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#e3ceb7] bg-[#fbf6f0] px-5 py-12 text-center">
            <h3 className="font-serif text-xl font-bold">
              Coaches Coming Soon
            </h3>
            <p className="mt-2 text-sm text-[#65462f]">
              Our coaching team will be available here soon.
            </p>
          </div>
        )}

        {/* CTA */}
        <CommonCTA
          title="Ready to Start Your Transformation?"
          description="Find your ideal coach and take the first step towards a stronger, healthier you."
          buttonText="Find Your Coach"
          buttonHref="/contact"
          className="mt-8"
        />
      </section>
    </main>
  );
}
