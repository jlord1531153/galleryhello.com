import type { Metadata } from "next";
import { ExploreContent } from "@/components/explore/explore-content";

export const metadata: Metadata = {
  title: "All collections",
  description:
    "Browse every curated collection on Gallery Hello — AI portraits, sweet & sultry, office, qipao and JK fashion. Filter by category and sort the full catalogue.",
  alternates: { canonical: "/explore" },
};

export default function ExplorePage() {
  return <ExploreContent />;
}
