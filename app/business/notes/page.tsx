import type { Metadata } from "next";
import PageHead from "@/components/site/PageHead";
import NotesList from "@/components/site/NotesList";
import { Btn } from "@/components/site/Icons";
import ContactSection from "@/components/site/Contact";
import { BIZ_CONTACT_TYPES } from "@/components/business/Sections";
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
      <PageHead
        marker={`@techie.addy · ${NOTES.length} free PDFs`}
        title="One stop library for builders"
        accentFrom={3}
        lead={notesSeries.line}
        aside={
          <Btn href="https://www.instagram.com/techie.addy/" variant="ghost" external>
            Follow @techie.addy
          </Btn>
        }
      />
      <section className="sec--tight" aria-label="Notes" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <NotesList notes={sorted} />
        </div>
      </section>
      <ContactSection marker="Start a project" title="Tell me what you need." lead="Taking on new projects now, remote or on-site, big or small." types={BIZ_CONTACT_TYPES} />
    </>
  );
}
