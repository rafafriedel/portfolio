import { CaseStudyPage } from "@/components/portfolio/case-study-page";
import { caseStudiesByLocale } from "@/data/portfolio-content";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return caseStudiesByLocale.en.map((study) => ({ slug: study.slug }));
}

export default async function CaseStudyRoute({ params }: Props) {
  const resolvedParams = await params;
  return <CaseStudyPage slug={resolvedParams.slug} />;
}
