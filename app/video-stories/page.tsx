"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  InstagramIcon,
  Facebook01Icon,
  YoutubeIcon,
  PlayIcon,
  ArrowUpRight01Icon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons";
import Image from "next/image";

import { videoStories, type SocialPlatform } from "./video-stories";

const platforms = [
  {
    id: "all",
    label: "All Videos",
    icon: null,
  },
  {
    id: "instagram",
    label: "Instagram",
    icon: InstagramIcon,
  },
  {
    id: "facebook",
    label: "Facebook",
    icon: Facebook01Icon,
  },
  {
    id: "youtube",
    label: "YouTube",
    icon: YoutubeIcon,
  },
] as const;

export default function VideoStories() {
  const [activePlatform, setActivePlatform] = useState<SocialPlatform>("all");

  const [selectedVideo, setSelectedVideo] = useState<
    (typeof videoStories)[number] | null
  >(null);

  const filteredVideos = useMemo(() => {
    if (activePlatform === "all") return videoStories;

    return videoStories.filter((video) => video.platform === activePlatform);
  }, [activePlatform]);

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "instagram":
        return InstagramIcon;
      case "facebook":
        return Facebook01Icon;
      case "youtube":
        return YoutubeIcon;
      default:
        return PlayIcon;
    }
  };

  return (
    <section className="min-h-screen bg-[#F2E3D2] text-[#2C1D13]">
      <div className="mx-auto flex max-w-[1600px]">
        {/* LEFT SIDEBAR */}
        <aside className="hidden w-62.5 shrink-0 border-r border-[#743D1D]/15 px-6 py-10 md:block">
          <div className="space-y-2">
            {platforms.map((platform) => {
              const Icon = platform.icon;
              const isActive = activePlatform === platform.id;

              return (
                <button
                  key={platform.id}
                  onClick={() =>
                    setActivePlatform(platform.id as SocialPlatform)
                  }
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-[#743D1D] text-white shadow-lg shadow-[#743D1D]/15"
                      : "text-[#743D1D] hover:bg-[#743D1D]/10"
                  }`}
                >
                  {Icon && <HugeiconsIcon icon={Icon} size={21} />}
                  {!Icon && <HugeiconsIcon icon={PlayIcon} size={21} />}
                  {platform.label}
                </button>
              );
            })}
          </div>

          <div className="mt-14 rounded-2xl bg-[#E8D3BD] p-5">
            <p className="text-sm font-bold">Real People. Real Results.</p>
            <p className="mt-2 text-xs leading-6 text-[#743D1D]/75">
              Watch fitness journeys, workout tips and inspiring transformations
              from our community.
            </p>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <div className="min-w-0 flex-1 px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
          {/* MOBILE PLATFORM FILTER */}

          <div className="no-scrollbar mb-8 flex gap-2 overflow-x-auto pb-2 md:hidden">
            {platforms.map((platform) => {
              const Icon = platform.icon;
              const isActive = activePlatform === platform.id;

              return (
                <button
                  key={platform.id}
                  onClick={() =>
                    setActivePlatform(platform.id as SocialPlatform)
                  }
                  className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#743D1D] text-white"
                      : "bg-white/60 text-[#743D1D]"
                  }`}
                >
                  {Icon && <HugeiconsIcon icon={Icon} size={17} />}
                  {platform.label}
                </button>
              );
            })}
          </div>

          {/* SECTION HEADING */}
          <div className="mb-7 flex items-end justify-between">
            <div>
              <h2 className="text-xl font-bold sm:text-2xl">
                {activePlatform === "all"
                  ? "Latest Videos"
                  : `${platforms.find((p) => p.id === activePlatform)?.label} Videos`}
              </h2>
            </div>
          </div>

          {/* VIDEO GRID */}
          {filteredVideos.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
            >
              {filteredVideos.map((video, index) => {
                const PlatformIcon = getPlatformIcon(video.platform);

                return (
                  <motion.article
                    layout
                    key={video.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: index * 0.05 }}
                    className="group overflow-hidden rounded-2xl border border-[#743D1D]/10 bg-[#FBF5EE] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#743D1D]/10"
                  >
                    {/* THUMBNAIL */}
                    <button
                      onClick={() => setSelectedVideo(video)}
                      className="relative block aspect-16/10 w-full overflow-hidden text-left"
                      aria-label={`Play ${video.title}`}
                    >
                      <Image
                        src={video.thumbnail}
                        alt={video.title}
                        fill
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-linear-to-t from-[#2C1D13]/75 via-transparent to-[#2C1D13]/10" />

                      <span className="absolute left-4 top-4 rounded-full bg-[#F2E3D2] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#743D1D]">
                        {video.category}
                      </span>

                      <span className="absolute bottom-4 right-4 rounded-md bg-black/60 px-2 py-1 text-xs font-semibold text-white">
                        {video.duration}
                      </span>

                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-[#743D1D] shadow-xl transition-transform duration-300 group-hover:scale-110">
                          <HugeiconsIcon icon={PlayIcon} size={25} />
                        </span>
                      </span>

                      <span className="absolute bottom-4 left-4 flex items-center gap-2 text-xs font-semibold capitalize text-white">
                        <HugeiconsIcon icon={PlatformIcon} size={17} />
                        {video.platform}
                      </span>
                    </button>

                    {/* VIDEO DETAILS */}
                    <div className="p-5">
                      <h3 className="text-lg font-bold transition-colors group-hover:text-[#9C582C]">
                        {video.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#743D1D]/65">
                        {video.description}
                      </p>

                      <button
                        onClick={() => setSelectedVideo(video)}
                        className="mt-5 flex items-center gap-2 text-sm font-bold text-[#743D1D] transition-all hover:gap-3"
                      >
                        Watch Video
                        <HugeiconsIcon icon={ArrowUpRight01Icon} size={17} />
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#743D1D]/30 py-20 text-center">
              <p className="text-lg font-bold">No videos found</p>
              <p className="mt-2 text-sm text-[#743D1D]/65">
                Try selecting another platform.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* VIDEO MODAL */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B120D]/90 p-4 backdrop-blur-sm"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[#F2E3D2] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedVideo(null)}
              aria-label="Close video"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#2C1D13]/80 text-white transition hover:bg-[#743D1D]"
            >
              <HugeiconsIcon icon={Cancel01Icon} size={22} />
            </button>

            <div className="aspect-video w-full">
              <iframe
                src={`${selectedVideo.embedUrl}?autoplay=1`}
                title={selectedVideo.title}
                className="h-full w-full"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="p-5">
              <h3 className="text-xl font-bold">{selectedVideo.title}</h3>
              <p className="mt-1 text-sm text-[#743D1D]/70">
                {selectedVideo.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
