import type { Locale } from "@/i18n/routing";
export type SkillGroup = { title: string; items: string[] };
const groups: Record<Locale, SkillGroup[]> = {
  fr: [
    { title: "Finance & analyse", items: ["Gestion d’actifs", "Analyse de fonds", "Allocation", "Backtesting", "FactSet", "Bloomberg Terminal"] },
    { title: "Données & recherche", items: ["Python", "SQL", "Pandas", "NumPy", "SciPy", "DuckDB", "SQLite"] },
    { title: "Développement & automatisation", items: ["TypeScript", "React", "Next.js", "FastAPI", "VBA", "Excel", "Access", "Git"] },
    { title: "IA & expérimentation", items: ["Ollama", "Modèles locaux", "Agents de développement", "Automatisation"] }
  ],
  en: [
    { title: "Finance & analysis", items: ["Asset management", "Fund analysis", "Allocation", "Backtesting", "FactSet", "Bloomberg Terminal"] },
    { title: "Data & research", items: ["Python", "SQL", "Pandas", "NumPy", "SciPy", "DuckDB", "SQLite"] },
    { title: "Development & automation", items: ["TypeScript", "React", "Next.js", "FastAPI", "VBA", "Excel", "Access", "Git"] },
    { title: "AI & experimentation", items: ["Ollama", "Local models", "Coding agents", "Automation"] }
  ]
};
export const aboutToolsGroups = groups.fr;
export const cvSkills = groups.fr;
export const workflowTools = ["Python", "SQL", "Git", "Excel", "FactSet", "Ollama"];
export function getAboutToolsGroups(locale: Locale): SkillGroup[] { return groups[locale]; }
export function getCvSkills(locale: Locale): SkillGroup[] { return groups[locale]; }
export function getWorkflowTools(locale: Locale): string[] { return locale === "fr" ? [...workflowTools, "Automatisation"] : [...workflowTools, "Automation"]; }
