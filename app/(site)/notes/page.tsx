import { pageMeta } from "@/lib/seo";
import PageHead from "@/components/site/PageHead";
import NotesList from "@/components/site/NotesList";
import { Btn } from "@/components/site/Icons";
import { NOTES, notesSeries } from "@/data/notesData";

const title = "Free notes for builders";
const description = "Practical guides, checklists and references for builders from @techie.addy. Download, read, apply.";

export const metadata = pageMeta({
  title: title,
  description: description,
  path: "/notes",
  siteName: "techie.addy",
});

export default function NotesPage() {
  const sorted = [...NOTES].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHead
        marker={`@techie.addy · ${NOTES.length} free resources`}
        title="Free notes for builders"
        accentFrom={2}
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
    </>
  );
}
