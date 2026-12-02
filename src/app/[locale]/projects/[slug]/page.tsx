import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import Container from "@/components/layout/container";
import { localizeProject } from "@/data/project-i18n";
import { getProjectBySlug, projects } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { resolveLocale } from "@/lib/locale";
import { getPageAlternates } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map(({ slug }) => ({ locale, slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: candidate, slug } = await params;
  const locale = resolveLocale(candidate);
  const source = getProjectBySlug(slug);
  if (!source) return {};

  const project = localizeProject(source, locale);
  return {
    title: project.title,
    description: project.shortDescription,
    alternates: getPageAlternates(locale, `/projects/${slug}`)
  };
}

function isInternalAppRoute(href: string): boolean {
  return href.startsWith("/") && !href.startsWith("/images/") && !href.startsWith("/files/");
}

export default async function ProjectPage({ params }: Props) {
  const { locale: candidate, slug } = await params;
  const locale = resolveLocale(candidate);
  const source = getProjectBySlug(slug);
  if (!source) notFound();

  const project = localizeProject(source, locale);
  const en = locale === "en";
  const detail = project.deepDive;
  const hasHeroImage = project.image !== "/images/projects/project-placeholder.svg";
  const galleryItems = (detail?.gallery ?? []).filter((item) => item.src !== project.image);
  const hasTechnicalSection = Boolean(
    detail &&
      (detail.architecture.length > 0 ||
        detail.technicalChoices.length > 0 ||
        detail.dataFlow.length > 0 ||
        detail.quality.length > 0)
  );

  return (
    <section className="section">
      <Container>
        <Link href="/projects" className="text-link">
          ← {en ? "All projects" : "Tous les projets"}
        </Link>

        <div className="project-header">
          <p className="eyebrow">{project.category}</p>
          <h1>{project.title}</h1>
          <p className="project-lead">{project.shortDescription}</p>
          <div className="project-tech">
            {project.technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>

        <div className="project-layout">
          <div>
            <p className="eyebrow">01 / {en ? "THE CONTEXT" : "LE CONTEXTE"}</p>
            <h2 className="mt-4 text-2xl">{en ? "Context & role" : "Contexte et rôle"}</h2>
          </div>
          <div className="space-y-6">
            <p>{project.context}</p>
            {project.longDescription !== project.context && <p>{project.longDescription}</p>}
            <p>{project.role}</p>
            {project.links && project.links.length > 0 && (
              <div className="flex flex-wrap gap-4 pt-2">
                {project.links.map((link) =>
                  isInternalAppRoute(link.href) ? (
                    <Link key={link.href} href={link.href} className="text-link">
                      {link.label} →
                    </Link>
                  ) : (
                    <a
                      key={link.href}
                      href={link.href}
                      className="text-link"
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                    >
                      {link.label} ↗
                    </a>
                  )
                )}
              </div>
            )}
          </div>
        </div>

        {hasHeroImage && (
          <div className="my-8 overflow-hidden rounded-lg border border-[var(--border)]">
            <div className="project-image">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 1100px"
                className="object-cover object-top"
                priority
              />
            </div>
          </div>
        )}

        <div className="project-layout">
          <div>
            <p className="eyebrow">02 / {en ? "THE WORK" : "LE TRAVAIL"}</p>
            <h2 className="mt-4 text-2xl">{en ? "What it covers" : "Ce que le projet couvre"}</h2>
          </div>
          <ul className="project-points">
            {(detail?.scope.length ? detail.scope : project.challenges).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="project-layout">
          <div>
            <p className="eyebrow">03 / {en ? "RESULTS & LIMITS" : "RÉSULTATS ET LIMITES"}</p>
            <h2 className="mt-4 text-2xl">{en ? "Results and limitations" : "Résultats et limites"}</h2>
          </div>
          <div className="space-y-5">
            <p className="text-[var(--foreground)]">{project.whatItShows}</p>
            {detail?.limitations.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>

        {hasTechnicalSection && detail && (
          <div className="project-layout">
            <div>
              <p className="eyebrow">04 / {en ? "TECHNICAL DEEP DIVE" : "LECTURE TECHNIQUE"}</p>
              <h2 className="mt-4 text-2xl">
                {en ? "Methods, models & architecture" : "Méthodes, modèles et architecture"}
              </h2>
            </div>
            <div className="space-y-6">
              {[...detail.architecture, ...detail.technicalChoices].map((item) => (
                <div key={item.title}>
                  <h3 className="text-lg">{item.title}</h3>
                  <p className="mt-2">{item.detail}</p>
                </div>
              ))}
              {detail.dataFlow.length > 0 && (
                <div>
                  <h3 className="mb-2 text-lg">{en ? "Execution flow" : "Chaîne de traitement"}</h3>
                  <ol className="project-points list-decimal pl-5">
                    {detail.dataFlow.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                </div>
              )}
              {detail.quality.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
        )}

        {galleryItems.length > 0 && (
          <div className="border-t border-[var(--border)] pt-12">
            <p className="eyebrow mb-6">{en ? "KEY SCREENS" : "CAPTURES CLÉS"}</p>
            <div className="grid gap-8 md:grid-cols-2">
              {galleryItems.map((item) => (
                <figure key={item.src}>
                  <div className="overflow-hidden rounded-lg border border-[var(--border)]">
                    <div className="project-image">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                  <figcaption className="mt-3 text-sm text-[var(--muted)]">{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        <div className="mt-16 flex flex-wrap gap-4">
          <Link href="/projects" className="button-secondary">
            ← {en ? "All projects" : "Tous les projets"}
          </Link>
          <Link href="/cv" className="button-secondary">
            {en ? "View resume" : "Voir le CV"} →
          </Link>
        </div>
      </Container>
    </section>
  );
}
