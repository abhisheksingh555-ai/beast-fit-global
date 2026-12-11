import { Suspense } from "react";
import { membershipPlans } from "@/components/membership/memberships";
import CheckoutClient from "./CheckoutClient";

export function generateStaticParams() {
  return membershipPlans.map((plan) => ({
    slug: plan.slug,
  }));
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full bg-[#F2E3D2] px-4 py-12 text-center text-sm text-[#765C49]">
          Loading checkout...
        </div>
      }
    >
      <CheckoutClient />
    </Suspense>
  );
}