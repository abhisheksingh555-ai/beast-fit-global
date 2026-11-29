
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";

import { programs } from "./show-case-data";

export default function ShowCases() {
  return (
    <section
      aria-labelledby="programs-heading"
      className="relative overflow-hidden bg-[#f2e3d2] px-3 py-5 sm:px-5 sm:py-6 lg:px-6 lg:py-7"
    >
      <div className="mx-auto max-w-[1600px]">

        {/* Heading */}
        <div className="mb-5 text-center sm:mb-6">
          <div className="mb-1 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#a4734d] sm:w-16" />

            <h2
              id="programs-heading"
              className="font-serif text-2xl font-bold tracking-tight text-[#2d180a] sm:text-3xl lg:text-[36px]"
            >
              Our Programs
            </h2>

            <span className="h-px w-10 bg-[#a4734d] sm:w-16" />
          </div>

          <p className="mx-auto max-w-xl text-xs font-medium text-[#5c3d28] sm:text-sm">
            Choose from expert-led online programs designed for real and lasting results.
          </p>
        </div>

        {/* Program Cards */}
        <ul
          role="list"
          className="
            grid grid-flow-col auto-cols-[88%]
            gap-3 overflow-x-auto pb-2
            snap-x snap-mandatory scrollbar-none

            sm:grid-flow-row sm:auto-cols-auto
            sm:grid-cols-2 sm:overflow-visible

            lg:grid-cols-3
            xl:grid-cols-6
            xl:gap-3
          "
        >
          {programs.map((program) => (
            <li key={program.slug} className="min-w-0 snap-start">
              <Link
                href={`/${program.slug}`}
                aria-label={`Explore ${program.title}`}
                className="
                  group relative isolate flex
                  h-56 overflow-hidden
                  rounded-xl border border-[#e2ccb4]
                  bg-[#593B29]
                  shadow-[0_4px_12px_rgba(78,42,18,0.10)]
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-[#cfa982]
                  hover:shadow-[0_12px_25px_rgba(78,42,18,0.20)]
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#5e3419]
                  sm:h-60
                  lg:h-64
                  xl:h-56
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

                {/* Image Overlay */}
                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute inset-0 -z-10
                    bg-[#20130D]/45
                  "
                />

                {/* Card Content */}
                <span className="flex h-full w-full flex-col justify-end p-4 sm:p-5">

                  {/* Program Icon */}
                  <span
                    aria-hidden="true"
                    className="
                      mb-3 flex size-11 shrink-0
                      items-center justify-center rounded-full
                      border border-[#EAD8C5]/80
                      bg-[#fbf6f0]/95 text-[#5e3419]
                      shadow-md
                      transition-all duration-300
                      group-hover:scale-110 group-hover:bg-white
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
