
export type SocialPlatform = "all" | "instagram" | "facebook" | "youtube";

export interface VideoStory {
  id: string;
  title: string;
  description: string;
  platform: Exclude<SocialPlatform, "all">;
  thumbnail: string;
  embedUrl: string;
  duration: string;
  category: string;
}

export const videoStories: VideoStory[] = [
  {
    id: "1",
    title: "Full Body Transformation",
    description: "A client's journey towards a healthier lifestyle.",
    platform: "youtube",
    thumbnail: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48",
    embedUrl: "https://www.youtube.com/embed/ScMzIvxBSi4",
    duration: "04:32",
    category: "Transformation",
  },
  {
    id: "2",
    title: "Daily Workout Motivation",
    description: "Stay consistent and keep pushing your limits.",
    platform: "instagram",
    thumbnail: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    embedUrl: "https://www.youtube.com/embed/ScMzIvxBSi4",
    duration: "00:45",
    category: "Motivation",
  },
  {
    id: "3",
    title: "Healthy Lifestyle Tips",
    description: "Simple habits that can make a big difference.",
    platform: "facebook",
    thumbnail: "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
    embedUrl: "https://www.youtube.com/embed/ScMzIvxBSi4",
    duration: "02:18",
    category: "Nutrition",
  },
  {
    id: "4",
    title: "Strength Training Basics",
    description: "Build strength with the right training approach.",
    platform: "youtube",
    thumbnail: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
    embedUrl: "https://www.youtube.com/embed/ScMzIvxBSi4",
    duration: "06:12",
    category: "Workout",
  },
  {
    id: "5",
    title: "Quick Fitness Tips",
    description: "Small changes to improve your daily fitness routine.",
    platform: "instagram",
    thumbnail: "https://images.unsplash.com/photo-1518611012118-696072aa579a",
    embedUrl: "https://www.youtube.com/embed/ScMzIvxBSi4",
    duration: "00:38",
    category: "Fitness Tips",
  },
  {
    id: "6",
    title: "Client Success Story",
    description: "Real progress comes from consistency and patience.",
    platform: "facebook",
    thumbnail: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb",
    embedUrl: "https://www.youtube.com/embed/ScMzIvxBSi4",
    duration: "03:45",
    category: "Transformation",
  },
];
