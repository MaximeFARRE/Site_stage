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
  return { title: locale === "en" ? "Home" : "Accueil", description: locale === "en" ? "Maxime Farré’s portfolio: finance, data, technology and entrepreneurship." : "Portfolio de Maxime Farré : finance, données, technologie et entrepreneuriat.", alternates: getPageAlternates(locale, "/") };
}
export default async function HomePage({ params }: Props) {
  const en = resolveLocale((await params).locale) === "en";
  return <><Hero /><section className="about-strip"><Container><div className="about-strip-grid"><p className="eyebrow">01 / {en ? "THE APPROACH" : "LA DÉMARCHE"}</p><div><h2>{en ? "Curious by nature. Practical by design." : "Curieux par nature. Concret par conviction."}</h2><p>{en ? "I like understanding how things work, connecting disciplines and creating useful solutions. From investment research to an entrepreneur’s day-to-day operations, each project is an opportunity to learn by doing." : "J’aime comprendre comment les choses fonctionnent, relier les disciplines et créer des solutions utiles. De la recherche en investissement au quotidien d’une entreprise, chaque projet est une occasion d’apprendre en construisant."}</p><Link className="text-link" href="/experiences">{en ? "Explore my background" : "Découvrir mon parcours"} →</Link></div></div></Container></section><FeaturedProjects /><section className="closing-section"><Container><p className="eyebrow">03 / {en ? "GET IN TOUCH" : "PRENONS CONTACT"}</p><div className="closing-grid"><h2>{en ? <>Let’s continue<br /><em>the conversation.</em></> : <>Poursuivons<br /><em>la conversation.</em></>}</h2><div><p>{en ? "A question, an idea, or an interest in common? I’d be glad to hear from you." : "Une question, une idée ou un intérêt en commun ? Je serai ravi d’en discuter."}</p><Link href="/contact" className="button-primary">{en ? "Get in touch" : "Me contacter"} ↗</Link></div></div></Container></section></>;
}
