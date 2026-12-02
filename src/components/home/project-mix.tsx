import { useTranslations } from "next-intl";

import { projectCategoryIds } from "@/data/project-summary";
import { projectCategories, projects } from "@/data/projects";
import { Link } from "@/i18n/navigation";

export default function ProjectMix() {
  const t = useTranslations("ProjectMix");
  const rows = projectCategoryIds.map((id) => ({
    id,
    count: projects.filter((project) => projectCategories[project.slug]?.includes(id)).length,
  }));
  const scale = Math.max(1, ...rows.map(({ count }) => count));

  return (
    <figure className="project-mix">
      <figcaption className="project-mix-heading">
        <h2>{t("title")}</h2>
        <span className="project-mix-total">{t("total", { count: projects.length })}</span>
      </figcaption>
      <ul className="project-mix-bars">
        {rows.map(({ id, count }) => (
          <li key={id}>
            <Link href={`/projects?category=${id}`} className="project-mix-row project-mix-link">
              <span>{t(`categories.${id}`)}</span>
              <span className="project-mix-track" aria-hidden="true">
                <span className="project-mix-fill" style={{ width: `${(count / scale) * 100}%` }} />
              </span>
              <span className="project-mix-value">{count}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="project-mix-note">{t("note")}</p>
    </figure>
  );
}
