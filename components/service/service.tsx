
"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  CATEGORIES,
  WELLNESS_SERVICES,
  type ServiceCategory,
  type WellnessService,
} from "./services-data";

/* ---------------------------------------
   Types
--------------------------------------- */

export type ServiceLayoutMode =
  | "bento"
  | "grid"
  | "scroll"
  | "mobile-scroll";

export type ServiceGridColumns = 2 | 3 | 4;

interface WellnessServicesProps {
  items?: readonly WellnessService[];

  layout?: ServiceLayoutMode;
  columns?: ServiceGridColumns;

  categories?: readonly ServiceCategory[];

  heading?: string;
  description?: string;

  showHeader?: boolean;
  showCategories?: boolean;

  defaultCategory?: ServiceCategory;

  basePath?: string;

  className?: string;

  onSelectService?: (service: WellnessService) => void;
}

interface ServiceCardProps {
  service: WellnessService;
  basePath?: string;
  className?: string;
  onSelect?: (service: WellnessService) => void;
}

/* ---------------------------------------
   Icons
--------------------------------------- */

const ServiceIcon: React.FC<{
  type?: WellnessService["iconType"];
}> = ({ type }) => {
  if (!type) return null;

  const iconClass =
    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EFE7DA] text-[#5C4E3C]";

  return (
    <div className={iconClass}>
      {type === "utensils" && (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
          <path d="M7 2v20" />
          <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
        </svg>
      )}

      {type === "runner" && (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="13" cy="4" r="2" />
          <path d="m10 10 3-2 4 3 3-1" />
          <path d="m13 8-2 5 4 3v5" />
          <path d="m11 13-4 2-3-1" />
        </svg>
      )}

      {type === "scales" && (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
          <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
          <path d="M7 21h10" />
          <path d="M12 3v18" />
          <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
        </svg>
      )}
    </div>
  );
};

/* ---------------------------------------
   Arrow Icon
--------------------------------------- */

const ArrowIcon = () => (
  <svg
    className="h-3 w-3"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </svg>
);

/* ---------------------------------------
   Service Card
--------------------------------------- */

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  basePath = "/services",
  className = "",
  onSelect,
}) => {
  const hasImage = Boolean(service.image);

  const href =
    service.href ??
    `${basePath.replace(/\/+$/, "")}/${service.slug}`;

  const cardContent = (
    <>
      {/* Main Content */}
      <div className="relative z-10 flex items-start justify-between gap-2.5">

        {/* Left Icon */}
        {service.iconType && service.iconType !== "scales" && (
          <ServiceIcon type={service.iconType} />
        )}

        {/* Title & Subtitle */}
        <div className={`min-w-0 flex-1 ${hasImage ? "pr-12" : ""}`}>
          <h3 className="font-serif text-[15px] font-bold leading-snug tracking-tight text-[#2C241B]">
            {service.title}
          </h3>

          {service.subtitle && (
            <p className="mt-1 text-[11.5px] leading-tight text-[#6B5E50]">
              {service.subtitle}
            </p>
          )}
        </div>

        {/* Scales Icon */}
        {service.iconType === "scales" && (
          <ServiceIcon type="scales" />
        )}
      </div>

      {/* Next.js Image */}
      {service.image && (
        <div className="pointer-events-none absolute bottom-0 right-0 h-[92%] w-28 select-none sm:w-32">
          <Image
            src={service.image}
            alt={service.imageAlt ?? service.title}
            fill
            sizes="128px"
            className="object-contain object-bottom opacity-95 transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}

      {/* Footer */}
      <div className="relative z-10 mt-4 flex items-center justify-between">
        <span className="text-[11px] font-medium text-[#5C4E3C]">
          {service.showLearnMore
            ? service.learnMoreLabel ?? "Learn More"
            : ""}
        </span>

        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFE8DC] text-[#4A3F32] transition-all duration-200 group-hover:translate-x-0.5 group-hover:bg-[#E2D6C3]">
          <ArrowIcon />
        </span>
      </div>
    </>
  );

  const cardClassName = `
    group relative flex min-h-[118px] h-full flex-col
    justify-between overflow-hidden rounded-xl
    border border-[#DFD5C7] bg-[#FBF8F3]
    p-4 shadow-[0_1px_2px_rgba(44,36,27,0.03)]
    transition-all duration-200
    hover:bg-[#F5EFE6] hover:shadow-md
    ${className}
  `;

  // Navigation card
  if (href) {
    return (
      <Link
        href={href}
        onClick={() => onSelect?.(service)}
        aria-label={`${service.title}${service.showLearnMore ? ", learn more" : ""}`}
        className={cardClassName}
      >
        {cardContent}
      </Link>
    );
  }

  // Interactive card without navigation
  if (onSelect) {
    return (
      <button
        type="button"
        onClick={() => onSelect(service)}
        aria-label={`Select ${service.title}`}
        className={`${cardClassName} w-full text-left`}
      >
        {cardContent}
      </button>
    );
  }

  // Non-interactive card
  return (
    <article className={cardClassName}>
      {cardContent}
    </article>
  );
};

/* ---------------------------------------
   Bento Grid Configuration
--------------------------------------- */

const BENTO_ROWS = [
  {
    row: 1,
    className: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  },
  {
    row: 2,
    className: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5",
  },
  {
    row: 3,
    className: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-6",
  },
  {
    row: 4,
    className: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6",
  },
  {
    row: 5,
    className: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6",
  },
] as const;

/* ---------------------------------------
   Wellness Services Showcase
--------------------------------------- */

export const WellnessServices: React.FC<WellnessServicesProps> = ({
  items = WELLNESS_SERVICES,

  layout = "bento",
  columns = 4,

  categories = CATEGORIES,

  heading = "Our Comprehensive Wellness Services",
  description,

  showHeader = true,
  showCategories = true,

  defaultCategory = "All",

  basePath = "/services",

  className = "",

  onSelectService,
}) => {
  const [activeCategory, setActiveCategory] =
    useState<ServiceCategory>(defaultCategory);

  /* Filter Services */
  const filteredServices = useMemo(() => {
    if (activeCategory === "All") {
      return items;
    }

    return items.filter(
      (service) => service.category === activeCategory,
    );
  }, [items, activeCategory]);

  /* Grid Columns */
  const gridColumns: Record<ServiceGridColumns, string> = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  };

  /* Container Layouts */
  const containerClasses: Record<ServiceLayoutMode, string> = {
    bento: "flex flex-col gap-3",

    grid: `grid gap-3 ${gridColumns[columns]}`,

    scroll:
      "flex flex-nowrap gap-4 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",

    "mobile-scroll": `
      flex flex-nowrap gap-4 overflow-x-auto pb-4
      snap-x snap-mandatory
      [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
      md:grid md:overflow-visible md:pb-0
      md:gap-6 ${gridColumns[columns]}
    `,
  };

  /* Card Widths */
  const cardWidthClasses: Record<ServiceLayoutMode, string> = {
    bento: "w-full",

    grid: "w-full",

    scroll: "w-[285px] shrink-0 snap-start sm:w-[320px]",

    "mobile-scroll":
      "w-[285px] shrink-0 snap-start md:w-full",
  };

  /* Render Individual Card */
  const renderCard = (service: WellnessService, extraClass = "") => (
    <ServiceCard
      key={service.id}
      service={service}
      basePath={basePath}
      onSelect={onSelectService}
      className={extraClass}
    />
  );

  /* Render Bento Rows */
  const renderBentoRows = () => {
    return BENTO_ROWS.map(({ row, className: rowClass }) => {
      const rowItems = filteredServices.filter(
        (service) => service.row === row,
      );

      if (rowItems.length === 0) return null;

      return (
        <div
          key={row}
          className={`grid gap-3 ${rowClass}`}
        >
          {rowItems.map((service) => (
            <div
              key={service.id}
              className={
                service.colSpan
                  ? `lg:col-span-${service.colSpan}`
                  : ""
              }
            >
              {renderCard(service)}
            </div>
          ))}
        </div>
      );
    });
  };

  /* Render Services */
  const renderServices = () => {
    // Original bento arrangement for All category
    if (layout === "bento" && activeCategory === "All") {
      return renderBentoRows();
    }

    // Filtered services use regular responsive grid
    if (layout === "bento" || layout === "grid") {
      return (
        <div className={containerClasses.grid}>
          {filteredServices.map((service) => renderCard(service))}
        </div>
      );
    }

    return (
      <div className={containerClasses[layout]}>
        {filteredServices.map((service) =>
          renderCard(service, cardWidthClasses[layout]),
        )}
      </div>
    );
  };

  return (
    <section
      className={`
        min-h-screen w-full bg-[#F7F1E5]
        px-4 py-12 text-[#2C241B]
        sm:px-8 lg:px-12
        ${className}
      `}
    >
      <div className="mx-auto max-w-[1400px]">

        {/* Section Header */}
        {showHeader && (
          <div className="mb-8">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-[#251E16] sm:text-4xl">
              {heading}
            </h2>

            {description && (
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#6B5E50]">
                {description}
              </p>
            )}
          </div>
        )}

        {/* Main Layout */}
        <div
          className={
            showCategories
              ? "flex flex-col gap-6 md:flex-row md:gap-8"
              : "w-full"
          }
        >

          {/* Category Navigation */}
          {showCategories && (
            <aside className="w-full shrink-0 md:w-36 md:border-r md:border-[#DFD5C7] md:pr-4">
              <nav
                aria-label="Service categories"
                className="flex gap-3 overflow-x-auto pb-2 md:flex-col md:overflow-visible md:pb-0"
              >
                {categories.map((category) => {
                  const isActive = activeCategory === category;

                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`
                        whitespace-nowrap py-1 text-left
                        font-serif text-sm transition-colors
                        sm:text-[15px]
                        ${
                          isActive
                            ? "font-bold text-[#251E16] underline decoration-[#8C7A65] underline-offset-4"
                            : "font-semibold text-[#5C4E3C] hover:text-[#251E16]"
                        }
                      `}
                    >
                      {category}
                    </button>
                  );
                })}
              </nav>
            </aside>
          )}

          {/* Services */}
          <div className="min-w-0 flex-1">
            {filteredServices.length > 0 ? (
              renderServices()
            ) : (
              <div className="rounded-xl border border-[#DFD5C7] bg-[#FBF8F3] px-5 py-12 text-center">
                <p className="font-serif text-lg font-bold text-[#2C241B]">
                  No services found
                </p>

                <p className="mt-2 text-sm text-[#6B5E50]">
                  There are currently no services in this category.
                </p>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default WellnessServices;
