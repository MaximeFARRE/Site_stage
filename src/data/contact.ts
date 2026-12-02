import { socialLinks } from "./social-links";

export type ContactMethod = {
  title: string;
  value: string;
  href: string;
  description: { fr: string; en: string };
};

export const contactMethods: ContactMethod[] = [
  {
    title: "Email",
    value: socialLinks.email,
    href: `mailto:${socialLinks.email}`,
    description: { fr: "Le moyen le plus direct pour échanger autour d’un stage, d’une opportunité ou d’un sujet d’analyse.", en: "The most direct way to discuss an internship, an opportunity or an analytical topic." },
  },
  {
    title: "LinkedIn",
    value: socialLinks.linkedin.replace("https://", ""),
    href: socialLinks.linkedin.replace("https://linkedin.com", "https://www.linkedin.com"),
    description: { fr: "Pour découvrir mon parcours, mes expériences et prendre contact dans un cadre professionnel.", en: "Explore my background and experience and connect professionally." },
  },
  {
    title: "GitHub",
    value: socialLinks.github,
    href: socialLinks.github,
    description: { fr: "Pour consulter mes projets, mes outils et ma manière de structurer du code orienté analyse.", en: "Explore my projects, tools and approach to structuring analytical code." },
  },
];
