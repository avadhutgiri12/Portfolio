import { pageMeta } from "@/lib/seo";
import BizHero from "@/components/business/Hero";
import { BizAbout, BizNotesPreview, BizProcess, BizServices, BizStack } from "@/components/business/Sections";
import ProjectSection from "@/components/business/ProjectForm";

const title = "techie.addy — Web apps and websites for business";
const description =
  "techie.addy builds web apps, websites and AI tools for businesses and institutions, and shares free PDF notes on building with AI.";

export const metadata = pageMeta({
  title: title,
  description: description,
  path: "/business",
  absolute: true,
  siteName: "techie.addy",
});

export default function BusinessPage() {
  return (
    <>
      <BizHero />
      <BizServices />
      <BizAbout />
      <BizStack />
      <BizProcess />
      <BizNotesPreview />
      <ProjectSection />
    </>
  );
}
