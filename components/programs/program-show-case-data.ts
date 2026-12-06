
import {
  Dumbbell01Icon,
  WorkoutSportIcon,
  Yoga01Icon,
  Apple01Icon,
  Activity01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";

export type ProgramSlug =
  | "fitness-programs"
  | "muscle-strength"
  | "home-fitness"
  | "nutrition-guidance"
  | "mobility-active-ageing"
  | "personal-coaching";

export const programs = [
  {
    slug: "fitness-programs",
    title: "Weight Management",
    name: "Find Your Balance",
    heroTitle: "Transform Your Body, Transform Your Life",
    heroDescription:
      "Discover a healthier, stronger and more confident you with personalized fitness guidance and sustainable lifestyle habits.",
    description:
      "Your weight management journey is about more than just numbers on a scale. Build healthier habits, improve your fitness and create a lifestyle that supports long-term well-being.",
    shortDescription: "Lose fat and stay fit",
    icon: Dumbbell01Icon,
    image: "/show_case_01.png",
    category: "Fitness",
    duration: "Flexible Program",
    level: "All Fitness Levels",
    highlights: [
      "Personalized fitness and workout recommendations",
      "Sustainable weight management strategies",
      "Healthy lifestyle and habit development",
      "Progress tracking and fitness guidance",
      "Expert support throughout your journey",
    ],
    benefits: [
      {
        title: "Sustainable Results",
        description:
          "Build realistic habits that support your long-term health and fitness goals.",
      },
      {
        title: "Personalized Approach",
        description:
          "Follow a fitness approach designed around your individual goals and lifestyle.",
      },
      {
        title: "Expert Guidance",
        description:
          "Get professional support and motivation throughout your transformation.",
      },
    ],
    related: [
      "muscle-strength",
      "home-fitness",
      "nutrition-guidance",
    ],
  },

  {
    slug: "muscle-strength",
    title: "Muscle & Strength",
    name: "Build Your Strength",
    heroTitle: "Get Stronger. Feel More Powerful.",
    heroDescription:
      "Build muscle, improve endurance and develop a stronger body through structured strength training.",
    description:
      "Take your fitness to the next level with a structured strength-building approach. Focus on progressive training, proper movement and consistent improvement.",
    shortDescription: "Build strength & performance",
    icon: WorkoutSportIcon,
    image: "/show_case_02.png",
    category: "Fitness",
    duration: "Flexible Program",
    level: "Beginner to Advanced",
    highlights: [
      "Strength-focused workout routines",
      "Muscle development guidance",
      "Progressive training approach",
      "Exercise form and technique guidance",
      "Performance and progress tracking",
    ],
    benefits: [
      {
        title: "Build Muscle",
        description:
          "Develop strength through structured and progressive training.",
      },
      {
        title: "Improve Performance",
        description:
          "Work on endurance, strength and overall physical capacity.",
      },
      {
        title: "Train With Purpose",
        description:
          "Follow a focused approach to achieve your fitness goals.",
      },
    ],
    related: [
      "fitness-programs",
      "home-fitness",
      "personal-coaching",
    ],
  },

  {
    slug: "home-fitness",
    title: "Home Fitness",
    name: "Fitness On Your Terms",
    heroTitle: "Your Fitness Journey Starts at Home",
    heroDescription:
      "Stay active, build strength and achieve your goals with convenient home-based fitness routines.",
    description:
      "You don't need a gym to start transforming your lifestyle. Discover convenient workout routines that fit your schedule, available space and fitness level.",
    shortDescription: "Train anywhere, anytime",
    icon: Yoga01Icon,
    image: "/show_case_03.png",
    category: "Fitness",
    duration: "Flexible Schedule",
    level: "All Fitness Levels",
    highlights: [
      "Home-friendly workout routines",
      "Minimal-equipment exercise options",
      "Flexible training schedules",
      "Full-body fitness sessions",
      "Consistency and progress guidance",
    ],
    benefits: [
      {
        title: "Workout Anywhere",
        description:
          "Enjoy convenient fitness sessions from the comfort of your home.",
      },
      {
        title: "Flexible Schedule",
        description:
          "Make exercise fit naturally into your daily routine.",
      },
      {
        title: "Simple & Effective",
        description:
          "Follow practical workouts designed around your needs.",
      },
    ],
    related: [
      "fitness-programs",
      "muscle-strength",
      "personal-coaching",
    ],
  },

  {
    slug: "nutrition-guidance",
    title: "Nutrition Guidance",
    name: "Eat Better, Live Better",
    heroTitle: "Fuel Your Body With Better Nutrition",
    heroDescription:
      "Discover balanced eating habits and personalized nutrition guidance to support your wellness goals.",
    description:
      "Good nutrition is an important part of a healthy lifestyle. Learn how to make smarter food choices, build balanced meals and develop sustainable eating habits.",
    shortDescription: "Personalized diet & meal plans",
    icon: Apple01Icon,
    image: "/show_case_04.png",
    category: "Nutrition",
    duration: "Flexible Guidance",
    level: "All Lifestyles",
    highlights: [
      "Personalized nutrition guidance",
      "Balanced meal planning",
      "Healthy everyday food choices",
      "Nutrition habits and education",
      "Goal-oriented dietary support",
    ],
    benefits: [
      {
        title: "Eat With Confidence",
        description:
          "Understand how to make healthier everyday food choices.",
      },
      {
        title: "Balanced Nutrition",
        description:
          "Build balanced meals that support your lifestyle.",
      },
      {
        title: "Healthy Habits",
        description:
          "Create practical eating habits you can maintain.",
      },
    ],
    related: [
      "fitness-programs",
      "muscle-strength",
      "personal-coaching",
    ],
  },

  {
    slug: "mobility-active-ageing",
    title: "Mobility & Active Ageing",
    name: "Move Better Every Day",
    heroTitle: "Stay Active, Flexible & Strong",
    heroDescription:
      "Improve mobility, flexibility and everyday movement with mindful fitness and wellness guidance.",
    description:
      "Movement plays an important role in maintaining an active lifestyle. Explore accessible exercises designed to support flexibility, mobility, balance and confidence.",
    shortDescription: "Stay active, flexible & strong",
    icon: Activity01Icon,
    image: "/show_case_05.png",
    category: "Wellness",
    duration: "Flexible Sessions",
    level: "Adaptable to Your Needs",
    highlights: [
      "Mobility-focused exercises",
      "Flexibility and stretching routines",
      "Balance and movement practice",
      "Low-impact fitness options",
      "Everyday movement guidance",
    ],
    benefits: [
      {
        title: "Move With Confidence",
        description:
          "Improve everyday movement and physical confidence.",
      },
      {
        title: "Better Flexibility",
        description:
          "Make stretching and mobility part of your routine.",
      },
      {
        title: "Active Lifestyle",
        description:
          "Stay consistent with accessible movement sessions.",
      },
    ],
    related: [
      "home-fitness",
      "personal-coaching",
      "fitness-programs",
    ],
  },

  {
    slug: "personal-coaching",
    title: "Personal Coaching",
    name: "Your Goals, Our Guidance",
    heroTitle: "Personal Support. Meaningful Progress.",
    heroDescription:
      "Get one-to-one fitness guidance, personalized recommendations and support throughout your journey.",
    description:
      "Every fitness journey is different. Work towards your individual goals with personalized coaching, expert guidance and a plan that fits your lifestyle.",
    shortDescription: "One-to-one expert support",
    icon: UserIcon,
    image: "/show_case_06.png",
    category: "Wellness",
    duration: "One-to-One Sessions",
    level: "Personalized to You",
    highlights: [
      "Individual fitness consultation",
      "Personalized workout planning",
      "Goal-setting and progress tracking",
      "One-to-one expert guidance",
      "Ongoing motivation and support",
    ],
    benefits: [
      {
        title: "Personalized Attention",
        description:
          "Get guidance based on your individual fitness goals.",
      },
      {
        title: "Structured Progress",
        description:
          "Follow a clear and practical approach to improvement.",
      },
      {
        title: "Expert Support",
        description:
          "Stay motivated with ongoing professional guidance.",
      },
    ],
    related: [
      "muscle-strength",
      "fitness-programs",
      "nutrition-guidance",
    ],
  },
] as const;

export type Program = (typeof programs)[number];

export function getProgramBySlug(
  slug: string,
): Program | undefined {
  return programs.find((program) => program.slug === slug);
}

