import { useLocale } from "next-intl";

import Container from "@/components/layout/container";
import { Link } from "@/i18n/navigation";
import ProjectMix from "./project-mix";

export default function Hero() {
  const en = useLocale() === "en";

  return (
    <section className="hero-editorial">
      <Container>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              {en
                ? "ESILV FINANCIAL ENGINEERING · AMF CERTIFIED · PFE JAN 2028"
                : "ESILV INGÉNIERIE FINANCIÈRE · AMF · STAGE PFE JANVIER 2028"}
            </p>
            <h1>
              {en
                ? "Capital markets, asset management & quant tooling"
                : "Finance de marché, gestion d’actifs et outils quantitatifs"}
            </h1>
            <p className="hero-intro">
              {en
                ? "I’m Maxime Farré. Combining financial engineering studies at ESILV, hands-on experience in asset management (Acer Finance) and financial control systems (Eurotitrisation), and entrepreneurship, I build portfolio allocation, backtesting, and market-data tools."
                : "Je suis Maxime Farré. Étudiant en ingénierie financière à l’ESILV, avec des expériences en gestion d’actifs (Acer Finance), en systèmes de contrôle financier (Eurotitrisation) et en entrepreneuriat, je construis des outils d’allocation de portefeuille, de backtesting et de données de marché."}
            </p>
            <div className="hero-actions">
              <Link href="/projects" className="button-primary hero-project-link">
                {en ? "Explore my projects" : "Explorer mes projets"}
                <span className="go-key" aria-hidden="true">GO</span>
              </Link>
              <Link href="/cv" className="text-link">
                {en ? "View resume (CV)" : "Consulter mon CV"} <span aria-hidden="true">→</span>
              </Link>
              <Link href="/about" className="text-link">
                {en ? "About me" : "À propos"} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <ProjectMix />
        </div>
      </Container>
    </section>
  );
}
