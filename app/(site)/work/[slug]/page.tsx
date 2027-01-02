import { redirect } from "next/navigation";
import { CASE_STUDIES } from "@/data/site";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export default async function CaseStudyRedirect({ params }: PageProps) {
  const { slug } = await params;
  redirect(`/?station=monitor&project=${encodeURIComponent(slug)}`);
}
