import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Calendar03Icon,
  WorkoutRunIcon,
} from "@hugeicons/core-free-icons";

import CommonHeroSection from "../common/common-hero-section/common-hero-section";
import { programs, getProgramBySlug, type ProgramSlug } from "./show-case-data";

type ShowCasesDetailsProps = {
  slug: string;
};

export default function ShowCasesDetails({ slug }: ShowCasesDetailsProps) {
  const program = getProgramBySlug(slug);

  if (!program) return null;

  const recommendedPrograms = programs.filter((item) =>
    (program.related as readonly ProgramSlug[]).includes(item.slug),
  );

  return (
    <main className="overflow-hidden bg-sand text-espresso">
      {/* Hero Section */}
      <CommonHeroSection
        name={program.name}
        title={program.heroTitle}
        description={program.heroDescription}
        button={{
          label: "Explore This Program",
          href: "#program-overview",
        }}
      />

      {/* Program Overview */}
      <section id="program-overview" className="bg-sand py-8 lg:py-12">
        <div className="container-main grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Content */}
          <div className="lg:col-span-5">
            <p className="script-eyebrow text-walnut">Make time for balance</p>

            <h2 className="section-title mt-1 text-espresso">
              {program.title}
            </h2>

            <p className="body-text mt-3 text-(--espresso)/80">
              {program.description}
            </p>

            {/* Highlights */}
            <ul className="mt-4 space-y-1.5">
              {program.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm font-semibold text-espresso"
                >
                  <span className="size-1.5 shrink-0 rounded-full bg-walnut" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Program Metadata */}
            <div className="mt-4 flex flex-wrap gap-2">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-warm-border bg-warm-white px-3 py-1.5 text-xs font-semibold text-espresso">
                <HugeiconsIcon
                  icon={Calendar03Icon}
                  size={15}
                  className="text-walnut"
                />
                <span>{program.duration}</span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full border border-warm-border bg-warm-white px-3 py-1.5 text-xs font-semibold text-espresso">
                <HugeiconsIcon
                  icon={WorkoutRunIcon}
                  size={15}
                  className="text-walnut"
                />
                <span>{program.level}</span>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-5">
              <Link href="/contact" className="btn-primary group">
                <span>Enquire About {program.name}</span>
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative lg:col-span-7">
            <div className="relative aspect-16/10 w-full overflow-hidden rounded-(--card-radius) border border-warm-border bg-cream shadow-[0_12px_30px_rgb(44_29_19/10%)]">
              <Image
                src={program.image}
                alt={program.title}
                fill
                priority
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-(--espresso)/25 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Programs */}
      {recommendedPrograms.length > 0 && (
        <section id="programs" className="bg-sand py-8 lg:py-12">
          <div className="container-main">
            <div className="border-b border-warm-border pb-4">
              <p className="script-eyebrow text-walnut">
                Continue your journey
              </p>

              <h2 className="section-title mt-1 text-espresso">
                You May Also Like
              </h2>

              <p className="body-text mt-2 max-w-xl text-(--espresso)/75">
                Explore complementary practices tailored to support your mind,
                mobility, and daily wellbeing.
              </p>
            </div>

            {/* Cards Grid */}
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {recommendedPrograms.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}`}
                  className="group relative isolate flex h-70 overflow-hidden rounded-(--card-radius) border border-warm-border bg-walnut shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="-z-20 object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-linear-to-t from-(--espresso)/95 via-(--espresso)/35 to-transparent transition-opacity duration-300 group-hover:opacity-90"
                  />

                  <div className="mt-auto flex w-full items-end justify-between gap-3 p-4">
                    <div>
                      <span className="inline-block rounded-full border border-white/30 bg-(--walnut)/85 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
                        {item.duration}
                      </span>

                      <h3 className="mt-1.5 font-heading text-lg font-bold text-white!">
                        {item.title}
                      </h3>

                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/85">
                        {item.shortDescription}
                      </p>
                    </div>

                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sand text-espresso shadow-sm transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-amber">
                      <HugeiconsIcon icon={ArrowRight01Icon} size={17} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
