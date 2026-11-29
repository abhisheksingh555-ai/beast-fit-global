"use client";

import React, { useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon } from "@hugeicons/core-free-icons";

interface ImpactStat {
  id: string;
  target: number;
  suffix?: string;
  decimals?: number;
  label: string;
  showStar?: boolean;
}

const IMPACT_STATS: ImpactStat[] = [
  {
    id: "clients",
    target: 5000,
    suffix: "+",
    decimals: 0,
    label: "Clients Transformed",
  },
  {
    id: "satisfaction",
    target: 98,
    suffix: "%",
    decimals: 0,
    label: "Client Satisfaction",
  },
  {
    id: "coaches",
    target: 20,
    suffix: "+",
    decimals: 0,
    label: "Expert Coaches",
  },
  {
    id: "rating",
    target: 4.9,
    decimals: 1,
    label: "Average Rating",
    showStar: true,
  },
];

function AnimatedCounter({
  target,
  suffix = "",
  decimals = 0,
  showStar = false,
  isInView,
  delay = 0,
}: {
  target: number;
  suffix?: string;
  decimals?: number;
  showStar?: boolean;
  isInView: boolean;
  delay?: number;
}) {
  const count = useMotionValue(0);

  const formattedValue = useTransform(count, (latest) => {
    const num =
      decimals > 0 ? latest.toFixed(decimals) : Math.round(latest).toLocaleString();
    return `${num}${suffix}`;
  });

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(count, target, {
      duration: 1.8,
      delay,
      ease: [0.22, 1, 0.36, 1],
    });

    return () => controls.stop();
  }, [isInView, count, target, delay]);

  return (
    <div className="inline-flex items-center justify-center gap-1.5 font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#2d180a]">
      <motion.span>{formattedValue}</motion.span>
      {showStar && (
        <motion.span
          initial={{ scale: 0, rotate: -35 }}
          animate={
            isInView
              ? { scale: 1, rotate: 0 }
              : { scale: 0, rotate: -35 }
          }
          transition={{
            type: "spring",
            stiffness: 360,
            damping: 18,
            delay: delay + 0.65,
          }}
          className="inline-flex text-[#6b3918]"
          aria-hidden="true"
        >
          <HugeiconsIcon
            icon={StarIcon}
            size={26}
            strokeWidth={1.5}
            className="fill-[#6b3918] text-[#6b3918]"
          />
        </motion.span>
      )}
    </div>
  );
}

export default function OurImpact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: "some" });

  return (
    <section
      ref={sectionRef}
      aria-labelledby="our-impact-heading"
      className="w-full py-8 px-4 sm:px-6 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-6xl mx-auto rounded-[28px] bg-[#f2e3d2] border border-[#e3ceb7] shadow-[0_14px_36px_-14px_rgba(78,42,18,0.14)] p-5 sm:p-7 lg:p-8"
      >
        {/* Heading */}
        <motion.h2
          id="our-impact-heading"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="text-center font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#2d180a] mb-5"
        >
          Our Impact
        </motion.h2>

        {/* Inner Soft Inset Panel */}
        <div className="rounded-[20px] bg-[#fbf6f0]/85 border border-[#e7d4bf] px-4 py-6 sm:px-8 sm:py-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#dcc4aa]">
            {IMPACT_STATS.map((stat, index) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 16 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
                }
                transition={{
                  duration: 0.55,
                  delay: 0.18 + index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                className="flex flex-col items-center justify-center text-center py-4 sm:py-3 px-4 transition-colors"
              >
                <AnimatedCounter
                  target={stat.target}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                  showStar={stat.showStar}
                  isInView={isInView}
                  delay={0.2 + index * 0.12}
                />
                <p className="mt-1.5 text-sm sm:text-[15px] font-medium text-[#4f3320]">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}