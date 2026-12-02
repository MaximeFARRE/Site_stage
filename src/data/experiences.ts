import type { Locale } from "@/i18n/routing";

export type FeaturedExperience = {
  period: string;
  title: string;
  subtitle: string;
  description: string[];
  learnings: string[];
};

export type TimelineExperience = {
  period: string;
  title: string;
  description: string;
};

export type CvExperience = {
  period: string;
  title: string;
  description: string;
};

const featuredExperiencesFr: FeaturedExperience[] = [
  {
    period: "sept. 2026 - févr. 2027",
    title: "Assistant gérant stagiaire · Acer Finance",
    subtitle: "Gestion d’actifs, multigestion et gestion profilée",
    description: [
      "Au sein de l’équipe de gestion d’Acer Finance, j’interviens sur la sélection et l’analyse quantitative/qualitative de fonds (OPCVM, ETF), l’allocation d’actifs et le suivi de la gestion profilée.",
      "Je participe aux travaux de due diligence, de transparisation de portefeuilles (look-through), de backtesting d’allocations et d’analyse des risques (volatilité, drawdown, suivi des expositions et des benchmarks).",
      "J’accompagne également la production du reporting financier et réglementaire ainsi que l’automatisation de processus internes sous FactSet, Excel, VBA, Access et Python."
    ],
    learnings: [
      "Sélection de fonds, due diligence et allocation d’actifs",
      "Transparisation (look-through), mesure du risque et backtesting",
      "Reporting financier/réglementaire et automatisation de workflows",
      "Pratique quotidienne de FactSet, Excel, VBA, Access et Python"
    ]
  },
  {
    period: "18 mai - 4 sept. 2026",
    title: "Stagiaire Études et Développement · Eurotitrisation",
    subtitle: "Systèmes de contrôle financier, données et suivi opérationnel",
    description: [
      "Chez Eurotitrisation, j’ai contribué au développement et à l’amélioration des outils internes SAP Stepping Control et Control Tower dédiés au pilotage et à la fiabilisation des chaînes de traitements.",
      "J’ai travaillé sur l’automatisation des contrôles, l’analyse de données opérationnelles et le suivi des anomalies afin de sécuriser les flux et réduire les vérifications manuelles.",
      "J’ai également participé aux contrôles de conformité LCB-FT (lutte contre le blanchiment et le financement du terrorisme), dans un environnement financier fortement réglementé."
    ],
    learnings: [
      "Fiabilisation et suivi de chaînes de traitements financières",
      "Développement et automatisation sur SAP Stepping Control & Control Tower",
      "Analyse de données et contrôles de qualité opérationnelle",
      "Exigences réglementaires et contrôles LCB-FT"
    ]
  },
  {
    period: "févr. 2023 - aujourd’hui",
    title: "Cofondateur · Occifloc",
    subtitle: "Entreprise de personnalisation textile et objets",
    description: [
      "Occifloc m’a donné une expérience directe du pilotage d’activité : clients, prix, marges, production, délais, qualité et trésorerie. Les décisions ont des effets immédiats, ce qui oblige à suivre les bons indicateurs.",
      "Cette expérience m’a appris à vendre, organiser, suivre les chiffres, améliorer les processus et arbitrer rapidement. Elle m’a surtout donné une culture d’exécution et de responsabilité.",
      "Ce cadre reste utile pour la finance : raisonner avec des contraintes, prioriser, mesurer les coûts, suivre le cash-flow et garder une lecture claire des risques opérationnels."
    ],
    learnings: [
      "Pilotage opérationnel et sens des priorités",
      "Suivi de marge, cash-flow et logique économique",
      "Résolution de problèmes et amélioration continue",
      "Relation client, qualité de service et responsabilité"
    ]
  },

  {
    period: "sept. 2024 - aujourd’hui",
    title: "Responsable événementiel · Club Entrepreneurs",
    subtitle: "Animation et organisation d’un collectif étudiant (ESILV)",
    description: [
      "Cadrage d’événements et conférences, coordination des intervenants, logistique et suivi de calendrier pour le Club Entrepreneurs de l’ESILV."
    ],
    learnings: [
      "Coordination de parties prenantes et gestion de calendrier",
      "Organisation logistique et communication"
    ]
  }
];

const featuredExperiencesEn: FeaturedExperience[] = [
  {
    period: "Sep 2026 - Feb 2027",
    title: "Assistant Portfolio Manager Intern · Acer Finance",
    subtitle: "Asset management, multi-management & profiled portfolios",
    description: [
      "Within Acer Finance’s investment team, I work on quantitative and qualitative fund selection (UCITS, ETFs), asset allocation, and profiled portfolio monitoring.",
      "I contribute to fund due diligence, portfolio look-through analysis, allocation backtesting, and risk monitoring (volatility, drawdowns, exposures, and benchmark tracking).",
      "I also support financial and regulatory reporting as well as internal process automation using FactSet, Excel, VBA, Access, and Python."
    ],
    learnings: [
      "Fund selection, due diligence, and multi-asset allocation",
      "Portfolio look-through, risk monitoring, and backtesting",
      "Financial & regulatory reporting and workflow automation",
      "Hands-on use of FactSet, Excel, VBA, Access, and Python"
    ]
  },
  {
    period: "May 18 - Sep 4, 2026",
    title: "Studies & Development Intern · Eurotitrisation",
    subtitle: "Financial control systems, data & operational monitoring",
    description: [
      "At Eurotitrisation, I contributed to developing and improving internal tools (SAP Stepping Control and Control Tower) used to monitor and secure processing chains.",
      "I worked on control automation, operational data analysis, and anomaly tracking to strengthen workflow reliability and reduce manual checks.",
      "I also participated in AML/CFT (anti-money laundering and counter-terrorism financing) compliance controls within a regulated securitization environment."
    ],
    learnings: [
      "Financial processing-chain monitoring and reliability",
      "Automation on SAP Stepping Control & Control Tower",
      "Operational data analysis and control quality",
      "Regulatory environment and AML/CFT compliance checks"
    ]
  },
  {
    period: "Feb 2023 - Present",
    title: "Co-founder · Occifloc",
    subtitle: "Textile and promotional items customization company",
    description: [
      "Occifloc gave me direct operating management exposure: clients, pricing, margins, production, deadlines, quality, and cash management. Decisions have immediate effects, which forces you to track the right indicators.",
      "This experience taught me how to sell, organize, monitor numbers, improve processes, and arbitrate quickly. Above all, it built a strong execution and accountability mindset.",
      "This remains highly relevant to finance: reasoning under constraints, setting priorities, measuring costs, tracking cash flow, and maintaining a clear view of operating risks."
    ],
    learnings: [
      "Operational management and prioritization",
      "Margin tracking, cash-flow monitoring, and economic logic",
      "Problem solving and continuous improvement",
      "Client relationship, service quality, and accountability"
    ]
  },

  {
    period: "Sep 2024 - Present",
    title: "Events Lead · Club Entrepreneurs",
    subtitle: "Student collective organization (ESILV)",
    description: [
      "Event framing, speaker coordination, logistics, and timeline execution for ESILV’s Club Entrepreneurs."
    ],
    learnings: [
      "Stakeholder coordination and timeline ownership",
      "Event logistics and communication"
    ]
  }
];

const timelineExperiencesFr: TimelineExperience[] = [
  { period: "", title: "Certification AMF", description: "Certification des connaissances réglementaires et financières." },
  {
    period: "2024 - aujourd’hui",
    title: "ESILV · Études en ingénierie financière",
    description:
      "Formation en ingénierie financière orientée finance de marché, produits dérivés, risque, outils quantitatifs et programmation. Elle structure mon socle académique et renforce mon approche des marchés, du portefeuille et de l’analyse de données."
  },
  {
    period: "2022 - 2024",
    title: "Classe préparatoire PTSI / PT · Lycée Jean Dupuy",
    description:
      "Une période fondatrice dans ma méthode de travail. La prépa m’a appris la rigueur, la discipline, la modélisation et la résolution de problèmes sous contrainte de temps, notamment en mathématiques, physique et sciences de l’ingénieur."
  },
  {
    period: "2019 - 2025",
    title: "Professeur particulier · Mathématiques et physique",
    description:
      "Donner des cours m’a appris à expliquer clairement, adapter le niveau de détail et structurer un raisonnement étape par étape. Cette expérience renforce ma capacité à rendre un sujet technique compréhensible."
  }
];

const timelineExperiencesEn: TimelineExperience[] = [
  { period: "", title: "AMF certification", description: "Certification in financial and regulatory knowledge." },
  {
    period: "2024 - Present",
    title: "ESILV · Financial Engineering studies",
    description:
      "Financial engineering curriculum focused on capital markets, derivatives, risk, quantitative tools, and programming. It structures my academic foundation and reinforces my approach to markets, portfolios, and data analysis."
  },
  {
    period: "2022 - 2024",
    title: "PTSI / PT preparatory classes · Lycee Jean Dupuy",
    description:
      "A foundational period for my working method. Preparatory classes taught me rigor, discipline, modeling, and time-constrained problem solving, especially in mathematics, physics, and engineering sciences."
  },
  {
    period: "2019 - 2025",
    title: "Private Tutor · Mathematics and Physics",
    description:
      "Teaching helped me explain clearly, adapt the level of detail, and structure reasoning step by step. This experience strengthened my ability to make technical topics understandable."
  }
];

const earlyExperiencesFr: TimelineExperience[] = [
  {
    period: "juil. 2021 - août 2021",
    title: "Assistant production · PLASTISUD",
    description:
      "Travail en environnement industriel avec contraintes de rythme, précision et continuité. Une expérience utile pour comprendre ce que signifie produire, suivre une cadence et rester fiable sur une tâche répétée."
  },
  {
    period: "juil. 2020 - août 2020",
    title: "Assistant production · PLASTISUD",
    description:
      "Deuxième saison dans un cadre industriel, avec davantage de maturité dans l’organisation, la discipline et la tenue d’un rythme de travail régulier."
  },
  {
    period: "juil. 2019 - août 2019",
    title: "Chef d’équipe · Exploitation agricole Laurac",
    description:
      "Expérience de terrain avec responsabilité d’équipe, organisation des tâches et suivi du travail réalisé. Elle m’a appris l’effort, la fiabilité et la clarté dans les consignes."
  },
  {
    period: "févr. 2019",
    title: "Stagiaire · O2SPOT",
    description:
      "Première immersion professionnelle, utile pour découvrir un cadre de travail structuré, des attentes précises et des échanges professionnels formalisés."
  },
  {
    period: "juil. 2018 - août 2018",
    title: "Ouvrier agricole · Exploitation agricole Laurac",
    description:
      "Première expérience de travail exigeante, très terrain, qui m’a appris tôt la régularité, le sérieux et la fiabilité dans l’exécution."
  }
];

const earlyExperiencesEn: TimelineExperience[] = [
  {
    period: "Jul 2021 - Aug 2021",
    title: "Production Assistant · PLASTISUD",
    description:
      "Worked in an industrial environment with pace, precision, and continuity constraints. It taught me what reliable production really means: maintaining output, following cadence, and staying consistent on repetitive tasks."
  },
  {
    period: "Jul 2020 - Aug 2020",
    title: "Production Assistant · PLASTISUD",
    description:
      "Second season in an industrial setting, with stronger discipline, organization, and ability to sustain a regular work rhythm."
  },
  {
    period: "Jul 2019 - Aug 2019",
    title: "Team Lead · Laurac Farm",
    description:
      "Field experience with team responsibility, task organization, and follow-up on execution. It taught me effort, reliability, and clarity in instructions."
  },
  {
    period: "Feb 2019",
    title: "Intern · O2SPOT",
    description:
      "First professional immersion, useful to discover a structured work environment, clear expectations, and formal professional communication."
  },
  {
    period: "Jul 2018 - Aug 2018",
    title: "Farm Worker · Laurac Farm",
    description:
      "First demanding field work experience. It taught me consistency, seriousness, and reliability in execution very early."
  }
];

const cvExperiencesFr: CvExperience[] = [
  { period: "sept. 2026 - févr. 2027", title: "Assistant gérant stagiaire · Acer Finance", description: "Analyse de fonds, allocation, risques, reporting et automatisation." },
  { period: "18 mai - 4 sept. 2026", title: "Stagiaire · Études et Développement · Eurotitrisation", description: "Outils SAP Stepping Control et Control Tower, automatisation, suivi des traitements, analyse de données et contrôles LCB-FT." },
  {
    period: "2023 - Aujourd’hui",
    title: "Cofondateur · Occifloc",
    description:
      "Développement d’une activité de personnalisation textile, gestion du budget, suivi des marges, pilotage de la trésorerie, mise en place de KPI financiers et amélioration des process."
  },

  {
    period: "2019 - 2025",
    title: "Professeur particulier · Mathématiques / Physique",
    description:
      "Explication de sujets techniques, adaptation au niveau de l’élève et structuration d’un raisonnement mathématique étape par étape."
  }
];

const cvExperiencesEn: CvExperience[] = [
  { period: "Sep 2026 - Feb 2027", title: "Assistant portfolio manager intern · Acer Finance", description: "Fund analysis, allocation, risk, reporting and automation." },
  { period: "May 18 - Sep 4, 2026", title: "Studies and Development intern · Eurotitrisation", description: "SAP Stepping Control and Control Tower, automation, process monitoring, data analysis and AML/CFT controls." },
  {
    period: "2023 - Present",
    title: "Co-founder · Occifloc",
    description:
      "Built and managed a textile customization activity, including budget ownership, margin tracking, cash management, financial KPI setup, and process improvements."
  },

  {
    period: "2019 - 2025",
    title: "Private Tutor · Mathematics / Physics",
    description:
      "Explained technical topics, adapted to student level, and structured mathematical reasoning step by step."
  }
];

const educationEntriesFr: CvExperience[] = [
  { period: "", title: "Certification AMF", description: "Certification des connaissances réglementaires et financières." },
  {
    period: "2024 - aujourd’hui",
    title: "ESILV · Études en ingénierie financière",
    description:
      "Parcours orienté ingénierie financière : market risk, equity derivatives, commodities markets, machine learning for finance."
  },
  {
    period: "2022 - 2024",
    title: "Classe préparatoire PTSI / PT · Lycée Jean Dupuy",
    description:
      "Formation exigeante en mathématiques, physique et rigueur analytique."
  }
];

const educationEntriesEn: CvExperience[] = [
  { period: "", title: "AMF certification", description: "Certification in financial and regulatory knowledge." },
  {
    period: "2024 - Present",
    title: "ESILV · Financial Engineering studies",
    description:
      "Financial engineering track focused on market risk, equity derivatives, commodities markets, and machine learning for finance."
  },
  {
    period: "2022 - 2024",
    title: "PTSI / PT preparatory classes · Lycee Jean Dupuy",
    description:
      "Demanding training in mathematics, physics, and analytical rigor."
  }
];

export const featuredExperiences = featuredExperiencesFr;
export const timelineExperiences = timelineExperiencesFr;
export const earlyExperiences = earlyExperiencesFr;
export const cvExperiences = cvExperiencesFr;
export const educationEntries = educationEntriesFr;

export function getFeaturedExperiences(locale: Locale): FeaturedExperience[] {
  return locale === "en" ? featuredExperiencesEn : featuredExperiencesFr;
}

export function getTimelineExperiences(locale: Locale): TimelineExperience[] {
  return locale === "en" ? timelineExperiencesEn : timelineExperiencesFr;
}

export function getEarlyExperiences(locale: Locale): TimelineExperience[] {
  return locale === "en" ? earlyExperiencesEn : earlyExperiencesFr;
}

export function getCvExperiences(locale: Locale): CvExperience[] {
  return locale === "en" ? cvExperiencesEn : cvExperiencesFr;
}

export function getEducationEntries(locale: Locale): CvExperience[] {
  return locale === "en" ? educationEntriesEn : educationEntriesFr;
}
