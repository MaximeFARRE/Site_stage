import { Suspense } from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { projects, sortProjectsForDisplay, projectCategories } from "@/data/projects";
import { localizeProject } from "@/data/project-i18n";
import ProjectsPageContent from "@/components/projects/projects-page-content";
import { getPageAlternates } from "@/lib/seo";
import { resolveLocale } from "@/lib/locale";

type ProjectsPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: ProjectsPageProps): Promise<Metadata> {
  const { locale: localeCandidate } = await params;
  const locale = resolveLocale(localeCandidate);
  const t = await getTranslations({ locale, namespace: "ProjectsPage" });

  return {
    title: t("metadataTitle"),
    description: t("metadataDescription"),
    alternates: getPageAlternates(locale, "/projects")
  };
}

export default async function ProjectsPage({ params }: ProjectsPageProps) {
  const locale = resolveLocale((await params).locale);
  const summaries = sortProjectsForDisplay(projects).map((source) => {
    const localized = localizeProject(source, locale);
    const { slug, title, category, shortDescription, image, featured, whatItShows, technologies, outcomes, deepDive } = localized;
    const visualSources = new Set<string>();
    if (image && image !== "/images/projects/project-placeholder.svg") {
      visualSources.add(image);
    }
    for (const item of deepDive?.gallery ?? []) {
      visualSources.add(item.src);
    }
    return {
      slug,
      title,
      category,
      shortDescription,
      image,
      featured,
      whatItShows,
      technologies,
      outcomes: outcomes.slice(0, 1),
      categories: projectCategories[slug] ?? [],
      visualCount: visualSources.size
    };
  });
  return (
    <Suspense fallback={null}>
      <ProjectsPageContent projects={summaries} />
    </Suspense>
  );
}
