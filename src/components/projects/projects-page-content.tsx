"use client";

import Image from "next/image";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";

import Container from "@/components/layout/container";
import { projectCategoryIds, type ProjectCategory, type ProjectSummary } from "@/data/project-summary";
import { Link } from "@/i18n/navigation";

type CategoryId = "all" | ProjectCategory;
const categories = ["all", ...projectCategoryIds] as const;

function ProjectRowList({ items, en }: { items: ProjectSummary[]; en: boolean }) {
  return (
    <ul className="work-list" role="list">
      {items.map((project) => (
        <li key={project.slug}>
          <Link href={`/projects/${project.slug}`} className="work-row work-row-visual group">
            <div className="work-thumb">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 767px) 100vw, 220px"
                className="object-cover object-top transition duration-300 group-hover:scale-[1.03]"
              />
              {project.visualCount > 1 && (
                <span className="visual-count-badge">
                  {en ? `${project.visualCount} views` : `${project.visualCount} vues`}
                </span>
              )}
            </div>
            <div>
              <span className="work-category">{project.category}</span>
              <h3>{project.title}</h3>
            </div>
            <p>{project.shortDescription}</p>
            <span className="work-arrow" aria-hidden="true">↗</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function ProjectsPageContent({ projects }: { projects: ProjectSummary[] }) {
  const t = useTranslations("ProjectsPage");
  const en = useLocale() === "en";
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("category");
  const initialCategory: CategoryId =
    initialParam && (projectCategoryIds as readonly string[]).includes(initialParam)
      ? (initialParam as ProjectCategory)
      : "all";
  const [active, setActive] = useState<CategoryId>(initialCategory);

  const filtered =
    active === "all" ? projects : projects.filter((project) => project.categories.includes(active));

  const flagshipProjects = projects.filter((project) => project.featured);
  const academicProjects = projects.filter(
    (project) => !project.featured && project.categories.includes("academic")
  );
  const secondaryProjects = projects.filter(
    (project) => !project.featured && !project.categories.includes("academic")
  );

  return (
    <section className="section">
      <Container>
        <div className="max-w-3xl">
          <p className="eyebrow">{en ? "PROJECT INDEX" : "INDEX DES PROJETS"}</p>
          <h1 className="mt-6">{en ? "Projects" : "Projets"}</h1>
          <p className="mt-6 text-lg">
            {en
              ? "Personal flagship tools, academic quantitative work, and supporting applications across market finance, data infrastructure, AI engineering, and operations."
              : "Projets personnels phares, travaux académiques quantitatifs et outils annexes en finance de marché, infrastructure de données, ingénierie IA et opérations."}
          </p>
        </div>

        <div className="mt-10 mb-6 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              aria-pressed={active === category}
              className="project-filter"
            >
              {t(`categories.${category}`)}
            </button>
          ))}
        </div>

        <p className="work-count" role="status">
          {t("resultCount", { count: filtered.length })}
        </p>

        {active === "all" ? (
          <div className="space-y-16">
            <div>
              <div className="mb-6 space-y-2">
                <p className="eyebrow">{en ? "01 / PERSONAL FLAGSHIP PROJECTS" : "01 / PROJETS PERSONNELS PHARES"}</p>
                <h2 className="text-2xl">
                  {en ? "Core financial, data & engineering builds" : "Pièces maîtresses finance, données & ingénierie"}
                </h2>
              </div>
              <ProjectRowList items={flagshipProjects} en={en} />
            </div>

            {academicProjects.length > 0 && (
              <div>
                <div className="mb-6 space-y-2">
                  <p className="eyebrow">{en ? "02 / ACADEMIC PROJECTS (ESILV)" : "02 / PROJETS ACADÉMIQUES (ESILV)"}</p>
                  <h2 className="text-2xl">
                    {en ? "Quantitative finance & machine learning coursework" : "Travaux d’école en finance quantitative & machine learning"}
                  </h2>
                </div>
                <ProjectRowList items={academicProjects} en={en} />
              </div>
            )}

            {secondaryProjects.length > 0 && (
              <div>
                <div className="mb-6 space-y-2">
                  <p className="eyebrow">{en ? "03 / OTHER TOOLS & APPLICATIONS" : "03 / AUTRES OUTILS & APPLICATIONS"}</p>
                  <h2 className="text-2xl">
                    {en ? "Supporting personal & associative apps" : "Outils complémentaires et projets associatifs"}
                  </h2>
                </div>
                <ProjectRowList items={secondaryProjects} en={en} />
              </div>
            )}
          </div>
        ) : (
          <>
            <ProjectRowList items={filtered} en={en} />
            {filtered.length === 0 && (
              <p className="py-8">
                {t("noProjectForCategory", { category: t(`categories.${active}`) })}
              </p>
            )}
          </>
        )}
      </Container>
    </section>
  );
}
