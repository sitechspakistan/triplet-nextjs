import { notFound } from "next/navigation";
import CaseStudyPage from "@/components/case-study/CaseStudyPage";
import { CASE_STUDIES, CASE_STUDY_LIST } from "@/data/case-studies";

// Only the case studies in src/data/case-studies exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDY_LIST.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const study = CASE_STUDIES[(await params).slug];
  if (!study) return {};
  // Basic title and description only; full SEO (canonical, share cards, schema, sitemap) comes later.
  return { title: { absolute: study.seo.title }, description: study.seo.description };
}

export default async function Page({ params }) {
  const study = CASE_STUDIES[(await params).slug];
  if (!study) notFound();
  return <CaseStudyPage study={study} />;
}
