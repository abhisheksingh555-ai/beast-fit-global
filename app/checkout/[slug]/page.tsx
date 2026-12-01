
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkCircle02Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";
import { membershipPlans } from "@/components/membership/memberships";

interface MembershipPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return membershipPlans.map((plan) => ({
    slug: plan.slug,
  }));
}

export async function generateMetadata({
  params,
}: MembershipPageProps) {
  const { slug } = await params;

  const plan = membershipPlans.find(
    (item) => item.slug === slug
  );

  if (!plan) {
    return {
      title: "Membership Not Found",
    };
  }

  return {
    title: `${plan.name} Membership`,
    description: `Explore the ${plan.name} fitness membership plan.`,
  };
}

// Loading fallback
function MembershipLoading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#F2E3D2]">
      <p className="font-serif text-lg text-[#743D1D]">
        Loading membership details...
      </p>
    </div>
  );
}

// Dynamic membership content
async function MembershipContent({
  params,
}: MembershipPageProps) {
  const { slug } = await params;

  const plan = membershipPlans.find(
    (item) => item.slug === slug
  );

  if (!plan) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F2E3D2] px-5 py-10 text-[#2C1D13] md:px-10 md:py-14">
      <div className="mx-auto max-w-6xl">

        {/* Back button */}
        <Link
          href="/membership"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-[#743D1D] transition-colors hover:text-[#9C582C]"
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} size={18} />
          All membership plans
        </Link>

        <div className="grid items-start gap-7 lg:grid-cols-[1fr_0.78fr] lg:gap-12">

          {/* Plan information */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9C582C]">
              Your training plan
            </p>

            <h1 className="mt-2 font-serif text-4xl font-bold md:text-6xl">
              {plan.name}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-7 text-[#765C49]">
              Build a routine that works for you with the {plan.name} plan. Here’s what’s included to help you stay consistent and make progress.
            </p>

            <div className="mt-7 rounded-2xl border border-[#D8BFA8] bg-[#FAF1E8] p-5 md:p-6">
              <h2 className="text-xl font-bold">
                Included in your plan
              </h2>

              <ul className="mt-4 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-sm leading-6 text-[#472D1B] md:text-base"
                  >
                    <HugeiconsIcon
                      icon={CheckmarkCircle02Icon}
                      size={22}
                      className="shrink-0 text-[#9C582C]"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Pricing card */}
          <div className="relative overflow-hidden rounded-3xl border border-[#D8BFA8] bg-[#FAF1E8] p-6 shadow-[0_18px_50px_-24px_rgba(78,42,18,0.35)] md:p-8">
            <div className="pointer-events-none absolute -right-12 -top-12 size-40 rounded-full bg-[#E8C9A3]/60 blur-3xl" />
            <div className="relative">

            {plan.badge && (
              <span className="inline-flex rounded-full bg-[#C58A55] px-4 py-1.5 text-xs font-bold tracking-wider text-white">
                {plan.badge}
              </span>
            )}

            <h2 className="mt-4 text-xl font-bold">
              Membership summary
            </h2>

            <div className="mt-5 flex items-baseline gap-2">
              <span className="font-serif text-4xl font-bold text-[#743D1D] md:text-5xl">
                {plan.price}
              </span>

              <span className="text-sm text-[#876C57]">
                {plan.billingCycle}
              </span>
            </div>

            <div className="my-5 border-t border-[#D8BFA8]" />

            <p className="text-sm leading-6 text-[#765C49]">
              Everything listed here is included with your {plan.name} plan.
            </p>

            <Link
              href={`/checkout/${plan.slug}`}
              className="mt-6 flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-b from-[#9C582C] to-[#743D1D] px-5 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:brightness-110"
            >
              Continue to Checkout

              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={19}
              />
            </Link>

            <p className="mt-4 text-center text-xs text-[#876C57]">
              Ready when you are. Your next step starts here.
            </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

// Main page
export default function MembershipPage({
  params,
}: MembershipPageProps) {
  return (
    <Suspense fallback={<MembershipLoading />}>
      <MembershipContent params={params} />
    </Suspense>
  );
}
