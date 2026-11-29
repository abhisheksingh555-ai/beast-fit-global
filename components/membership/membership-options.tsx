"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { membershipPlans } from "./memberships";

export default function MembershipOptions() {
  return (
    <section
      aria-labelledby="membership-options-heading"
      className="w-full py-10 px-4 sm:px-6 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-6xl mx-auto rounded-[28px] bg-[#f2e3d2] border border-[#e3ceb7] shadow-[0_14px_36px_-14px_rgba(78,42,18,0.14)] p-6 sm:p-8 lg:p-10"
      >
        {/* Header */}
        <div className="mb-7 sm:mb-8">
          <h2
            id="membership-options-heading"
            className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#2d180a]"
          >
            Membership Options
          </h2>
          <p className="mt-1 text-sm sm:text-[15px] text-[#5c3d28]">
            Choose a plan that fits your goal, lifestyle and level of support.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {membershipPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.5,
                delay: 0.1 + index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              className={`relative flex flex-col justify-between rounded-[22px] p-6 sm:p-7 transition-shadow duration-300 ${
                plan.highlighted
                  ? "bg-[#f6e8d9] border-2 border-[#6b3918] shadow-[0_12px_28px_-10px_rgba(78,42,18,0.2)]"
                  : "bg-[#fbf6f0]/90 border border-[#e5d1bc] shadow-sm hover:shadow-md"
              }`}
            >
              {/* Popular Pill Badge */}
              {plan.badge && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[#42220d] px-3.5 py-1 text-[10px] font-bold tracking-wider text-[#fdf8f3] uppercase shadow-sm">
                  {plan.badge}
                </span>
              )}

              <div>
                {/* Plan Name */}
                <h3 className="font-serif text-xl sm:text-[22px] font-bold text-[#2d180a]">
                  {plan.name}
                </h3>

                {/* Price & Billing */}
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="font-serif text-3xl sm:text-[34px] font-bold tracking-tight text-[#2d180a]">
                    {plan.price}
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-[#6c4b34]">
                    {plan.billingCycle}
                  </span>
                </div>

                {/* Feature List */}
                <ul className="mt-5 space-y-2.5">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-[#472d1b]"
                    >
                      <HugeiconsIcon
                        icon={Tick02Icon}
                        size={17}
                        strokeWidth={2.4}
                        className="text-[#42220d] shrink-0 mt-0.5"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="mt-7 pt-1">
                <Link
                  href={`/checkout/${plan.slug}`}
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-b from-[#5e3419] to-[#42220d] px-5 py-3 text-sm font-semibold text-[#fdf8f3] shadow-md shadow-[#42220d]/20 transition-all duration-200 hover:brightness-110 active:scale-[0.99]"
                >
                  <span>{plan.ctaLabel}</span>
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    size={17}
                    strokeWidth={2.2}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}