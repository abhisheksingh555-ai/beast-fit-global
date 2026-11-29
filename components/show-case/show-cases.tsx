import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";

import { programs } from "./show-case-data";

export default function ShowCases() {
  return (
    <section
      aria-labelledby="programs-heading"
      className="
        relative isolate overflow-hidden
        bg-[#f2e3d2]
        px-4 py-10
        sm:px-6 sm:py-12
        lg:px-8 lg:py-14
      "
    >
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-[radial-gradient(circle_at_top,rgba(255,250,244,0.65),transparent_62%)]
        "
      />

      {/* Decorative botanical elements */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -left-8 bottom-0 -z-10
          select-none font-serif text-[190px] leading-none
          text-[#8c5a32]/15 sm:text-[240px]
        "
      >
        ❧
      </div>

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -right-12 top-0 -z-10
          select-none font-serif text-[180px] leading-none
          text-[#8c5a32]/12
        "
      >
        ❧
      </div>

      <div className="mx-auto max-w-[1600px]">
        {/* Heading */}
        <div className="mb-7 text-center sm:mb-9 lg:mb-10">
          <div className="mb-1.5 flex items-center justify-center gap-4 sm:gap-5">
            <span className="h-px w-12 bg-linear-to-r from-transparent to-[#a4734d] sm:w-20" />

            <h2
              id="programs-heading"
              className="
                font-serif text-2xl font-bold tracking-tight
                text-[#2d180a] sm:text-3xl lg:text-[36px]
              "
            >
              Our Programs
            </h2>

            <span className="h-px w-12 bg-linear-to-l from-transparent to-[#a4734d] sm:w-20" />
          </div>

          <p className="mx-auto max-w-xl text-xs font-medium text-[#5c3d28] sm:text-sm">
            Choose from expert-led online programs designed for real and lasting results.
          </p>
        </div>

        {/* Program cards */}
        <ul
          role="list"
          className="
            grid grid-flow-col auto-cols-[88%]
            gap-4 overflow-x-auto pb-4
            snap-x snap-mandatory scrollbar-none

            sm:grid-flow-row sm:auto-cols-auto
            sm:grid-cols-2 sm:overflow-visible

            lg:grid-cols-3
            xl:grid-cols-6
            xl:gap-4 2xl:gap-5
          "
        >
          {programs.map((program) => (
            <li key={program.slug} className="min-w-0 snap-start">
              <Link
                href={`/${program.slug}`}
                aria-label={`Explore ${program.title}`}
                className="
                  group relative isolate flex
                  h-51.25 overflow-hidden
                  rounded-[20px] border border-[#e2ccb4] bg-[#593B29]
                  shadow-[0_6px_18px_rgba(78,42,18,0.12)]
                  transition-all duration-300
                  hover:-translate-y-1.5
                  hover:border-[#cfa982]
                  hover:shadow-[0_14px_30px_rgba(78,42,18,0.22)]
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#5e3419]
                  sm:h-56.25
                  lg:h-58.75
                  xl:h-51.25
                  2xl:h-55
                "
              >
                <Image
                  src={program.image}
                  alt=""
                  fill
                  sizes="
                    (min-width: 1536px) 15vw,
                    (min-width: 1280px) 16vw,
                    (min-width: 640px) 45vw,
                    88vw
                  "
                  className="
                    -z-20 object-cover
                    transition-transform duration-700
                    ease-out group-hover:scale-110
                  "
                />

                {/* Image overlay */}
                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute inset-0 -z-10
                    bg-linear-to-t from-[#20130D]/95
                    via-[#20130D]/30 to-transparent
                  "
                />

                <span
                  className="
                    flex h-full w-full flex-col justify-end
                    p-4 sm:p-5 xl:p-3 2xl:p-4
                  "
                >
                  {/* Program icon */}
                  <span
                    aria-hidden="true"
                    className="
                      mb-3 flex size-11 shrink-0
                      items-center justify-center rounded-full
                      border border-[#EAD8C5]/80
                      bg-[#fbf6f0]/95 text-[#5e3419]
                      shadow-md backdrop-blur-md
                      transition-all duration-300
                      group-hover:scale-110 group-hover:bg-white
                      xl:size-10 2xl:size-11
                    "
                  >
                    <HugeiconsIcon
                      icon={program.icon}
                      size={23}
                      strokeWidth={1.8}
                    />
                  </span>

                  {/* Title */}
                  <span
                    className="
                      flex items-center justify-between gap-1
                      text-sm font-bold leading-tight text-white
                      sm:text-base xl:text-xs 2xl:text-sm
                    "
                  >
                    {program.title}

                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      size={17}
                      strokeWidth={2}
                      className="
                        shrink-0 opacity-0 -translate-x-1
                        transition-all duration-300
                        group-hover:translate-x-0
                        group-hover:opacity-100
                      "
                      aria-hidden="true"
                    />
                  </span>

                  {/* Description */}
                  <span
                    className="
                      mt-1.5 text-[11px] leading-snug
                      text-white/90 sm:text-xs
                      xl:text-[10px] 2xl:text-[11px]
                    "
                  >
                    {program.shortDescription}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}