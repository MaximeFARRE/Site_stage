import { getPersonalInfo, personalInfo } from "./personal-info";
import { projects } from "./projects";

export type AboutPillar = {
  title: string;
  description: string;
};

export type AboutHighlight = {
  label: string;
  value: string;
  detail: string;
};

export type KeyNumber = {
  value: string;
  label: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const aboutPillars: AboutPillar[] = [
  {
    title: "Finance",
    description:
      "Je travaille sur la finance de marché, l’analyse d’entreprise et le suivi de portefeuille avec une attention particulière aux données, aux métriques de risque et à la lecture des performances.",
  },
  {
    title: "Pilotage",
    description:
      "Avec Occifloc, j’ai appris à suivre des marges, gérer une trésorerie, prioriser des commandes et prendre des décisions avec des contraintes de coûts, de délais et de qualité.",
  },
  {
    title: "Technique",
    description:
      "J’utilise Python, SQL, Linux, Git et Streamlit pour structurer des données, automatiser des tâches, construire des dashboards et rendre une analyse plus exploitable.",
  },
];

export const aboutKeyNumbers: KeyNumber[] = [
  {
    value: "2023",
    label: "Création de l'entreprise Occifloc",
  },
  {
    value: "35k€",
    label: "Chiffre d’affaires atteint en 2025",
  },
  {
    value: String(projects.length),
    label: "Projets présentés",
  },
  {
    value: "2",
    label: "Axes d’exécution : analyse et pilotage",
  },
];

export const aboutHighlights: AboutHighlight[] = [
  {
    label: "Formation",
    value: personalInfo.school,
    detail: personalInfo.degree,
  },
  {
    label: "Localisation",
    value: personalInfo.location,
    detail: "Disponible pour des opportunités en finance et analyse",
  },
  {
    label: "Objectif actuel",
    value: personalInfo.currentGoal,
    detail: "Recherche d’expériences à forte courbe d’apprentissage",
  },
  {
    label: "Cap long terme",
    value: personalInfo.longTermGoal,
    detail: "Approfondir finance quantitative, marchés et outils financiers",
  },
];

export const aboutFaqItems: FaqItem[] = [
  {
    question: "Pourquoi la finance ?",
    answer:
      "La finance demande de raisonner avec des données imparfaites, de comparer des scénarios et de comprendre le lien entre risque, rendement et valeur. C’est un cadre exigeant où l’analyse doit rester claire, vérifiable et utile à la décision.",
  },
  {
    question: "Pourquoi entreprendre en parallèle de vos études ?",
    answer:
      "Occifloc m’a surtout apporté une expérience de pilotage réel : prix, marge, trésorerie, production, relation client et arbitrages. Cette expérience complète mon parcours académique par une pratique concrète de la responsabilité.",
  },
  {
    question: "Qu’est-ce qui vous différencie d’un profil plus classique ?",
    answer:
      "Je combine un socle d’ingénierie financière avec une pratique concrète de Python, SQL, Linux, Streamlit, Bloomberg Terminal et des outils de suivi. Je cherche à produire des analyses propres, mais aussi des supports exploitables par d’autres.",
  },
  {
    question: "Quelle place occupe la technique dans votre profil ?",
    answer:
      "La technique sert à fiabiliser le travail : automatiser une extraction, structurer une base, backtester une hypothèse, construire un dashboard ou réduire les tâches répétitives. Le code est un moyen d’améliorer l’analyse.",
  },
  {
    question: "Que recherchez-vous aujourd’hui ?",
    answer:
      "Je recherche un stage ou une opportunité en finance de marché, asset management, private equity, analyse financière ou recherche quantitative, avec des sujets concrets et une vraie exigence sur la qualité du travail.",
  },
];

export function getAboutContent(locale: import("@/i18n/routing").Locale) {
  const info = getPersonalInfo(locale);
  if (locale === "fr") return { pillars: aboutPillars, numbers: aboutKeyNumbers, highlights: aboutHighlights, faq: aboutFaqItems };
  return {
    pillars: [
      { title: "Finance", description: "I work on financial markets, company analysis and portfolio monitoring, with particular attention to data, risk metrics and performance." },
      { title: "Operations", description: "Through Occifloc, I have learned to monitor margins and cash flow, prioritize orders and make decisions under cost, time and quality constraints." },
      { title: "Technology", description: "I use Python, SQL, Linux, Git and Streamlit to structure data, automate tasks, build dashboards and make analysis more useful." }
    ],
    numbers: [
      { value: "2023", label: "Occifloc founded" },
      { value: "€35k", label: "Revenue achieved in 2025" },
      { value: String(projects.length), label: "Projects presented" },
      { value: "2", label: "Areas of focus: analysis and operations" }
    ],
    highlights: [
      { label: "Education", value: info.school, detail: info.degree },
      { label: "Location", value: info.location, detail: "Available for finance and analysis opportunities" },
      { label: "Current goal", value: info.currentGoal, detail: "Looking for experiences with a steep learning curve" },
      { label: "Long-term direction", value: info.longTermGoal, detail: "Deepen my knowledge of quantitative finance, markets and financial tools" }
    ],
    faq: [
      { question: "Why finance?", answer: "Finance requires reasoning with imperfect data, comparing scenarios and understanding the relationship between risk, return and value. Analysis must be clear, verifiable and useful for decisions." },
      { question: "Why start a business while studying?", answer: "Occifloc has given me practical management experience: pricing, margins, cash flow, production, customer relationships and trade-offs. It complements my studies with real responsibility." },
      { question: "What makes your profile different?", answer: "I combine financial engineering with practical experience in Python, SQL, Linux, Streamlit, Bloomberg Terminal and monitoring tools. I aim to produce sound analysis and useful tools for others." },
      { question: "What role does technology play in your work?", answer: "Technology makes work more reliable: automating data extraction, structuring databases, backtesting ideas, building dashboards and reducing repetitive tasks." },
      { question: "What are you looking for today?", answer: "I am looking for an internship or opportunity in financial markets, asset management, private equity, financial analysis or quantitative research, with concrete work and high standards." }
    ]
  };
}
