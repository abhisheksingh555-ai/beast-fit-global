"use client";

import CommonHeroSection from "@/components/common/common-hero-section/common-hero-section";
import CoachShowcase from "@/components/coach-section/meet-our-coaches";


export default function AllCoaches() {
  return (
    <main className="w-full bg-[#f2e3d2] text-[#2d180a]">
      {/* Hero */}
      <CommonHeroSection
        name="Meet Our Team"
        title="Experts Who Inspire Your Transformation"
        description="Train with experienced professionals who bring knowledge, dedication and proven expertise to every step of your fitness journey."
        image="/hero-section-02.png"
        imageAlt="Beast Fit Global fitness coaching team"
        button={{
          label: "Explore Our Coaches",
          href: "#our-coaches",
        }}
      />

      {/* Coaches Section */}
      <CoachShowcase
        layout="grid"
        columns={3}
        heading="Our Professional Team"
        subheading="Meet the people behind our success."
        showStats={false}
        showViewAll={false}
      />
    </main>
  );
}
