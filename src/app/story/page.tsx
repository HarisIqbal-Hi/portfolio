import type { Metadata } from "next";

import { StoryJourney } from "@/app/features/story/components/StoryJourney";

export const metadata: Metadata = {
  title: "Story Mode",
  description:
    "An interactive career journey showing Haris Iqbal's path through frontend, full-stack development, product thinking, and real-world software projects.",
  openGraph: {
    title: "Story Mode: The Builder's Path",
    description: "Explore Haris Iqbal's developer journey through an interactive portfolio experience.",
  },
};

export default function StoryPage() {
  return <StoryJourney />;
}
