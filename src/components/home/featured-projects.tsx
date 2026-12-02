import { useLocale } from "next-intl";

import Container from "@/components/layout/container";
import { localizeProject } from "@/data/project-i18n";
import { projects, sortProjectsForDisplay } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export default function FeaturedProjects() {
  const locale = useLocale() as Locale;
  const en = locale === "en";
  const featured = sortProjectsForDisplay(projects.filter((project) => project.featured))
    .map((project) => localizeProject(project, locale));

  return (
    <section className="section selected-work" id="selected-work">
      <Container>
        <div className="editorial-heading">
          <div>
            <p className="eyebrow">{en ? "SELECTED WORK" : "PROJETS CHOISIS"}</p>
            <h2>{en ? <>From question<br />to <em>creation.</em></> : <>De la question<br />à la <em>création.</em></>}</h2>
          </div>
          <p>
            {en
              ? "A selection of projects connecting financial research, local tools and real-world operations."
              : "Une sélection de projets qui relient recherche financière, outils locaux et besoins concrets."}
          </p>
        </div>
        <ul className="work-list" role="list">
          {featured.map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`} className="work-row">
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
        <Link href="/projects" className="text-link work-all">
          {en ? "See all projects" : "Voir tous les projets"} <span aria-hidden="true">→</span>
        </Link>
      </Container>
    </section>
  );
}
