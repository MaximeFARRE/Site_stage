import type { Locale } from "@/i18n/routing";

const cvHighlightsFr = [
  "Étudiant en ingénierie financière à l’ESILV",
  "Stage de fin d’études à partir de janvier 2028",
  "Construction d’outils quantitatifs en Python sur environnement Linux",
  "Compétences en SQL, Streamlit, backtesting et dashboards financiers"
];

const cvHighlightsEn = [
  "Financial engineering student at ESILV",
  "Seeking a final-year internship from January 2028",
  "Building quantitative tools with Python in Linux environments",
  "Skills in SQL, Streamlit, backtesting, and financial dashboards"
];

export const cvHighlights = cvHighlightsFr;

export function getCvHighlights(locale: Locale): string[] {
  return locale === "en" ? cvHighlightsEn : cvHighlightsFr;
}
