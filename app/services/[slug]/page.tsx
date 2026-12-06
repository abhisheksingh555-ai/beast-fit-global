import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  WELLNESS_SERVICES,
  getServiceDetailBySlug,
} from "@/components/service/services-data";

interface ServiceDetailsPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return WELLNESS_SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

/* -------------------------------------------------------------------------- */
/*  Icons                                                                     */
/* -------------------------------------------------------------------------- */

function FeatureIcon({
  icon,
}: {
  icon: "dumbbell" | "chart" | "runner" | "calendar" | "sliders";
}) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-5 w-5",
    "aria-hidden": true,
  };

  switch (icon) {
    case "dumbbell":
      return (
        <svg {...common}>
          <path d="M6.5 6.5v11M17.5 6.5v11M4 9v6M20 9v6M6.5 12h11" />
        </svg>
      );
    case "chart":
      return (
        <svg {...common}>
          <circle cx="12" cy="13" r="8" />
          <path d="M12 9v4l2.5 1.5M9.5 2h5M12 2v3" />
        </svg>
      );
    case "runner":
      return (
        <svg {...common}>
          <circle cx="15" cy="4.5" r="1.5" />
          <path d="M10 21l2.5-6.5L9.5 12l3-4 3 2.5 3.5-1M6 16l3.5-1.5" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="17" rx="2" />
          <path d="M16 2v4M8 2v4M3 9h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
        </svg>
      );
    case "sliders":
      return (
        <svg {...common}>
          <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M2 14h4M10 8h4M18 16h4" />
        </svg>
      );
  }
}

function ArrowLeftIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
      aria-hidden="true"
    >
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  );
}

function BackLink({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/services"
      className={`group w-fit items-center gap-2 rounded-full border border-[#e3d8c8] bg-white/90 px-4 py-2 text-xs font-medium tracking-wide text-[#5c4b3e] shadow-sm backdrop-blur transition hover:bg-white hover:text-[#3a2a1e] focus:outline-none focus:ring-2 focus:ring-[#4a2e16]/30 ${className}`}
    >
      <ArrowLeftIcon />
      Back to Services
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/*  Loading skeleton                                                          */
/* -------------------------------------------------------------------------- */

function ServiceDetailsSkeleton() {
  return (
    <main className="min-h-screen bg-[#fdfbf7]" aria-busy="true">
      <div className="grid bg-[#f5efe6] md:min-h-[480px] md:grid-cols-2">
        <div className="order-2 space-y-4 px-6 py-8 sm:px-10 md:order-1 md:py-12">
          <div className="h-3 w-32 animate-pulse rounded bg-[#e9dfd2]" />
          <div className="h-10 w-3/4 animate-pulse rounded bg-[#e9dfd2]" />
          <div className="h-10 w-1/2 animate-pulse rounded bg-[#e9dfd2]" />
        </div>
        <div className="order-1 h-[260px] animate-pulse bg-[#e9dfd2] sm:h-[340px] md:order-2 md:h-auto" />
      </div>
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10 md:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="h-8 w-2/3 animate-pulse rounded bg-[#efe7da]" />
            <div className="h-4 w-full animate-pulse rounded bg-[#efe7da]" />
            <div className="h-4 w-11/12 animate-pulse rounded bg-[#efe7da]" />
            <div className="h-4 w-4/5 animate-pulse rounded bg-[#efe7da]" />
          </div>
          <div className="lg:col-span-5">
            <div className="h-64 w-full max-w-sm animate-pulse rounded-2xl bg-[#efe4d4]" />
          </div>
        </div>
      </div>
    </main>
  );
}

/* -------------------------------------------------------------------------- */
/*  Main content                                                              */
/* -------------------------------------------------------------------------- */

async function ServiceDetailsContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const service = getServiceDetailBySlug(slug);

  if (!service) {
    notFound();
  }

  const coachInitials = service.leadCoach.name
    .split(" ")
    .map((part: string) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <main className="min-h-screen bg-[#fdfbf7] text-[#3a2a1e]">
      {/* ------------------------------ Hero ------------------------------ */}
      <section className="relative isolate overflow-hidden border-b border-[#e8dfd1] bg-[#f5efe6]">
        <div className="grid md:min-h-[480px] md:grid-cols-2 lg:min-h-[520px]">
          {/* Text column (below image on mobile, left on desktop) */}
          <div className="order-2 flex flex-col justify-center px-6 py-8 sm:px-10 md:order-1 md:py-12 md:pl-[max(2.5rem,calc((100vw_-_72rem)/2_+_2.5rem))] md:pr-10">
            <BackLink className="mb-8 hidden md:inline-flex" />

            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9b7a5c]">
              Wellness Service
            </p>
            <h1 className="max-w-xl font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-[#3a2a1e] sm:text-5xl lg:text-[56px]">
              {service.title}
            </h1>
          </div>

          {/* Image column (top on mobile, right on desktop) */}
          <div className="relative order-1 h-[260px] w-full bg-[#e9dfd2] sm:h-[340px] md:order-2 md:h-full">
            {service.heroImageUrl ? (
              <Image
                src={service.heroImageUrl}
                alt={service.title}
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover object-center"
              />
            ) : null}

            {/* Soft fade where the image meets the text column (desktop only) */}
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-[#f5efe6] to-transparent md:block"
            />

            {/* Back button over image (mobile only) */}
            <BackLink className="absolute left-4 top-4 inline-flex md:hidden" />
          </div>
        </div>
      </section>

      {/* --------------------------- Main content -------------------------- */}
      <section className="mx-auto max-w-6xl px-6 py-12 sm:px-10 md:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left column */}
          <div className="lg:col-span-7">
            <h2 className="font-serif text-2xl font-semibold text-[#3a2a1e] sm:text-3xl">
              {service.overviewHeading}
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#5c4b3e] sm:text-[15px] sm:leading-8">
              {service.overviewDescription}
            </p>

            {/* Features */}
            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {service.features.map((feature) => (
                <li
                  key={feature.id}
                  className="flex items-center gap-3 rounded-xl border border-[#eee5d8] bg-white/60 px-4 py-3 text-sm font-semibold text-[#3a2a1e]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f3eadb] text-[#9b7a5c]">
                    <FeatureIcon icon={feature.icon} />
                  </span>
                  <span>{feature.label}</span>
                </li>
              ))}
            </ul>

            {/* Lead coach */}
            <div className="mt-12">
              <h3 className="font-serif text-xl font-semibold text-[#3a2a1e] sm:text-2xl">
                Meet the Lead Coach
              </h3>

              <div className="mt-5 flex items-center gap-5 rounded-2xl border border-[#eee5d8] bg-white/60 p-5">
                <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#e3d8c8] bg-[#efe7da] sm:h-24 sm:w-24">
                  {service.leadCoach.avatarUrl ? (
                    <Image
                      src={service.leadCoach.avatarUrl}
                      alt={service.leadCoach.name}
                      fill
                      sizes="96px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <span className="font-serif text-xl font-semibold text-[#9b7a5c]">
                      {coachInitials}
                    </span>
                  )}
                </div>

                <div className="min-w-0">
                  <p className="text-base font-bold text-[#3a2a1e] sm:text-lg">
                    {service.leadCoach.name}
                  </p>
                  <p className="mt-1 text-sm italic leading-relaxed text-[#5c4b3e]">
                    “{service.leadCoach.quote}”
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column */}
          <aside className="lg:col-span-5">
            <div className="flex flex-col items-stretch lg:sticky lg:top-8 lg:items-center">
              <div className="w-full rounded-2xl bg-[#efe4d4] p-7 shadow-sm sm:p-8 lg:max-w-sm">
                <h2 className="font-serif text-xl font-semibold text-[#3a2a1e]">
                  Key Information
                </h2>

                <dl className="mt-5 divide-y divide-[#e0d3bf]">
                  {service.keyInformation.map((item) => (
                    <div key={item.label} className="py-3 first:pt-0 last:pb-0">
                      <dt className="text-xs font-semibold uppercase tracking-wide text-[#9b7a5c]">
                        {item.label}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#3a2a1e]">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <button
                type="button"
                className="mt-5 w-full rounded-full bg-[#4a2e16] px-8 py-3.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#382210] focus:outline-none focus:ring-2 focus:ring-[#4a2e16]/40 lg:max-w-sm"
              >
                {service.ctaText}
              </button>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function ServiceDetailsPage({ params }: ServiceDetailsPageProps) {
  return (
    <Suspense fallback={<ServiceDetailsSkeleton />}>
      <ServiceDetailsContent params={params} />
    </Suspense>
  );
}