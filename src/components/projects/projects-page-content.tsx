"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";

import Container from "@/components/layout/container";
import { projectCategoryIds, type ProjectCategory, type ProjectSummary } from "@/data/project-summary";
import { Link } from "@/i18n/navigation";

type CategoryId = "all" | ProjectCategory;
const categories = ["all", ...projectCategoryIds] as const;

export default function ProjectsPageContent({ projects }: { projects: ProjectSummary[] }) {
  const t = useTranslations("ProjectsPage");
  const en = useLocale() === "en";
  const [active, setActive] = useState<CategoryId>("all");
  const filtered = active === "all" ? projects : projects.filter((project) => project.categories.includes(active));

  return (
    <section className="section">
      <Container>
        <div className="max-w-3xl">
          <p className="eyebrow">{en ? "PROJECT INDEX" : "INDEX DES PROJETS"}</p>
          <h1 className="mt-6">{en ? "Ideas, experiments and useful tools." : "Des idées, des expériences et des outils utiles."}</h1>
          <p className="mt-6 text-lg">
            {en
              ? "Projects at the intersection of investment, data, AI and entrepreneurship."
              : "Des projets à la croisée de l’investissement, des données, de l’IA et de l’entrepreneuriat."}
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
        <p className="work-count" role="status">{t("resultCount", { count: filtered.length })}</p>
        <ul className="work-list" role="list">
          {filtered.map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`} className="work-row">
                <div>
                  <span className="work-category">{project.category}</span>
                  <h2>{project.title}</h2>
                </div>
                <p>{project.shortDescription}</p>
                <span className="work-arrow" aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
        </ul>
        {filtered.length === 0 && <p className="py-8">{t("noProjectForCategory", { category: t(`categories.${active}`) })}</p>}
      </Container>
    </section>
  );
}
