import type { Locale } from "@/i18n/routing";

const cvHighlightsFr = [
  "ESILV Ingénierie Financière · Certification AMF",
  "Stages Acer Finance (gestion d’actifs) & Eurotitrisation",
  "Recherche stage de fin d’études à partir de janvier 2028",
  "Python, SQL, DuckDB, FactSet, VBA & outils d’allocation / backtesting"
];

const cvHighlightsEn = [
  "ESILV Financial Engineering · AMF Certified",
  "Internships at Acer Finance (Asset Management) & Eurotitrisation",
  "Seeking a final-year internship from January 2028",
  "Python, SQL, DuckDB, FactSet, VBA & allocation / backtesting tools"
];

export const cvHighlights = cvHighlightsFr;

export function getCvHighlights(locale: Locale): string[] {
  return locale === "en" ? cvHighlightsEn : cvHighlightsFr;
}
