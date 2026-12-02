import type { Locale } from "@/i18n/routing";

export type PersonalInfo = {
  firstName: string;
  lastName: string;
  fullName: string;
  title: string;
  headline: string;
  shortBio: string;
  longBio: string;
  location: string;
  school: string;
  degree: string;
  currentGoal: string;
  longTermGoal: string;
  email: string;
  availability: string;
};

const personalInfoFr: PersonalInfo = {
  firstName: "Maxime",
  lastName: "Farré",

  fullName: "Maxime Farré",

  title: "Étudiant en ingénierie financière à l’ESILV",

  headline:
    "Finance quantitative, analyse de portefeuille et développement d’outils financiers.",

  shortBio:
    "Étudiant en ingénierie financière à l’ESILV et entrepreneur, je construis des outils autour de l’investissement, des données financières et de l’intelligence artificielle.",

  longBio: `
Je suis étudiant en ingénierie financière à l’ESILV, avec un intérêt marqué pour la finance de marché, l’asset management, le private equity et la recherche quantitative.
Je travaille sur des projets qui combinent analyse financière, structuration de données et développement d’outils : backtests, suivi de portefeuille, dashboards, automatisation de workflows et exploitation de données financières.

J’utilise notamment Python, SQL, TypeScript, Excel, FactSet et des modèles d’IA locaux pour construire et explorer des outils utiles. Je m’appuie aussi sur des outils de développement assisté par IA.

Mon expérience avec Occifloc reste un marqueur d’exécution : suivi de marges, relation client, trésorerie, priorisation et organisation. Elle complète mon profil sans en être le centre.
  `,

  location: "Paris, France",

  school: "ESILV – École Supérieure d’Ingénieurs Léonard de Vinci",

  degree: "Ingénierie financière",

  currentGoal:
    "Je recherche un stage de fin d’études à partir de janvier 2028 en gestion d’actifs, multigestion, analyse financière ou recherche quantitative.",

  longTermGoal:
    "Construire une expertise solide en gestion d’actifs, analyse quantitative et développement d’outils financiers.",

  email: "maxime@maxime-farre.xyz",

  availability: "Disponible pour échanger sur des opportunités en finance, analyse ou développement d’outils financiers.",
};

const personalInfoEn: PersonalInfo = {
  firstName: "Maxime",
  lastName: "Farre",

  fullName: "Maxime Farre",

  title: "Financial Engineering student at ESILV",

  headline:
    "Quantitative finance, portfolio analysis, and development of financial tools.",

  shortBio:
    "Financial engineering student at ESILV and entrepreneur, building tools for investment, financial data and artificial intelligence.",

  longBio: `
I am a financial engineering student at ESILV, with strong interest in capital markets, asset management, private equity, and quantitative research.
I work on projects combining financial analysis, data structuring, and tool development: backtests, portfolio monitoring, dashboards, workflow automation, and financial data processing.

I use Python, SQL, TypeScript, Excel, FactSet and local AI models to build and explore useful tools, including with AI-assisted development.

My experience with Occifloc remains a strong execution marker: margin tracking, client relationship, cash management, prioritization, and organization. It complements my profile without being its center.
  `,

  location: "Paris, France",

  school: "ESILV - Leonard de Vinci Graduate School of Engineering",

  degree: "Financial Engineering",

  currentGoal:
    "I am looking for a final-year internship from January 2028 in asset management, multi-management, financial analysis or quantitative research.",

  longTermGoal:
    "Build strong expertise in asset management, quantitative analysis, and financial tool development.",

  email: "maxime@maxime-farre.xyz",

  availability: "Available to discuss opportunities in finance, analysis, or financial tooling.",
};

export const personalInfo = personalInfoFr;

export function getPersonalInfo(locale: Locale): PersonalInfo {
  return locale === "en" ? personalInfoEn : personalInfoFr;
}
