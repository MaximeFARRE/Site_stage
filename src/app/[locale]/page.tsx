import type { Metadata } from "next";

import FeaturedProjects from "@/components/home/featured-projects";
import Hero from "@/components/home/hero";
import Container from "@/components/layout/container";
import { Link } from "@/i18n/navigation";
import { resolveLocale } from "@/lib/locale";
import { getPageAlternates } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return {
    title: locale === "en" ? "Home" : "Accueil",
    description:
      locale === "en"
        ? "Maxime Farré’s portfolio: capital markets, asset management, quantitative research, financial data, and engineering."
        : "Portfolio de Maxime Farré : finance de marché, gestion d’actifs, recherche quantitative, données financières et ingénierie.",
    alternates: getPageAlternates(locale, "/")
  };
}

export default async function HomePage({ params }: Props) {
  const en = resolveLocale((await params).locale) === "en";

  return (
    <>
      <Hero />

      <section className="about-strip">
        <Container>
          <div className="about-strip-grid">
            <p className="eyebrow">{en ? "BACKGROUND & POSITIONING" : "PARCOURS & POSITIONNEMENT"}</p>
            <div>
              <h2>
                {en
                  ? "Finance fundamentals first, amplified by engineering"
                  : "Un socle financier solide, démultiplié par la technique"}
              </h2>
              <p>
                {en
                  ? "My path brings together financial engineering at ESILV (AMF certified), multi-management experience at Acer Finance, financial control automation at Eurotitrisation, and operational management as co-founder of Occifloc. I build tools in Python, SQL, DuckDB, and TypeScript—and leverage AI workflows where they accelerate execution without replacing quantitative rigor."
                  : "Mon parcours réunit l’ingénierie financière à l’ESILV (certification AMF), une expérience en multigestion chez Acer Finance, l’automatisation de contrôles financiers chez Eurotitrisation et le pilotage opérationnel comme cofondateur d’Occifloc. Je développe mes outils en Python, SQL, DuckDB et TypeScript, et j’utilise l’IA comme levier d’exécution sans jamais remplacer la maîtrise financière et quantitative."}
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <Link className="text-link" href="/experiences">
                  {en ? "Explore my experience" : "Découvrir mon parcours"} →
                </Link>
                <Link className="text-link" href="/cv">
                  {en ? "Open resume / PDF" : "Ouvrir le CV / PDF"} →
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <FeaturedProjects />

      <section className="closing-section">
        <Container>
          <p className="eyebrow">{en ? "FINAL-YEAR INTERNSHIP · JAN 2028" : "STAGE DE FIN D’ÉTUDES · JANVIER 2028"}</p>
          <div className="closing-grid">
            <h2>{en ? "Let’s discuss an opportunity" : "Échangeons autour d’une opportunité"}</h2>
            <div>
              <p>
                {en
                  ? "Seeking a final-year internship from January 2028 in asset management, multi-management, market finance, or quantitative research."
                  : "Je recherche un stage de fin d’études à partir de janvier 2028 en gestion d’actifs, multigestion, finance de marché ou recherche quantitative."}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link href="/contact" className="button-primary">
                  {en ? "Get in touch" : "Me contacter"} ↗
                </Link>
                <Link href="/cv" className="button-secondary">
                  {en ? "View CV" : "Voir le CV"}
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
