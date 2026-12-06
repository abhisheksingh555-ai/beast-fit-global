
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";
import OurImpact from "@/components/impact/our-impact";

const mindBodyPillars = [
  "Mindful Movement",
  "Supportive Community",
  "Personalized Care",
  "Holistic & Grounded Care",
];

const TEAM_IMAGE =
  "https://avatars.githubusercontent.com/u/245336511?s=400&u=cd501acb4a0f02e0c212c188705bf006e997ee12&v=4";

function StoryImage({
  alt,
  priority = false,
}: {
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl border border-[#D8BFA8] bg-[#FAF1E8]">
      <Image
        src={TEAM_IMAGE}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-contain object-center p-3"
        unoptimized
      />
    </div>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#2C1D13] md:text-4xl">
      {children}
    </h2>
  );
}

function SectionText({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm leading-7 text-[#6E5442] md:text-base">
      {children}
    </p>
  );
}

export default function StoryApproachSection() {
  return (
    <section className="bg-[#F2E3D2] px-5 py-14 text-[#2C1D13] md:px-10 md:py-20 lg:px-20">
      <div className="mx-auto max-w-6xl space-y-16 md:space-y-24">

        {/* Our Story */}
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
          <div className="rounded-3xl bg-[#FAF1E8] p-3 shadow-sm md:p-4">
            <StoryImage
              priority
              alt="Our team standing together in a bright studio"
            />
          </div>

          <div className="space-y-5">
            <SectionHeading>
              Our Story &amp;
              <br />
              Mission
            </SectionHeading>

            <SectionText>
              We started with a simple mission: to create a welcoming,
              inspiring space that supports a stronger, healthier, and more
              balanced lifestyle every single day.
            </SectionText>

            <SectionText>
              Our purpose is to bring together thoughtful guidance, consistent
              habits, and genuine connection so wellness feels natural and
              sustainable.
            </SectionText>

            <SectionText>
              Through every session and conversation, we aim to empower you to
              build lasting strength, calm focus, and a healthier way of living.
            </SectionText>
          </div>
        </div>

        {/* Holistic Approach */}
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
          <div className="rounded-3xl bg-[#FAF1E8] p-3 shadow-sm md:p-4">
            <StoryImage
              alt="Coaches guiding a mindful movement session"
            />
          </div>

          <div className="space-y-5">
            <SectionHeading>
              Holistic Mind-Body
              <br />
              Approach
            </SectionHeading>

            <SectionText>
              Our holistic mind-body approach blends physical movement,
              mental clarity, and everyday care rooted in our core values:
            </SectionText>

            <ul className="space-y-3 pt-1">
              {mindBodyPillars.map((pillar) => (
                <li
                  key={pillar}
                  className="flex items-center gap-3 text-sm font-medium text-[#3B1E0E] md:text-base"
                >
                  <HugeiconsIcon
                    icon={CheckmarkCircle02Icon}
                    size={20}
                    strokeWidth={2}
                    className="shrink-0 text-[#743D1D]"
                  />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Nourishment & Balance */}
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
          <div className="order-2 space-y-5 md:order-1">
            <SectionHeading>
              Nourishment &amp; Balance
            </SectionHeading>

            <SectionText>
              True wellness goes beyond workouts—it is shaped by what
              nourishes your body, restores your energy, and keeps your
              routine in balance.
            </SectionText>

            <SectionText>
              We encourage simple, wholesome choices, mindful rest, and
              steady daily habits that support long-term vitality without
              extremes.
            </SectionText>
          </div>

          <div className="order-1 rounded-3xl bg-[#FAF1E8] p-3 shadow-sm md:order-2 md:p-4">
            <StoryImage
              alt="Fresh herbs, nuts, warm drinks, and a rolled mat on a wooden table"
            />
          </div>
        </div>

      </div>
      <OurImpact/>
    </section>
  );
}
