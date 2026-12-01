export interface MembershipPlan {
  id: string;
  slug: string;
  name: string;
  price: string;
  billingCycle: string;
  badge?: string;
  highlighted?: boolean;
  features: string[];
  ctaLabel: string;
}

export const membershipPlans: MembershipPlan[] = [
  {
    id: "starter",
    slug: "starter",
    name: "Starter",
    price: "₹1,499",
    billingCycle: "/ one-time*",
    features: [
      "Starter fitness program",
      "Digital workout plan",
      "Client dashboard access",
    ],
    ctaLabel: "Choose Starter",
  },
  {
    id: "transformation",
    slug: "transformation",
    name: "Transformation",
    price: "₹2,499",
    billingCycle: "/ month*",
    badge: "POPULAR",
    highlighted: true,
    features: [
      "Personalized workout plan",
      "Dietitian guidance",
      "Scheduled online sessions",
      "Progress check-ins",
    ],
    ctaLabel: "Start Monthly Plan",
  },
  {
    id: "personal-coaching",
    slug: "personal-coaching",
    name: "Personal Coaching",
    price: "₹3,999",
    billingCycle: "/ month*",
    features: [
      "One-to-one coach support",
      "Diet plan updates",
      "Priority session booking",
      "Progress review",
    ],
    ctaLabel: "Choose Coaching",
  },
];