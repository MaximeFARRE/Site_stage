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
            <p className="eyebrow">{en ? "FINANCE / DATA / BUILDING" : "FINANCE / DONNÉES / CRÉATION"}</p>
            <h1>{en ? <>Ideas are only the <em>beginning.</em></> : <>Les idées ne sont que le <em>début.</em></>}</h1>
            <p className="hero-intro">
              {en
                ? "I’m Maxime Farré, a financial engineering student and entrepreneur. I explore investment, data and AI by building tools that turn questions into practical work."
                : "Je suis Maxime Farré, étudiant en ingénierie financière et entrepreneur. J’explore l’investissement, les données et l’IA en construisant des outils qui donnent forme aux questions que je me pose."}
            </p>
            <div className="hero-actions">
              <Link href="/projects" className="button-primary hero-project-link">
                {en ? "Explore my projects" : "Explorer mes projets"}
                <span className="go-key" aria-hidden="true">GO</span>
              </Link>
              <Link href="/about" className="text-link">
                {en ? "More about me" : "À propos de moi"} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <ProjectMix />
        </div>
      </Container>
    </section>
  );
}
