import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectPage } from "../../../components/ProjectPage";
import { copy, isLocale, isProjectSlug, locales, projectSlugs } from "../../../content";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => projectSlugs.map((slug) => ({ lang, slug })));
}

type PageProps = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !isProjectSlug(slug)) return {};
  const project = copy[lang].projects[slug];
  return { title: `${project.title} — NQBMotoki`, description: project.summary };
}

export default async function ProjectRoute({ params }: PageProps) {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !isProjectSlug(slug)) notFound();
  return <ProjectPage locale={lang} slug={slug} />;
}
