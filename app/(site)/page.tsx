import Hero from "@/components/site/Hero";
import WorkStack from "@/components/site/WorkStack";
import ContactSection from "@/components/site/Contact";
import { About, AlsoShipped, SectionHead, Services } from "@/components/site/Sections";

export const metadata = {
  title: { absolute: "Avadhut Giri — ML Engineer & Full-Stack Developer" },
  description:
    "Avadhut Giri builds web apps and machine learning that ship: CareSight AI real-time fall detection, the HomeWorth house-price model, LibraryHub and HireCraft.",
  alternates: { canonical: "https://avadhutgiri.in" },
  openGraph: {
    type: "website",
    url: "https://avadhutgiri.in",
    title: "Avadhut Giri — ML Engineer & Full-Stack Developer",
    description: "Web apps and machine learning that actually ship.",
    siteName: "Avadhut Giri",
    images: [{ url: "https://avadhutgiri.in/og-image.png", width: 1200, height: 630, alt: "Avadhut Giri portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@techieaddyy",
    creator: "@techieaddyy",
    title: "Avadhut Giri — ML Engineer & Full-Stack Developer",
    description: "Web apps and machine learning that actually ship.",
    images: ["https://avadhutgiri.in/og-image.png"],
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <section className="sec" id="work" aria-label="Selected work">
        <div className="wrap">
          <SectionHead marker="02 — Selected work" title="Three case studies, all live" accentFrom={3} />
        </div>
        <WorkStack />
        <div className="wrap">
          <AlsoShipped />
        </div>
      </section>
      <Services />
      <ContactSection />
    </>
  );
}
