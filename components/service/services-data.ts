
import type { StaticImageData } from "next/image";

/* =========================================================
   SERVICE TYPES
========================================================= */

export type ServiceCategory =
  | "All"
  | "Plans"
  | "Specialized"
  | "Management"
  | "Support";

export type ServiceIconType =
  | "utensils"
  | "runner"
  | "scales";

export type ServiceRow = 1 | 2 | 3 | 4 | 5;

export interface WellnessService {
  id: string;
  slug: string;

  title: string;
  subtitle?: string;
  description?: string;

  category: Exclude<ServiceCategory, "All">;

  // Layout configuration
  row?: ServiceRow;
  colSpan?: 1 | 2 | 3;

  // Visual configuration
  iconType?: ServiceIconType;
  image?: StaticImageData | string;
  imageAlt?: string;

  // CTA configuration
  showLearnMore?: boolean;
  learnMoreLabel?: string;
  href?: string;

  // Display configuration
  featured?: boolean;
  className?: string;
}

/* =========================================================
   SERVICE DETAIL TYPES
========================================================= */

export interface WorkoutFeatureItem {
  id: string;
  label: string;
  icon:
    | "dumbbell"
    | "chart"
    | "runner"
    | "calendar"
    | "sliders";
}

export interface KeyInformationItem {
  label: string;
  value: string;
}

export interface LeadCoachInfo {
  name: string;
  quote: string;
  avatarUrl: string;
}

export interface ServiceDetailData {
  serviceId: string;
  title: string;
  heroImageUrl: string;

  overviewHeading: string;
  overviewDescription: string;

  features: WorkoutFeatureItem[];
  keyInformation: KeyInformationItem[];

  ctaText: string;
  leadCoach: LeadCoachInfo;
}

/* =========================================================
   SERVICE CATEGORIES
========================================================= */

export const CATEGORIES: ServiceCategory[] = [
  "All",
  "Plans",
  "Specialized",
  "Management",
  "Support",
];

/* =========================================================
   WELLNESS SERVICES
========================================================= */

export const WELLNESS_SERVICES: WellnessService[] = [
  // ------------------------------------
  // ROW 1: PLANS & CORE GOALS
  // ------------------------------------

  {
    id: "customized-diet-plan",
    slug: "customized-diet-plan",
    title: "Customized Diet Plan",
    subtitle: "Personalized nutrition for your goals",
    category: "Plans",
    row: 1,
    iconType: "utensils",
    href: "/services/customized-diet-plan",
  },
  {
    id: "customized-workout-plan",
    slug: "customized-workout-plan",
    title: "Customized Workout Plan",
    subtitle: "Customized workout for your goals",
    category: "Plans",
    row: 1,
    iconType: "runner",
    href: "/services/customized-workout-plan",
  },
  {
    id: "weight-loss-gain",
    slug: "weight-loss-gain",
    title: "Weight Loss / Weight Gain",
    subtitle: "Sustainable body transformation",
    category: "Plans",
    row: 1,
    image: "/images/wellness/weight-loss-runner.png",
    imageAlt: "Fitness and weight management",
    href: "/services/weight-loss-gain",
  },
  {
    id: "muscle-building",
    slug: "muscle-building",
    title: "Muscle Building",
    subtitle: "Strength and hypertrophy conditioning",
    category: "Plans",
    row: 1,
    image: "/images/wellness/muscle-building.png",
    imageAlt: "Muscle building and strength training",
    href: "/services/muscle-building",
  },

  // ------------------------------------
  // ROW 2: SPECIALIZED CARE
  // ------------------------------------

  {
    id: "special-population-care",
    slug: "special-population-care",
    title: "Special Population Care",
    subtitle: "Tailored programs for unique needs",
    category: "Specialized",
    row: 2,
    href: "/services/special-population-care",
  },
  {
    id: "fertility-reproductive-wellness",
    slug: "fertility-reproductive-wellness",
    title: "Fertility & Reproductive Wellness",
    subtitle: "Personalized reproductive wellness support",
    category: "Specialized",
    row: 2,
    image: "/images/wellness/fertility-wellness.png",
    imageAlt: "Reproductive wellness",
    href: "/services/fertility-reproductive-wellness",
  },
  {
    id: "womens-special-health",
    slug: "womens-special-health",
    title: "Women's Special Health Support",
    subtitle: "Dedicated women's wellness programs",
    category: "Specialized",
    row: 2,
    image: "/images/wellness/womens-health.png",
    imageAlt: "Women's health and wellness",
    href: "/services/womens-special-health",
  },
  {
    id: "menopause-wellness",
    slug: "menopause-wellness",
    title: "Menopause & Perimenopause Wellness",
    subtitle: "Support through every stage of transition",
    category: "Specialized",
    row: 2,
    showLearnMore: true,
    href: "/services/menopause-wellness",
  },
  {
    id: "teenage-exercise-support",
    slug: "teenage-exercise-support",
    title: "Teenage Exercise Support",
    subtitle: "Age-appropriate fitness and movement",
    category: "Specialized",
    row: 2,
    showLearnMore: true,
    href: "/services/teenage-exercise-support",
  },

  // ------------------------------------
  // ROW 3: CONDITION MANAGEMENT
  // ------------------------------------

  {
    id: "pcod-pcos",
    slug: "pcod-pcos",
    title: "PCOD / PCOS",
    subtitle: "Holistic wellness support",
    category: "Management",
    row: 3,
    href: "/services/pcod-pcos",
  },
  {
    id: "blood-pressure",
    slug: "blood-pressure",
    title: "Blood Pressure (BP)",
    subtitle: "Blood pressure management support",
    category: "Management",
    row: 3,
    href: "/services/blood-pressure",
  },
  {
    id: "thyroid-management",
    slug: "thyroid-management",
    title: "Thyroid Management",
    subtitle: "Yoga and exercise support",
    category: "Management",
    row: 3,
    colSpan: 2,
    showLearnMore: true,
    href: "/services/thyroid-management",
  },
  {
    id: "diabetes-management",
    slug: "diabetes-management",
    title: "Type I & II Diabetes",
    subtitle: "Blood sugar and metabolic wellness",
    category: "Management",
    row: 3,
    iconType: "scales",
    href: "/services/diabetes-management",
  },
  {
    id: "obesity-management",
    slug: "obesity-management",
    title: "Obesity Management",
    subtitle: "Structured weight management support",
    category: "Management",
    row: 3,
    showLearnMore: true,
    href: "/services/obesity-management",
  },

  // ------------------------------------
  // ROW 4: SCHEDULING & SESSION FORMATS
  // ------------------------------------

  {
    id: "weekly-diet-plan",
    slug: "weekly-diet-plan",
    title: "Weekly Diet Plan",
    subtitle: "Structured weekly nutrition guidance",
    category: "Plans",
    row: 4,
    href: "/services/weekly-diet-plan",
  },
  {
    id: "daily-live-classes",
    slug: "daily-live-classes",
    title: "Daily Live & Recorded Classes",
    subtitle: "Live and recorded sessions",
    category: "Support",
    row: 4,
    href: "/services/daily-live-classes",
  },
  {
    id: "flexible-timings",
    slug: "flexible-timings",
    title: "Flexible Timings",
    subtitle: "Schedules built around your day",
    category: "Support",
    row: 4,
    href: "/services/flexible-timings",
  },
  {
    id: "one-to-one-sessions",
    slug: "one-to-one-sessions",
    title: "One-to-One Sessions",
    subtitle: "Dedicated personal coaching",
    category: "Support",
    row: 4,
    href: "/services/one-to-one-sessions",
  },
  {
    id: "one-to-one-consultation",
    slug: "one-to-one-consultation",
    title: "One-to-One Consultations",
    subtitle: "Personalized progress reviews",
    category: "Support",
    row: 4,
    href: "/services/one-to-one-consultation",
  },
  {
    id: "group-sessions-support",
    slug: "group-sessions-support",
    title: "Group Sessions",
    subtitle: "Community workouts and support",
    category: "Support",
    row: 4,
    href: "/services/group-sessions",
  },

  // ------------------------------------
  // ROW 5: ONGOING SUPPORT & COMMUNITY
  // ------------------------------------

  {
    id: "group-sessions-community",
    slug: "group-sessions-community",
    title: "Group Sessions",
    subtitle: "Interactive group wellness",
    category: "Support",
    row: 5,
    href: "/services/group-sessions",
  },
  {
    id: "whatsapp-call-support",
    slug: "whatsapp-call-support",
    title: "24/7 WhatsApp Chat & Call Support",
    subtitle: "Direct guidance whenever you need",
    category: "Support",
    row: 5,
    showLearnMore: true,
    href: "/services/whatsapp-call-support",
  },
  {
    id: "monthly-progress-report",
    slug: "monthly-progress-report",
    title: "Monthly Progress Report & Certificate",
    subtitle: "Monthly tracking and milestones",
    category: "Support",
    row: 5,
    showLearnMore: true,
    href: "/services/monthly-progress-report",
  },
  {
    id: "exercise-challenges",
    slug: "exercise-challenges",
    title: "Exercise Activities & Challenges",
    subtitle: "Engaging fitness challenges",
    category: "Support",
    row: 5,
    href: "/services/exercise-challenges",
  },
  {
    id: "weekend-special-programs",
    slug: "weekend-special-programs",
    title: "Weekend Special Programs",
    subtitle: "Special weekend wellness sessions",
    category: "Support",
    row: 5,
    href: "/services/weekend-special-programs",
  },
  {
    id: "overall-fitness-support",
    slug: "overall-fitness-support",
    title: "Overall Fitness & Wellness Support",
    subtitle: "Comprehensive fitness programs",
    category: "Support",
    row: 5,
    showLearnMore: true,
    href: "/services/overall-fitness-support",
  },
];

/* =========================================================
   SERVICE DETAILS
   Add details for each service using its slug as the key.
========================================================= */

export const SERVICE_DETAILS: Record<string, ServiceDetailData> = {
  "customized-workout-plan": {
    serviceId: "customized-workout-plan",
    title: "Customized Workout Plan",

    heroImageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5sFqhp8JW95WH6EElhxRaxiZEi5qnjijiy472y_1_QQ&s=10",

    overviewHeading: "Our Customized Workout Plan",

    overviewDescription:
      "Our Customized Workout Plan is tailored to your unique body, lifestyle, and fitness goals. Whether you are aiming for weight loss, muscle building, or overall strength and conditioning, our expert coaches design a progressive plan that evolves with you. We focus on sustainable, effective movements that fit your schedule and equipment availability.",

    features: [
      {
        id: "goal-assessment",
        label: "Personalized Goal Assessment",
        icon: "dumbbell",
      },
      {
        id: "progressive-overload",
        label: "Progressive Overload Strategy",
        icon: "chart",
      },
      {
        id: "form-guidance",
        label: "Form & Technique Guidance",
        icon: "runner",
      },
      {
        id: "schedule-integration",
        label: "Flexible Schedule Integration",
        icon: "calendar",
      },
      {
        id: "plan-adjustments",
        label: "Regular Plan Adjustments",
        icon: "sliders",
      },
    ],

    keyInformation: [
      {
        label: "Duration",
        value: "4, 8, or 12 Week Plans",
      },
      {
        label: "Intensity",
        value: "Tailored to Individual",
      },
      {
        label: "Focus",
        value: "Strength & Conditioning",
      },
      {
        label: "Category",
        value: "Customized Plan",
      },
    ],

    ctaText: "Get Your Plan",

    leadCoach: {
      name: "Sarah Jenkins",
      quote:
        "Consistency is key. Let’s build your strength together.",
      avatarUrl: "/images/wellness/coach-sarah-jenkins.jpg",
    },
  },
};

/* =========================================================
   HELPER FUNCTIONS
========================================================= */

/**
 * Get services by category.
 * Optionally limit the number of returned services.
 */
export const getWellnessServices = (
  category: ServiceCategory = "All",
  limit?: number
): WellnessService[] => {
  const filteredServices =
    category === "All"
      ? WELLNESS_SERVICES
      : WELLNESS_SERVICES.filter(
          (service) => service.category === category
        );

  return typeof limit === "number"
    ? filteredServices.slice(0, limit)
    : filteredServices;
};

/**
 * Get a single service card by slug.
 */
export const getWellnessServiceBySlug = (
  slug: string
): WellnessService | undefined => {
  return WELLNESS_SERVICES.find(
    (service) => service.slug === slug
  );
};

/**
 * Get service detail data by slug.
 */
export const getServiceDetailBySlug = (
  slug: string
): ServiceDetailData | undefined => {
  return SERVICE_DETAILS[slug];
};
