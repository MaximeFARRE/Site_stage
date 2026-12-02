import { useLocale } from "next-intl";
import Container from "@/components/layout/container";
import { Link } from "@/i18n/navigation";

export default function Hero() {
  const en = useLocale() === "en";
  return (
    <section className="hero-editorial">
      <Container>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> {en ? "FINANCE / DATA / BUILDING" : "FINANCE / DONNÉES / CRÉATION"}</p>
            <h1>{en ? <>Ideas are only the <em>beginning.</em></> : <>Les idées ne sont que le <em>début.</em></>}</h1>
            <p className="hero-intro">{en ? "I’m Maxime Farré, a financial engineering student and entrepreneur. I explore investment, data and AI by building tools that turn questions into practical work." : "Je suis Maxime Farré, étudiant en ingénierie financière et entrepreneur. J’explore l’investissement, les données et l’IA en construisant des outils qui donnent forme aux questions que je me pose."}</p>
            <div className="hero-actions"><Link href="/projects" className="button-primary">{en ? "Explore my projects" : "Explorer mes projets"} <span aria-hidden="true">↗</span></Link><Link href="/about" className="text-link">{en ? "More about me" : "À propos de moi"} <span aria-hidden="true">→</span></Link></div>
          </div>
          <div className="hero-figure" aria-hidden="true">
            <div className="figure-top"><span>MF / RESEARCH NOTES</span><span>PARIS · FR</span></div>
            <div className="figure-plot"><span className="plot-index">01—04</span><span className="plot-cross">✳</span><div className="plot-words"><span>FINANCE</span><span>DATA</span><span>TECHNOLOGY</span><span>ENTREPRENEURSHIP</span></div><div className="plot-line" /></div>
            <div className="figure-bottom"><span>{en ? "IN PURSUIT OF BETTER QUESTIONS" : "À LA RECHERCHE DE MEILLEURES QUESTIONS"}</span><span>↗</span></div>
          </div>
        </div>
        <div className="hero-caption"><span>MAXIME FARRÉ</span><span>{en ? "A personal portfolio" : "Portfolio personnel"}</span><span>SCROLL ↓</span></div>
      </Container>
    </section>
  );
}
