import type { Metadata } from "next";
import BizPageHead from "@/components/business/PageHead";
import NotesBrowser from "@/components/business/NotesBrowser";
import ProjectSection from "@/components/business/ProjectForm";
import { NOTES, notesSeries } from "@/data/notesData";

const title = "techie.addy — Free Notes";
const description = "Practical guides, checklists, and references for builders. Download, read, apply.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/business/notes" },
  openGraph: { title, description, url: "/business/notes", siteName: "techie.addy", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function BusinessNotesPage() {
  const sorted = [...NOTES].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <BizPageHead marker={`@techie.addy · ${NOTES.length} free PDFs`} title="One stop library" mark="for builders" lead={notesSeries.line}>
        <div className="bz-ctas">
          <a className="bz-btn bz-btn--line" href="https://www.instagram.com/techie.addy/" target="_blank" rel="noopener noreferrer">
            Follow @techie.addy <span aria-hidden="true">↗</span>
          </a>
        </div>
      </BizPageHead>
      <section className="bz-sec bz-sec--tight" aria-label="Notes">
        <div className="bz-wrap">
          <NotesBrowser notes={sorted} />
        </div>
      </section>
      <ProjectSection />
    </>
  );
}
