import { Suspense } from "react";
import RoomExperience from "@/components/room/RoomExperience";

export const metadata = {
  title: { absolute: "Avadhut Giri — A Room Full Of Ideas" },
  description:
    "Explore Avadhut Giri's interactive 3D Three.js portfolio room: CareSight AI, HomeWorth, LibraryHub, journey timeline, story book, free notes, and Link Quest.",
  alternates: { canonical: "https://avadhutgiri.in" },
  openGraph: {
    type: "website",
    url: "https://avadhutgiri.in",
    title: "Avadhut Giri — A Room Full Of Ideas",
    description: "Interactive 3D Three.js portfolio room — web apps and machine learning that ship.",
    siteName: "Avadhut Giri",
    images: [{ url: "https://avadhutgiri.in/og-image.png", width: 1200, height: 630, alt: "Avadhut Giri 3D portfolio room" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@techieaddyy",
    creator: "@techieaddyy",
    title: "Avadhut Giri — A Room Full Of Ideas",
    description: "Interactive 3D Three.js portfolio room — web apps and machine learning that ship.",
    images: ["https://avadhutgiri.in/og-image.png"],
  },
};

export default function Home() {
  return (
    <Suspense fallback={<div style={{ position: "fixed", inset: 0, background: "#070a1c" }} />}>
      <RoomExperience />
    </Suspense>
  );
}
