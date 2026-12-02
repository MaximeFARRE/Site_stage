"use client";
import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Container from "@/components/layout/container";
import type { ProjectCategory, ProjectSummary } from "@/data/project-summary";
import { Link } from "@/i18n/navigation";

type CategoryId = "all" | ProjectCategory;
const categories: CategoryId[] = ["all", "finance", "data", "automation", "operations", "academic"];
export default function ProjectsPageContent({ projects }: { projects: ProjectSummary[] }) {
  const t = useTranslations("ProjectsPage");
  const en = useLocale() === "en";
  const [active, setActive] = useState<CategoryId>("all");
  const filtered = useMemo(() => active === "all" ? projects : projects.filter((project) => project.categories.includes(active)), [active, projects]);
  return <section className="section"><Container><div className="max-w-3xl"><p className="eyebrow">01 / {en ? "PROJECT INDEX" : "INDEX DES PROJETS"}</p><h1 className="mt-6">{en ? "Ideas, experiments and useful tools." : "Des idées, des expériences et des outils utiles."}</h1><p className="mt-6 text-lg">{en ? "Projects at the intersection of investment, data, AI and entrepreneurship. Select a theme to explore." : "Des projets à la croisée de l’investissement, des données, de l’IA et de l’entrepreneuriat. Choisissez un thème pour les explorer."}</p></div><div className="my-12 flex flex-wrap gap-2">{categories.map((category) => <button key={category} type="button" onClick={() => setActive(category)} aria-pressed={active === category} className={`border px-4 py-2 text-sm transition ${active === category ? "border-[var(--primary)] bg-[var(--primary)] text-white" : "border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:border-[var(--primary)]"}`}>{t(`categories.${category}`)}</button>)}</div><div className="work-list">{filtered.map((project, index) => <Link key={project.slug} href={`/projects/${project.slug}`} className="work-row"><span className="work-number">{String(index + 1).padStart(2, "0")}</span><div><span className="work-category">{project.category}</span><h2 className="mt-2 text-xl font-semibold">{project.title}</h2></div><p>{project.shortDescription}</p><span className="work-arrow" aria-hidden="true">↗</span></Link>)}</div>{filtered.length === 0 && <p className="py-8">{t("noProjectForCategory", { category: t(`categories.${active}`) })}</p>}</Container></section>;
}
