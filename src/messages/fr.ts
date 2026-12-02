const fr = {
  Navbar: {
    brandAriaLabel: "Retour à l'accueil",
    menu: "Menu",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    language: "Langue",
    localeFr: "FR",
    localeEn: "EN",
    nav: {
      about: "À propos",
      projects: "Projets",
      experiences: "Parcours",
      cv: "CV",
      contact: "Contact"
    }
  },
  Footer: {
    email: "Email",
    linkedin: "LinkedIn",
    github: "GitHub"
  },
  Hero: {
    headline: "Finance quantitative, analyse de portefeuille et développement d'outils financiers.",
    shortBio:
      "Étudiant en ingénierie financière à l'ESILV, orienté finance de marché, asset management et outils financiers. J'utilise Python, SQL, Linux et Streamlit pour analyser des données, backtester des stratégies et structurer des tableaux de bord.",
    viewProjects: "Voir mes projets",
    downloadCv: "Télécharger mon CV",
    education: "Formation",
    location: "Localisation",
    availability: "Disponibilité",
    availabilityValue: "Ouvert aux opportunités",
    currently: "Actuellement",
    currentGoal:
      "Je recherche un stage de fin d’études à partir de janvier 2028 en gestion d’actifs, multigestion, analyse financière ou recherche quantitative.",
    objective: "Objectif"
  },
  HomePage: {
    metadataTitle: "Accueil",
    metadataDescription:
      "Portfolio orienté finance quantitative et technologie : projets, expériences et outils d'analyse financière.",
    profileLabel: "Profil",
    profileTitle: "Finance, données et exécution",
    profileDescription:
      "Une formation en ingénierie financière, une pratique régulière des outils data et une capacité à produire des analyses exploitables.",
    learnMore: "En savoir plus",
    pillars: {
      finance: {
        label: "Finance",
        headline: "Marchés et portefeuilles",
        body:
          "Analyse de portefeuille, gestion d'actifs, private equity et lecture du risque. Une approche structurée des données financières et des décisions d'investissement."
      },
      execution: {
        label: "Exécution",
        headline: "Indicateurs et opérations",
        body:
          "Avec Occifloc, j'ai travaillé sur le suivi des marges, la trésorerie, la relation client et l'organisation opérationnelle. Un cadre concret pour décider sous contrainte."
      },
      technology: {
        label: "Technologie",
        headline: "Python, SQL et dashboards",
        body:
          "Développement d'outils en Python, SQL et Streamlit pour structurer des données, backtester des stratégies et visualiser des indicateurs financiers."
      }
    },
    ctaTitle: "Vous souhaitez en savoir plus ?",
    ctaDescription:
      "Je suis disponible pour échanger sur des opportunités en finance de marché, asset management, private equity, analyse ou outils quantitatifs.",
    ctaContact: "Me contacter",
    ctaAbout: "En savoir plus"
  },
  FeaturedProjects: {
    badge: "Projets sélectionnés",
    title: "Outils et analyses construits",
    description:
      "Des projets centrés sur la finance quantitative, la structuration de données, le backtesting et le suivi d'indicateurs.",
    allProjects: "Tous les projets",
    selected: "Sélection",
    viewAllMobile: "Voir tous les projets"
  },
  ProjectMix: {
    title: "Projets par domaine",
    total: "{count, plural, one {# projet} other {# projets}}",
    note: "Un projet peut relever de plusieurs domaines.",
    categories: {
      finance: "Finance quantitative",
      data: "Données financières",
      automation: "IA et automatisation",
      operations: "Entrepreneuriat et applis",
      academic: "Projets académiques"
    }
  },
  ProjectsPage: {
    metadataTitle: "Projets",
    metadataDescription:
      "Projets en finance quantitative, analyse de données et automatisation : outils, dashboards et études orientées décision.",
    badge: "Projets",
    title: "Des projets orientés finance, données et outils d'analyse.",
    description:
      "Cette page rassemble des projets autour de la finance quantitative, de la structuration de données, du backtesting, des dashboards et de l'automatisation. Chaque projet montre une façon de travailler : cadrer un besoin, nettoyer les données, construire un outil lisible et interpréter les résultats.",
    categories: {
      all: "Tous",
      finance: "Finance quantitative et investissement",
      data: "Données financières",
      automation: "IA et automatisation",
      operations: "Entrepreneuriat et applications",
      academic: "Projets académiques"
    },
    featuredBadge: "Projets mis en avant",
    featuredTitle: "Les projets les plus représentatifs de mon profil",
    selected: "Sélection",
    whatProjectShows: "Ce que ce projet démontre",
    keyResultLabel: "Résultat clé",
    keyResultFallback: "détail complet sur la page projet.",
    viewProject: "Voir le projet",
    noFeaturedForCategory: "Aucun projet mis en avant pour la catégorie « {category} ».",
    allProjectsBadge: "Tous les projets",
    allProjectsTitle: "Une sélection de projets construits avec une logique d'analyse",
    allProjectsDescription:
      "Chaque projet part d'un besoin précis : suivre un portefeuille, tester une stratégie, structurer des données ou piloter une activité. L'objectif est de produire un résultat exploitable, pas seulement une démonstration technique.",
    whatThisShows: "Ce que cela montre",
    viewDetail: "Voir le détail",
    resultCount: "{count, plural, one {# projet affiché} other {# projets affichés}}",
    noProjectForCategory: "Aucun projet trouvé pour la catégorie « {category} ».",
    ctaBadge: "Aller plus loin",
    ctaTitle: "Chaque projet peut être détaillé davantage en entretien.",
    ctaDescription:
      "Cette sélection donne une vue synthétique de ma manière de travailler. En entretien, je peux revenir sur les hypothèses, les choix de données, les limites, les arbitrages techniques et les résultats obtenus.",
    ctaContact: "Me contacter",
    ctaCv: "Voir mon CV"
  },
  AboutPage: {
    metadataTitle: "À propos",
    metadataDescription:
      "Profil de Maxime Farré : ingénierie financière, analyse de portefeuille, Python, SQL et construction d'outils financiers.",
    badge: "À propos",
    subtitle: "Ingénierie financière · Python · Analyse de portefeuille",
    title: "À propos",
    intro:
      "Je m'appelle Maxime Farré. Je développe un profil centré sur la finance de marché, l'analyse de portefeuille et les outils data. J'aime cadrer un problème, structurer les données, produire une analyse lisible et construire un support utile à la décision.",
    chips: {
      marketFinance: "Finance de marché",
      operations: "Pilotage opérationnel",
      dataTools: "Data, automatisation et outils"
    },
    professionalProfile: "Mon profil professionnel",
    qualityParagraph:
      "Au-delà du cadre académique, je cherche à produire des choses concrètes et vérifiables : une base qui tient dans la durée, un dashboard qu'on peut vraiment utiliser, une analyse qu'on peut relire et corriger. La qualité du livrable compte autant que le raisonnement.",
    professionalIdentity: "Identité professionnelle",
    traitsTitle: "Compétences et méthodes",
    traits: [
      "Socle finance de marché & gestion d’actifs (ESILV, certification AMF, FactSet)",
      "Python, SQL, DuckDB, VBA et TypeScript appliqués à la finance",
      "Usage maîtrisé de l’IA et des modèles locaux avec contrôle et vérification",
      "Autonomie, rigueur analytique et sens de l’exécution"
    ],
    todayTitle: "Aujourd'hui",
    todayDescription:
      "Je cherche à travailler sur des sujets exigeants en finance, analyse et outils quantitatifs, avec un niveau d'attente élevé sur la rigueur, la précision et la qualité d'exécution.",
    toolsBadge: "Outils maîtrisés",
    toolsTitle: "Outils",
    toolsDescription:
      "J'utilise les outils comme des supports de fiabilité : mieux collecter les données, réduire les tâches répétitives, suivre des indicateurs et rendre une analyse plus claire. L'objectif est d'améliorer la qualité du raisonnement, pas d'empiler des outils.",
    pillarsBadge: "Trois axes de travail",
    pillarsTitle: "Domaines de compétence",
    pillarsDescription:
      "Mon parcours repose sur une base d'ingénierie financière, une pratique technique régulière et une expérience de pilotage réel. Ces trois axes me servent à analyser, construire et livrer.",
    aiSectionBadge: "Finance & IA",
    aiSectionTitle: "Maîtrise financière sans IA, et IA comme levier d’exécution",
    aiSectionIntro:
      "Je considère les outils d’IA comme un vrai avantage compétitif lorsqu’ils reposent sur une expertise métier solide. Mon objectif est clair : maîtriser les fondamentaux financiers et quantitatifs par moi-même, puis utiliser l’IA pour accélérer la construction, l’automatisation et la vérification.",
    aiFinanceWithoutLabel: "01 · Sans IA",
    aiFinanceWithoutTitle: "Fondamentaux finance de marché & quant",
    aiFinanceWithoutBody:
      "Modèles d’allocation (Markowitz, Risk Parity, Min Variance, CVaR, HRP), mesure du risque (Sharpe, Sortino, drawdown, Tracking Error, VaR), pricing Monte Carlo/Black-Scholes, sélection de fonds, transparisation, due diligence, certification AMF et pratique de FactSet et Bloomberg Terminal.",
    aiLeverageLabel: "02 · Avec IA",
    aiLeverageTitle: "Un multiplicateur d’ingénierie et d’automatisation",
    aiLeverageBody:
      "Orchestration de modèles locaux (Ollama), supervision et traces de workflows (Agent Lab), automatisation documentaire et développement assisté par agents — toujours encadrés par des tests, des contrôles de cohérence et une validation métier rigoureuse.",
    motivationBadge: "Ce qui me motive",
    motivationTitle: "Centres d’intérêt",
    motivationParagraph1:
      "Ce qui me motive, c'est travailler sur des sujets où la qualité de l'analyse change vraiment le résultat : pricing, gestion de portefeuille, risque, données financières. Des environnements où on est attendu sur la précision, pas seulement sur l'intention.",
    motivationParagraph2:
      "À terme, je veux construire une expertise solide en gestion d'actifs et analyse quantitative. Je cherche des contextes où la courbe d'apprentissage est raide et où les responsabilités suivent le niveau de travail fourni.",
    sportsBadge: "Sport et mentalité",
    sportsTitle: "Sport",
    sportsParagraph1:
      "Le sport occupe une place importante dans mon équilibre. Triathlon, course à pied, cyclisme ou projets en autonomie m'ont appris à préparer un effort, tenir un plan et rester lucide lorsque la fatigue s'installe.",
    sportsParagraph2:
      "J'y retrouve des qualités que j'essaie aussi d'appliquer dans le travail : régularité, patience, résistance à l'effort, gestion de l'incertitude et volonté de progresser sans brûler les étapes.",
    keyNumbersBadge: "Repères clés",
    keyNumbersTitle: "Repères",
    summaryBadge: "En bref",
    summaryTitle: "Profil",
    faqBadge: "FAQ recruteur",
    faqTitle: "Questions fréquentes",
    faqDescription:
      "Cette section précise ma logique de parcours, la place de la technique et le type d'opportunités que je recherche aujourd'hui."
  },
  ContactPage: {
    metadataTitle: "Contact",
    metadataDescription:
      "Contacter Maxime Farré pour une opportunité en finance de marché, analyse financière, private equity ou outils quantitatifs.",
    badge: "Contact · Opportunités · Échanges",
    title: "Contact",
    description:
      "Une question, un projet ou un intérêt commun ? Je suis ouvert aux échanges autour de la finance, des données et des outils.",
    writeEmail: "M'écrire par email",
    viewCv: "Voir mon CV",
    availabilityTitle: "Disponibilité",
    availabilityHeading: "Disponible pour échanger",
    availabilityDescription:
      "Je suis ouvert aux échanges professionnels autour de la gestion d’actifs, de la recherche quantitative et des outils financiers.",
    info: {
      locationLabel: "Localisation",
      locationValue: "Paris, France",
      formatLabel: "Format",
      formatValue: "stage, mission, échange professionnel",
      domainsLabel: "Domaines",
      domainsValue: "finance, analyse, data, outils financiers"
    },
    contactLabel: "Me contacter",
    contactTitle: "Canaux de contact",
    methods: {
      emailDescription:
        "Le moyen le plus direct pour échanger autour d'un stage, d'une opportunité ou d'un sujet d'analyse.",
      linkedinDescription:
        "Pour découvrir mon parcours, mes expériences et prendre contact dans un cadre professionnel.",
      githubDescription:
        "Pour consulter mes projets, mes outils et ma manière de structurer du code orienté analyse."
    },
    open: "Ouvrir",
    directMessageLabel: "Message direct",
    directMessageTitle: "Écrire par email",
    directMessageDescription:
      "Si votre sujet est clair, quelques lignes suffisent. Je pourrai ensuite répondre rapidement ou poursuivre l'échange sur LinkedIn si cela s'y prête mieux.",
    sendEmail: "Envoyer un email",
    nextLabel: "Suite",
    nextTitle: "CV et projets",
    nextDescription:
      "Le site présente mon parcours, mes expériences et les projets qui illustrent ma manière d'analyser, structurer et construire.",
    viewProjects: "Voir mes projets"
  },
  ExperiencesPage: {
    metadataTitle: "Expériences",
    metadataDescription:
      "Expériences académiques et opérationnelles en finance, investissement, pilotage d'activité et exécution.",
    badge: "Expériences",
    heroTitle: "Parcours professionnel et formation",
    heroDescription:
      "Mon parcours combine formation en ingénierie financière, projets quantitatifs, analyse d'investissement, responsabilités opérationnelles et expériences de terrain. Je cherche à construire un profil capable d'analyser, structurer et livrer.",
    featuredBadge: "Expériences clés",
    featuredTitle: "Expériences professionnelles",
    featuredDescription:
      "Ce sont les expériences qui ont le plus renforcé ma manière de travailler : suivre des indicateurs, analyser un dossier, organiser une équipe et livrer avec régularité.",
    learningCardTitle: "Ce que cela m'a apporté",
    timelineBadge: "Formation et progression",
    timelineTitle: "Formation et certification",
    narrativeBadge: "Ce que raconte ce parcours",
    narrativeTitle: "Parcours",
    narrativeParagraph1:
      "Quand je regarde mon parcours, je vois une progression claire : des expériences de terrain, une formation scientifique exigeante, puis des projets orientés finance, données et organisation. Chaque étape a renforcé ma méthode.",
    narrativeParagraph2:
      "Ce chemin m'a appris qu'un bon résultat dépend surtout de la clarté du cadre, de la qualité des données, de la régularité d'exécution et de la capacité à corriger rapidement.",
    developmentBadge: "Ce que j'essaie de développer",
    developmentTitle: "Compétences",
    developmentParagraph1:
      "Ces expériences m'ont donné des réflexes concrets : cadrer un besoin, choisir les bons indicateurs, produire quelque chose qu'on peut vérifier et corriger.",
    developmentParagraph2:
      "Ce que je cherche maintenant, c'est appliquer cette méthode à des sujets financiers plus complexes, avec un niveau d'exigence élevé.",
    toolsBadge: "Outils et méthodes de travail",
    toolsTitle: "Outils et technologies",
    toolsDescription:
      "Au-delà des outils académiques, j'utilise des outils de développement, d'automatisation et de structuration de workflows. Ils me servent à accélérer les tâches répétitives, fiabiliser les analyses, documenter les étapes et produire des supports plus propres.",
    earlyBadge: "Premières expériences",
    earlyTitle: "Autres expériences",
    earlyDescription:
      "Ces expériences sont plus anciennes, mais elles comptent. Elles m'ont appris tôt la discipline, la régularité, le respect des consignes et la fiabilité dans l'exécution."
  },
  CvPage: {
    metadataTitle: "CV",
    metadataDescription:
      "CV de Maxime Farré : formation en ingénierie financière, expériences, compétences en finance quantitative et outils data.",
    badge: "CV · Profil · Parcours",
    heroTitle:
      "Curriculum vitae",
    heroDescription:
      "Je suis étudiant à l'ESILV en ingénierie financière, avec un intérêt marqué pour les marchés, l'asset management, le private equity, l'analyse financière et la recherche quantitative.",
    downloadCv: "Télécharger le CV",
    contact: "Me contacter",
    quickOverview: "Aperçu rapide",
    quickAvailabilityLine1: "Stage de fin d’études",
    quickAvailabilityLine2: "À partir de janvier 2028",
    pdfBadge: "CV PDF",
    download: "Télécharger",
    positioningBadge: "Positionnement",
    positioningTitle: "Profil",
    positioningDescription:
      "Une base académique sérieuse en finance, une vraie expérience opérationnelle, et une capacité à construire des outils exploitables. Je ne me limite pas à l'analyse : je cherche aussi à produire des supports fiables, testables et utiles.",
    summaryBadge: "Résumé",
    summary: {
      finance: {
        title: "Finance",
        description:
          "Pricing d'options, mesure du risque, optimisation de portefeuille, compréhension des marchés et premiers travaux en finance quantitative."
      },
      technology: {
        title: "Technologie",
        description:
          "Développement d'outils en Python, SQL, DuckDB, VBA et TypeScript, structuration de données financières, automatisation et workflows IA locaux."
      },
      operations: {
        title: "Pilotage",
        description:
          "Pilotage d'activité, suivi des marges, trésorerie, indicateurs, prise de décision sous contrainte et sens des responsabilités."
      },
      mindset: {
        title: "Mentalité",
        description:
          "Rigueur, autonomie, documentation, capacité d'adaptation et régularité dans les projets qui demandent de la précision."
      }
    },
    experienceBadge: "Parcours",
    experienceTitle: "Expériences principales",
    educationBadge: "Formation",
    educationTitle: "Formation et socle académique",
    skillsBadge: "Compétences",
    skillsTitle: "Compétences clés",
    pdfTitle: "Consulter la version complète de mon CV",
    pdfDescription:
      "Cette page présente une version synthétique de mon parcours. La version PDF permet d'avoir une lecture plus directe et plus classique pour un recruteur.",
    openPdf: "Ouvrir le CV PDF",
    ctaBadge: "Aller plus loin",
    ctaTitle: "Projets et parcours",
    ctaDescription:
      "Chaque projet du site est documenté avec son contexte, ses choix techniques, ses limites et ses résultats. Une lecture plus complète que ce que tient un CV d'une page.",
    viewProjects: "Voir mes projets",
    viewExperiences: "Voir mes expériences"
  },
  ProjectDetailPage: {
    notFoundTitle: "Projet introuvable",
    notFoundDescription: "Le projet demandé n'existe pas ou n'est plus disponible.",
    backToProjects: "Retour aux projets",
    whatItShows: "Ce que ce projet démontre",
    myRole: "Mon rôle",
    links: "Liens",
    context: "Contexte",
    objective: "Objectif",
    demoBadge: "Démonstration",
    demoTitle: "Le projet en action",
    deepDiveBadge: "Deep dive",
    deepDiveTitle: "Lecture technique du projet",
    galleryBadge: "Captures",
    galleryTitle: "Écrans et visualisations clés",
    architectureBadge: "Architecture",
    architectureTitle: "Organisation technique",
    pipelineBadge: "Pipeline",
    pipelineTitle: "Flux de données",
    technicalChoicesBadge: "Choix techniques",
    technicalChoicesTitle: "Décisions structurantes",
    reliabilityBadge: "Fiabilité",
    reliabilityTitle: "Qualité et contrôles",
    limitationsBadge: "Limites",
    limitationsTitle: "Points d'attention actuels",
    nextStepsBadge: "Évolutions",
    nextStepsTitle: "Prochaines étapes",
    challengesBadge: "Difficultés rencontrées",
    challengesTitle: "Les principaux enjeux du projet",
    outcomesBadge: "Résultats et apprentissages",
    outcomesTitle: "Ce que j'en retiens",
    otherProjectsBadge: "Autres projets",
    otherProjectsTitle: "Continuer la visite",
    seeProject: "Voir ce projet",
    ctaBadge: "Échanger",
    ctaTitle: "Je peux détailler les choix techniques et les résultats en entretien.",
    ctaDescription:
      "Si ce projet vous intéresse, je peux revenir plus précisément sur le besoin initial, la structure des données, les hypothèses, les difficultés rencontrées et les limites de l'analyse.",
    ctaContact: "Me contacter",
    ctaProjects: "Voir tous les projets"
  }
};

export type Messages = typeof fr;

export default fr;
