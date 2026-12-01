
import CommonHeroSection from "@/components/common/common-hero-section/common-hero-section";
import SocialMediaIcon from "@/components/social-media/social-media";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Mail01Icon,
  Call02Icon,
  WhatsappIcon,
  ArrowUpRight01Icon,
} from "@hugeicons/core-free-icons";

const contactDetails = [
  {
    title: "Email Us",
    subtitle: "For general enquiries",
    value: "hello@yourdomain.com",
    href: "mailto:hello@yourdomain.com",
    icon: Mail01Icon,
  },
  {
    title: "Call Us",
    subtitle: "Let's have a conversation",
    value: "+91 XXXXX XXXXX",
    href: "tel:+91XXXXXXXXXX",
    icon: Call02Icon,
  },
  {
    title: "WhatsApp",
    subtitle: "Quick questions? Chat with us",
    value: "Message us directly",
    href: "https://wa.me/91XXXXXXXXXX",
    icon: WhatsappIcon,
  },
];

export default function Contact() {
  return (
    <main className="bg-[#F2E3D2] text-[#2C1D13]">
      <CommonHeroSection
        name="Contact"
        title="Let's start a conversation"
        description="Have a question, an idea, or something exciting in mind? We'd love to hear from you. Reach out and let's make something happen."
        image="/hero-section-02.png"
        imageAlt="Contact us"
      />

      <section className="px-5 py-10 md:px-10 md:py-12 lg:px-20">
        <div className="mx-auto max-w-7xl">

          {/* Section heading */}
          <div className="mb-7 max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-[#2C1D13] md:text-4xl">
              We&apos;d love to hear from you.
            </h2>

            <p className="mt-3 leading-7 text-[#765C49]">
              Whether you have a question, need assistance, or simply want
              to connect, our doors are always open.
            </p>
          </div>

          {/* Contact cards */}
          <div className="grid gap-4 md:grid-cols-3">
            {contactDetails.map((item) => (
              <a
                key={item.title}
                href={item.href}
                target={item.title === "WhatsApp" ? "_blank" : undefined}
                rel={
                  item.title === "WhatsApp"
                    ? "noopener noreferrer"
                    : undefined
                }
                className="group relative overflow-hidden rounded-2xl border border-[#D8BFA8] bg-[#FAF1E8] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#9C582C] hover:bg-[#F8EBDD] hover:shadow-xl md:p-6"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-[#743D1D] text-white transition-transform duration-300 group-hover:scale-110">
                    <HugeiconsIcon
                      icon={item.icon}
                      size={23}
                      strokeWidth={1.7}
                    />
                  </div>

                  <HugeiconsIcon
                    icon={ArrowUpRight01Icon}
                    size={22}
                    className="text-[#A88970] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#743D1D]"
                  />
                </div>

                <h3 className="text-xl font-semibold text-[#2C1D13]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-[#876C57]">
                  {item.subtitle}
                </p>

                <p className="mt-5 font-medium text-[#743D1D]">
                  {item.value}
                </p>
              </a>
            ))}
          </div>

          {/* Social media section */}
          <div className="mt-8 flex flex-col justify-between gap-6 rounded-3xl bg-[#743D1D] p-6 text-white md:flex-row md:items-center md:p-8">
            <div className="max-w-lg">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E4C5A9]">
                Stay connected
              </span>

              <h3 className="mt-3 text-2xl font-semibold text-white md:text-3xl">
                Let&apos;s connect on social media.
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#EBD7C5]">
                Follow us for updates, inspiration, announcements,
                and a little more of what we do.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <SocialMediaIcon
                direction="row"
                gap={4}
                size={24}
                socials={[
                  "instagram",
                  "facebook",
                  "whatsapp",
                ]}
                iconClassName="flex size-12 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#743D1D]"
              />
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
