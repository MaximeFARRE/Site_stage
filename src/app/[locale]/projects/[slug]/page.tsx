import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Container from "@/components/layout/container";
import { projects, getProjectBySlug } from "@/data/projects";
import { localizeProject } from "@/data/project-i18n";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { resolveLocale } from "@/lib/locale";
import { getPageAlternates } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };
export function generateStaticParams() { return routing.locales.flatMap((locale) => projects.map(({ slug }) => ({ locale, slug }))); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: candidate, slug } = await params; const locale = resolveLocale(candidate); const source = getProjectBySlug(slug);
  if (!source) return {};
  const project = localizeProject(source, locale);
  return { title: project.title, description: project.shortDescription, alternates: getPageAlternates(locale, `/projects/${slug}`) };
}
export default async function ProjectPage({ params }: Props) {
  const { locale: candidate, slug } = await params; const locale = resolveLocale(candidate); const source = getProjectBySlug(slug);
  if (!source) notFound();
  const project = localizeProject(source, locale); const en = locale === "en"; const detail = project.deepDive;
  return <section className="section"><Container><Link href="/projects" className="text-link">← {en ? "All projects" : "Tous les projets"}</Link><div className="project-header"><p className="eyebrow">{project.category}</p><h1>{project.title}</h1><p className="project-lead">{project.shortDescription}</p><div className="project-tech">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div></div><div className="project-layout"><div><p className="eyebrow">01 / {en ? "THE CONTEXT" : "LE CONTEXTE"}</p><h2 className="mt-4 text-2xl">{en ? "The question behind the project" : "Le point de départ"}</h2></div><div className="space-y-6"><p>{project.context}</p><p>{project.longDescription !== project.context ? project.longDescription : project.objective}</p><p>{project.role}</p>{project.links?.map((link) => <a key={link.href} href={link.href} className="text-link inline-block mr-4" target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noreferrer" : undefined}>{link.label} ↗</a>)}</div></div>{project.image !== "/images/projects/project-placeholder.svg" && <div className="project-image"><Image src={project.image} alt={project.title} fill sizes="(max-width: 768px) 100vw, 1100px" className="object-cover" /></div>}<div className="project-layout"><div><p className="eyebrow">02 / {en ? "THE WORK" : "LE TRAVAIL"}</p><h2 className="mt-4 text-2xl">{en ? "What it covers" : "Ce que le projet couvre"}</h2></div><ul className="project-points">{(detail?.scope.length ? detail.scope : project.challenges).map((item) => <li key={item}>{item}</li>)}</ul></div><div className="project-layout"><div><p className="eyebrow">03 / {en ? "RESULTS & LIMITS" : "RÉSULTATS ET LIMITES"}</p><h2 className="mt-4 text-2xl">{en ? "What I learned" : "Ce que j’en retiens"}</h2></div><div className="space-y-5"><p>{project.whatItShows}</p>{detail?.limitations.map((item) => <p key={item}>{item}</p>)}</div></div>{detail && (detail.architecture.length > 0 || detail.technicalChoices.length > 0 || detail.dataFlow.length > 0 || detail.quality.length > 0) && <div className="project-layout"><div><p className="eyebrow">04 / {en ? "A CLOSER LOOK" : "POUR ALLER PLUS LOIN"}</p><h2 className="mt-4 text-2xl">{en ? "Methods and technical choices" : "Méthodes et choix techniques"}</h2></div><div className="space-y-6">{[...detail.architecture, ...detail.technicalChoices].map((item) => <div key={item.title}><h3 className="text-lg">{item.title}</h3><p className="mt-2">{item.detail}</p></div>)}{detail.dataFlow.length > 0 && <ol className="project-points">{detail.dataFlow.map((item) => <li key={item}>{item}</li>)}</ol>}{detail.quality.map((item) => <p key={item}>{item}</p>)}</div></div>}{detail?.gallery && detail.gallery.length > 0 && <div className="grid gap-6 md:grid-cols-2">{detail.gallery.map((item) => <figure key={item.src}><div className="project-image"><Image src={item.src} alt={item.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /></div><figcaption className="mt-3 text-sm text-[var(--muted)]">{item.caption}</figcaption></figure>)}</div>}<div className="mt-16"><Link href="/projects" className="button-secondary">← {en ? "All projects" : "Tous les projets"}</Link></div></Container></section>;
}
