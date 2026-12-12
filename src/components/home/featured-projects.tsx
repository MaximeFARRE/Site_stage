import Image from "next/image";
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
            <h2>{en ? "Selected projects" : "Projets sélectionnés"}</h2>
          </div>
          <p>
            {en
              ? "A visual overview of flagship builds across market finance, data infrastructure, local AI, and real-world operations."
              : "Aperçu visuel des réalisations phares en finance de marché, infrastructure de données, IA locale et pilotage opérationnel."}
          </p>
        </div>

        <ul className="featured-grid" role="list">
          {featured.map((project, index) => {
            const visualSources = new Set<string>();
            if (project.image && project.image !== "/images/projects/project-placeholder.svg") {
              visualSources.add(project.image);
            }
            for (const item of project.deepDive?.gallery ?? []) {
              visualSources.add(item.src);
            }
            const visualCount = visualSources.size;

            return (
              <li key={project.slug} className={index === 0 ? "featured-card-lead" : undefined}>
                <Link href={`/projects/${project.slug}`} className="featured-card group">
                  <div className="featured-card-media">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes={index === 0 ? "(max-width: 768px) 100vw, 1100px" : "(max-width: 768px) 100vw, 540px"}
                      className="object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                    />
                    {visualCount > 1 && (
                      <span className="visual-count-badge">
                        {en ? `${visualCount} visuals` : `${visualCount} visuels`}
                      </span>
                    )}
                  </div>
                  <div className="featured-card-body">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="work-category">{project.category}</span>
                        <h3>{project.title}</h3>
                      </div>
                      <span className="work-arrow shrink-0" aria-hidden="true">↗</span>
                    </div>
                    <p>{project.shortDescription}</p>
                    <div className="featured-card-tags">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <Link href="/projects" className="text-link work-all">
          {en ? "See all projects" : "Voir tous les projets"} <span aria-hidden="true">→</span>
        </Link>
      </Container>
    </section>
  );
}
