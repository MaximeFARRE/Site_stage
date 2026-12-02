import type { Project, ProjectDeepDiveBlock, ProjectGalleryItem } from "./projects";

type LocalizedGalleryItem = {
  src: string;
  alt: { fr: string; en: string };
  caption: { fr: string; en: string };
};

type LocalizedBlock = {
  title: { fr: string; en: string };
  detail: { fr: string; en: string };
};

type Text = {
  title: string;
  category: string;
  short: string;
  context: string;
  role: string;
  features: string[];
  limitations: string[];
  result: string;
  dataFlow?: string[];
  quality?: string[];
};

type Entry = {
  slug: string;
  technologies: string[];
  featured: boolean;
  url?: string;
  image?: string;
  gallery?: LocalizedGalleryItem[];
  architecture?: LocalizedBlock[];
  technicalChoices?: LocalizedBlock[];
  fr: Text;
  en: Text;
};

// Descriptions reflect implemented work and explicit limits, without hypothetical performance claims.
const entries: Entry[] = [
  {
    slug: "portfolio-engine-v2",
    featured: true,
    technologies: ["Python", "BT", "Skfolio", "Optuna", "FastAPI", "React", "SQLite"],
    image: "/images/projects/portfolio_engine_overview.png",
    gallery: [
      {
        src: "/images/projects/portfolio_engine_overview.png",
        alt: {
          fr: "Portfolio Engine V2 — Global Market & Macro Overview",
          en: "Portfolio Engine V2 — Global Market & Macro Overview",
        },
        caption: {
          fr: "Terminal Global Market & Macro Overview : suivi cross-asset (MSCI World, taux 10 ans US/Euro, VIX, Or, Brent), tableau actions Net Total Return avec Max Drawdown et comparaison base 100.",
          en: "Global Market & Macro Overview terminal: cross-asset monitor (MSCI World, US/Euro 10Y yields, VIX, Gold, Brent), Net Total Return equities table with Max Drawdown, and base-100 comparison.",
        },
      },
      {
        src: "/images/projects/portfolio_engine_strategy_lab.png",
        alt: {
          fr: "Portfolio Engine V2 — Strategy Lab et registre de backtests",
          en: "Portfolio Engine V2 — Strategy Lab and backtest registry",
        },
        caption: {
          fr: "Strategy Lab : bibliothèque de 26 backtests sauvegardés (phases recherche et validation), comparaison multi-stratégies en base 100 et onglets Synthèse, Performance, Risque, Allocation et Transactions.",
          en: "Strategy Lab: registry of 26 saved backtests (research and validation phases), multi-strategy base-100 cumulative comparison, and Summary, Performance, Risk, Allocation, and Transactions tabs.",
        },
      },
      {
        src: "/images/projects/portfolio_engine_optimizer_oos.png",
        alt: {
          fr: "Portfolio Engine V2 — Strategy Optimizer et performance hors échantillon",
          en: "Portfolio Engine V2 — Strategy Optimizer and out-of-sample performance",
        },
        caption: {
          fr: "Strategy Optimizer : comparaison hors échantillon (période Test disjointe) de 8 méthodes d’allocation calibrées sur Train (Markowitz, Equal Weight, Max Sharpe, Max Diversification, Risk Parity, Min Variance, Min CVaR, HRP).",
          en: "Strategy Optimizer: out-of-sample comparison (disjoint Test window) of 8 allocation models calibrated on Train (Markowitz, Equal Weight, Max Sharpe, Max Diversification, Risk Parity, Min Variance, Min CVaR, HRP).",
        },
      },
      {
        src: "/images/projects/portfolio_engine_frontier.png",
        alt: {
          fr: "Portfolio Engine V2 — Frontière efficiente et validation des données",
          en: "Portfolio Engine V2 — Efficient frontier and data validation checks",
        },
        caption: {
          fr: "Frontière efficiente (estimation Train) positionnant les 8 modèles dans le plan volatilité annualisée / rendement attendu, accompagnée des contrôles de validation sur les séries ajustées.",
          en: "Efficient frontier (Train estimation) plotting all 8 models in annualized volatility vs. expected return space, alongside data-validation warnings on adjusted price series.",
        },
      },
    ],
    architecture: [
      {
        title: { fr: "Moteur quantitatif partagé", en: "Shared quantitative engine" },
        detail: {
          fr: "Cœur Python (BT, Skfolio, Optuna) exposant les mêmes moteurs de backtest, d’optimisation et de calcul de risque à la fois en CLI, via une API FastAPI et dans l’interface React.",
          en: "Python core (BT, Skfolio, Optuna) exposing identical backtesting, optimization, and risk engines across CLI, FastAPI endpoints, and the React workspace.",
        },
      },
      {
        title: { fr: "Terminal marchés & régimes macro", en: "Markets & macro-regime terminal" },
        detail: {
          fr: "Alimenté localement par Financial Data Engine : suivi cross-asset, actions Net Total Return, indicateurs de stress (US HY Spread, pente 10Y–2Y, VIX), quadrant de régime macro (croissance vs inflation) et rotation sectorielle GICS.",
          en: "Powered locally by Financial Data Engine: cross-asset monitor, Net Total Return equities, market stress indicators (US HY Spread, 10Y–2Y slope, VIX), macro-regime quadrant (growth vs. inflation impulse), and GICS sector rotation.",
        },
      },
      {
        title: { fr: "Registre d’expériences SQLite", en: "SQLite experiment registry" },
        detail: {
          fr: "Chaque backtest est versionné en base locale (phase recherche ou validation, univers, frais, devise, benchmark, hash d’expérience) avec export JSON et vérification de comparabilité des conventions.",
          en: "Every backtest is persisted locally (research or validation phase, universe, fees, currency, benchmark, experiment hash) with JSON export and convention-comparability checks.",
        },
      },
    ],
    technicalChoices: [
      {
        title: { fr: "8 modèles d’allocation évalués hors échantillon", en: "8 allocation models evaluated out-of-sample" },
        detail: {
          fr: "Calibration stricte des poids sur la fenêtre Train (Markowitz, Equal Weight, Max Sharpe, Max Diversification, Risk Parity, Min Variance, Min CVaR, HRP) puis évaluation sur une fenêtre Test disjointe avec fréquence de rebalancement (Buy & Hold, mensuel, trimestriel) et frais de transaction.",
          en: "Weights are calibrated strictly on the Train window (Markowitz, Equal Weight, Max Sharpe, Max Diversification, Risk Parity, Min Variance, Min CVaR, HRP) and evaluated on a disjoint Test window with configurable rebalancing (Buy & Hold, monthly, quarterly) and transaction fees.",
        },
      },
      {
        title: { fr: "Analytique risque/rendement institutionnelle", en: "Institutional risk-return analytics" },
        detail: {
          fr: "Calcul systématique du CAGR, volatilité annualisée, Max Drawdown, Sharpe, Sortino, Calmar, Tracking Error, Beta, Alpha, Information Ratio, turnover, contribution au risque et heatmap des rendements mensuels.",
          en: "Systematic computation of CAGR, annualized volatility, Max Drawdown, Sharpe, Sortino, Calmar, Tracking Error, Beta, Alpha, Information Ratio, turnover, risk contribution, and monthly returns heatmap.",
        },
      },
    ],
    fr: {
      title: "Portfolio Engine V2",
      category: "Finance quantitative · Allocation & Backtesting",
      short: "Station locale de recherche quantitative : suivi marchés/macro, laboratoire de backtests multi-actifs et optimiseur d’allocation (8 modèles évalués hors échantillon).",
      context: "Concevoir un poste de travail complet, indépendant des tableurs, pour suivre les marchés et régimes macroéconomiques, tester des stratégies multi-actifs sous contraintes réelles et comparer rigoureusement des méthodes d’allocation.",
      role: "Conception complète de l’architecture quant et produit : moteur Python (backtesting BT, optimisation Skfolio, recherche Optuna), API FastAPI, registre SQLite d’expériences et interface terminal React.",
      features: [
        "Terminal marchés & macro : suivi cross-asset (MSCI World, taux 10Y US/Euro, VIX, Or, Brent), actions Net Total Return, stress obligataire/crédit (US HY Spread, pente 10Y–2Y) et quadrant de régime macro.",
        "Strategy Lab : registre de 26 backtests sauvegardés (recherche et validation) avec comparaison cumulée base 100 (linéaire/log) et métriques Sharpe, Sortino, Calmar, Tracking Error, Alpha, Beta, Information Ratio et turnover.",
        "Strategy Optimizer : calibration sur Train et évaluation hors échantillon (Test) de 8 méthodes (Markowitz, Equal Weight, Max Sharpe, Max Diversification, Risk Parity, Min Variance, Min CVaR, HRP) avec frontière efficiente et contribution au risque.",
        "Prise en compte explicite de la fréquence de rebalancement, des frais de transaction, des devises natives et des alertes de validation sur les séries ajustées.",
      ],
      dataFlow: [
        "Extraction des séries de marché et macro locales depuis Financial Data Engine (DuckDB).",
        "Paramétrage de l’univers d’actifs, de la fréquence de rebalancement, des frais et du découpage Train/Test.",
        "Calibration des poids par méthode d’allocation sur Train et simulation de la trajectoire hors échantillon sur Test.",
        "Calcul des métriques de performance, risque, drawdown, contribution au risque et frontière efficiente.",
        "Archivage reproductible dans le registre SQLite avec contrôle de comparabilité entre backtests.",
      ],
      quality: [
        "Séparation stricte des fenêtres Train et Test pour limiter le sur-apprentissage dans la comparaison d’allocations.",
        "Avertissements explicites dans l’interface lorsque deux backtests diffèrent par leurs conventions de prix, devises ou provenance.",
      ],
      limitations: [
        "Les performances passées et simulations hors échantillon dépendent de l’univers retenu, des hypothèses de frais et du régime de marché observé.",
        "Les séries Yahoo Finance ajustées exigent une validation indépendante avant toute utilisation en production réelle (signalé explicitement dans l’interface).",
      ],
      result: "Un poste de recherche quantitative unifié reliant données locales, 8 méthodes d’optimisation de portefeuille, 26 backtests archivés et un terminal de suivi marchés/macro.",
    },
    en: {
      title: "Portfolio Engine V2",
      category: "Quantitative finance · Allocation & Backtesting",
      short: "Local quantitative research workstation combining market/macro monitoring, a multi-asset backtesting lab, and an 8-model out-of-sample portfolio optimizer.",
      context: "Build an end-to-end research workstation beyond spreadsheets to monitor markets and macro regimes, backtest multi-asset strategies under realistic constraints, and compare allocation models rigorously.",
      role: "End-to-end quantitative and software engineering: Python engine (BT backtesting, Skfolio optimization, Optuna search), FastAPI backend, SQLite experiment registry, and React terminal UI.",
      features: [
        "Market & macro terminal: cross-asset monitor (MSCI World, US/Euro 10Y yields, VIX, Gold, Brent), Net Total Return equities, credit/rate stress (US HY Spread, 10Y–2Y slope), and macro-regime quadrant.",
        "Strategy Lab: registry of 26 saved backtests (research and validation phases) with base-100 cumulative comparison (linear/log) and Sharpe, Sortino, Calmar, Tracking Error, Alpha, Beta, Information Ratio, and turnover.",
        "Strategy Optimizer: Train calibration and disjoint Test out-of-sample evaluation across 8 models (Markowitz, Equal Weight, Max Sharpe, Max Diversification, Risk Parity, Min Variance, Min CVaR, HRP) with Efficient Frontier and Risk Contribution.",
        "Explicit handling of rebalancing frequency, transaction fees, native currencies, and data-validation warnings on adjusted price series.",
      ],
      dataFlow: [
        "Read local market and macroeconomic series from Financial Data Engine (DuckDB).",
        "Configure asset universe, rebalancing schedule, transaction fees, and Train/Test split.",
        "Calibrate portfolio weights per allocation method on Train and evaluate out-of-sample on Test.",
        "Compute return, risk, drawdown, risk contribution, and efficient frontier analytics.",
        "Persist reproducible experiment records in SQLite with cross-run convention checks.",
      ],
      quality: [
        "Strict Train/Test separation to guard against overfitting when comparing portfolio allocation methods.",
        "Explicit UI warnings whenever compared backtests differ in price conventions, currency, or data provenance.",
      ],
      limitations: [
        "Historical and out-of-sample results depend on universe selection, fee assumptions, and observed market regimes.",
        "Yahoo Finance adjusted-close series require independent financial validation before any live investment use (flagged directly in the UI).",
      ],
      result: "A unified quantitative research workstation connecting local market data, 8 portfolio optimization models, 26 archived backtests, and a macro/market monitor.",
    },
  },
  {
    slug: "financial-data-engine",
    featured: true,
    url: "https://github.com/MaximeFARRE/Financial-Data-Engine",
    technologies: ["Python", "DuckDB", "Pandas", "FRED / ALFRED", "ECB", "SEC EDGAR"],
    architecture: [
      {
        title: { fr: "Connecteurs multi-sources isolés", en: "Isolated multi-provider connectors" },
        detail: {
          fr: "Plus de 15 sources macroéconomiques et de marché découplées du cœur : FRED (API v1 + clichés ALFRED), BCE, Eurostat, DBnomics, US Treasury, Fed de New York, Cleveland Fed, BIS, INSEE, EIA, CFTC COT, Damodaran, SEC EDGAR, Frankfurter, Yahoo Finance, Stooq, Alpha Vantage et indices Cboe.",
          en: "15+ macro and market providers decoupled from the core: FRED (API v1 + ALFRED vintages), ECB, Eurostat, DBnomics, US Treasury, NY Fed, Cleveland Fed, BIS, INSEE, EIA, CFTC COT, Damodaran, SEC EDGAR, Frankfurter, Yahoo Finance, Stooq, Alpha Vantage, and Cboe indices.",
        },
      },
      {
        title: { fr: "Stockage analytique DuckDB & métadonnées", en: "DuckDB analytical store & metadata" },
        detail: {
          fr: "Base locale DuckDB conservant les séries, leurs provenances, une table dédiée `corporate_actions` (dividendes et splits) et les clichés de publication disponibles.",
          en: "Local DuckDB store preserving time series, provenance metadata, a dedicated `corporate_actions` table (dividends and splits), and available release vintages.",
        },
      },
    ],
    technicalChoices: [
      {
        title: { fr: "Contrôle des biais de données (point-in-time & pas de forward-fill implicite)", en: "Data-bias controls (point-in-time & no implicit forward-fill)" },
        detail: {
          fr: "L’API Python (`get`, `get_prices`, `health`) renvoie des Series/DataFrames pandas sans remplissage silencieux, expose un diagnostic `health()` (fraîcheur, bornes, anomalies) et supporte les requêtes `as_of` lorsque les vintages ALFRED sont disponibles pour limiter le look-ahead bias.",
          en: "The Python API (`get`, `get_prices`, `health`) returns pandas Series/DataFrames with no silent forward-fill, provides a `health()` diagnostic (freshness, bounds, anomalies), and supports `as_of` queries where ALFRED vintages exist to mitigate look-ahead bias.",
        },
      },
      {
        title: { fr: "Synchronisation incrémentale et rate-limiting", en: "Incremental sync & provider rate limiting" },
        detail: {
          fr: "Commandes CLI (`setup`, `sync --due`, `sync --full`) avec gestion d’intervalle minimal entre requêtes par fournisseur (ex. INSEE) et rapport individuel d’erreurs.",
          en: "CLI commands (`setup`, `sync --due`, `sync --full`) enforcing per-provider minimum request intervals (e.g., INSEE) and reporting failures individually.",
        },
      },
    ],
    fr: {
      title: "Financial Data Engine",
      category: "Données financières · Infrastructure Python & DuckDB",
      short: "Bibliothèque Python locale pour collecter, contrôler et servir des séries de marché et macroéconomiques (15+ sources, DuckDB, corporate actions et vintages ALFRED).",
      context: "Découpler mes outils financiers (dont Portfolio Engine V2) des API externes instables grâce à une couche de données locale, traçable, vérifiable et réutilisable.",
      role: "Architecture de la bibliothèque Python, schéma DuckDB, connecteurs multi-fournisseurs (macro, taux, marchés, CFTC, SEC EDGAR), diagnostics de qualité et CLI de synchronisation.",
      features: [
        "Synchronisation macro et marché depuis 15+ sources institutionnelles et publiques (FRED/ALFRED, BCE, Eurostat, US Treasury, BIS, INSEE, CFTC COT, SEC EDGAR, Cboe, Yahoo Finance, Stooq).",
        "Stockage DuckDB avec métadonnées de provenance, prix OHLCV / `adjusted_close` et table dédiée `corporate_actions` (dividendes et splits).",
        "API Python retournant des `pandas.Series` / `DataFrame` sans forward-fill implicite, avec diagnostic `health()` (fraîcheur, bornes, anomalies) et indicateurs calculés à la volée.",
        "Support des clichés historiques ALFRED (`as_of`) lorsque le fournisseur expose les révisions économiques.",
      ],
      limitations: [
        "La couverture, les révisions point-in-time et les quotas dépendent des conditions propres à chaque fournisseur externe.",
        "La base locale est initialisée par machine et ne remplace pas un flux institutionnel licencié type Bloomberg ou FactSet.",
      ],
      result: "Une brique d’infrastructure Python/DuckDB installable qui alimente directement Portfolio Engine V2 avec des séries contrôlées et traçables.",
    },
    en: {
      title: "Financial Data Engine",
      category: "Financial data · Python & DuckDB Infrastructure",
      short: "Local Python library to ingest, validate, and serve market and macroeconomic time series (15+ sources, DuckDB, corporate actions, and ALFRED vintages).",
      context: "Decouple my financial applications (including Portfolio Engine V2) from fragile external APIs through a traceable, verifiable, reusable local data layer.",
      role: "Python library architecture, DuckDB schema design, multi-provider connectors (macro, rates, markets, CFTC, SEC EDGAR), data-quality diagnostics, and sync CLI.",
      features: [
        "Macro and market ingestion from 15+ institutional and public providers (FRED/ALFRED, ECB, Eurostat, US Treasury, BIS, INSEE, CFTC COT, SEC EDGAR, Cboe, Yahoo Finance, Stooq).",
        "DuckDB storage with provenance metadata, OHLCV / `adjusted_close` prices, and a dedicated `corporate_actions` table (dividends and splits).",
        "Concise Python API returning `pandas.Series` / `DataFrame` with no silent forward-fill, built-in `health()` diagnostics (freshness, bounds, anomalies), and on-the-fly indicators.",
        "Support for ALFRED historical vintages (`as_of`) where providers expose economic revisions.",
      ],
      limitations: [
        "Coverage, point-in-time revisions, and rate limits depend on each external provider’s API.",
        "The local database is initialized per machine and does not replace a licensed institutional feed such as Bloomberg or FactSet.",
      ],
      result: "An installable Python/DuckDB data layer that directly powers Portfolio Engine V2 with validated, traceable time series.",
    },
  },
  {
    slug: "patrimoine-app-v2",
    featured: true,
    url: "https://github.com/MaximeFARRE/patrimoine-app",
    technologies: ["Next.js", "React", "TypeScript", "SQLite"],
    architecture: [
      {
        title: { fr: "Refonte web locale Next.js + SQLite", en: "Local Next.js + SQLite rebuild" },
        detail: {
          fr: "Réécriture structurée de ma première application desktop Python/PyQt6 vers une architecture Next.js + TypeScript + SQLite locale : comptes multi-actifs, ledger de transactions, flux, portefeuille et contrôles de qualité des données.",
          en: "Structured rewrite of my earlier Python/PyQt6 desktop application into a local Next.js + TypeScript + SQLite stack: multi-asset accounts, transaction ledger, cash flows, portfolio views, and data-quality checks.",
        },
      },
    ],
    fr: {
      title: "Patrimoine App V2",
      category: "Gestion de patrimoine · Application locale",
      short: "Application web locale Next.js + SQLite pour consolider un patrimoine multi-actifs, suivre les flux et simuler des scénarios financiers.",
      context: "Faire évoluer un premier outil desktop Python/PyQt6 vers une interface web locale plus maintenable pour centraliser comptes bancaires, enveloppes boursières (PEA/CTO), transactions et projections.",
      role: "Modélisation du schéma SQLite, logique comptable multi-comptes (transactions, flux, imports), écrans Next.js/TypeScript et contrôles de cohérence des données.",
      features: [
        "Consolidation multi-comptes et multi-classes d’actifs (liquidités, livrets, PEA/CTO, investissements).",
        "Suivi des transactions, flux nets et contrôles d’intégrité des données importées.",
        "Projections et simulations patrimoniales paramétrables en local (données strictement privées).",
      ],
      limitations: [
        "Les projections constituent des scénarios d’hypothèses, pas des prévisions de rendement ; les données restent strictement locales.",
      ],
      result: "Une architecture Next.js + SQLite propre qui reprend progressivement le périmètre métier de l’application PyQt6 initiale.",
    },
    en: {
      title: "Patrimoine App V2",
      category: "Wealth management · Local application",
      short: "Local Next.js + SQLite web application to consolidate multi-asset wealth, track cash flows, and run financial scenario simulations.",
      context: "Evolve an earlier Python/PyQt6 desktop tool into a cleaner local web architecture consolidating bank accounts, brokerage accounts, transactions, and projections.",
      role: "SQLite schema modeling, multi-account accounting logic (transactions, cash flows, imports), Next.js/TypeScript screens, and data-consistency checks.",
      features: [
        "Multi-account and multi-asset consolidation (cash, savings, brokerage, investments).",
        "Transaction ledger, net cash-flow tracking, and import integrity controls.",
        "Configurable local wealth projections and scenario simulations with full data privacy.",
      ],
      limitations: [
        "Projections are assumption-based scenarios rather than forecasts; personal data stays strictly local.",
      ],
      result: "A clean Next.js + SQLite architecture progressively replacing the earlier PyQt6 desktop application.",
    },
  },
  {
    slug: "agent-lab",
    featured: true,
    url: "https://github.com/MaximeFARRE/agent-lab",
    technologies: ["TypeScript", "Ollama", "SQLite", "macmon"],
    architecture: [
      {
        title: { fr: "Supervision d’agents IA 100 % locale et isolée", en: "100% local, isolated AI agent supervision" },
        detail: {
          fr: "Workflows déclaratifs JSON (`workflows/`), agents Markdown (`agents/`), skills chargés explicitement dans un dossier temporaire isolé, exécution locale via Ollama, persistance SQLite + traces JSONL par run et télémétrie CPU/GPU (`macmon`).",
          en: "Declarative JSON workflows (`workflows/`), Markdown agent definitions (`agents/`), skills explicitly mounted into an isolated workspace, local inference via Ollama, SQLite + JSONL per-run traces, and CPU/GPU telemetry (`macmon`).",
        },
      },
    ],
    fr: {
      title: "Agent Lab",
      category: "Ingénierie IA locale · Supervision & Traces",
      short: "Banc d’essai local pour orchestrer, tracer et mesurer la fiabilité de workflows d’agents IA (Ollama, SQLite, traces JSONL et monitoring matériel).",
      context: "Tester l’automatisation par agents IA avec une vraie discipline d’ingénierie : exécution isolée, traçabilité complète des étapes, mesure des taux de réussite et contrôle des ressources machine.",
      role: "Conception du moteur de workflows déclaratifs, supervision temps réel (Live/History/Analytics), journalisation SQLite/JSONL et collecte télémétrique CPU/GPU hors ligne.",
      features: [
        "Orchestration de workflows JSON sur copies isolées avec modèles locaux Ollama (aucune donnée envoyée vers le cloud).",
        "Observabilité complète : inspection étape par étape en direct, traces JSONL, historique SQLite et annulation propre.",
        "Tableau Analytics sur les 500 derniers runs : taux de réussite, latence au premier token, filtres par modèle/workflow et télémétrie CPU/GPU (`macmon`).",
      ],
      limitations: [
        "Banc d’essai volontairement verrouillé sur des scénarios synthétiques contrôlés : l’exécution sur dépôts réels et la planification nocturne restent désactivées par sécurité.",
      ],
      result: "Un environnement reproductible pour évaluer concrètement ce que les agents IA locaux font bien — et où ils échouent.",
    },
    en: {
      title: "Agent Lab",
      category: "Local AI engineering · Supervision & Traces",
      short: "Local testbed to orchestrate, trace, and benchmark AI agent workflows (Ollama, SQLite, JSONL traces, and hardware telemetry).",
      context: "Evaluate AI-agent automation with real engineering discipline: isolated execution, full step-by-step traceability, success-rate measurement, and hardware monitoring.",
      role: "Design of the declarative workflow engine, real-time supervision UI (Live/History/Analytics), SQLite/JSONL logging, and offline CPU/GPU telemetry collection.",
      features: [
        "Declarative JSON workflow orchestration on isolated workspaces using local Ollama models (zero cloud data exposure).",
        "Full observability: live step inspection, JSONL traces, SQLite run history, and clean cancellation.",
        "Analytics dashboard across the last 500 runs: success rates, time-to-first-delta, model/workflow filters, and CPU/GPU telemetry (`macmon`).",
      ],
      limitations: [
        "Intentionally restricted to controlled synthetic scenarios: real repositories and overnight scheduling remain gated for safety.",
      ],
      result: "A reproducible testbed to measure objectively where local AI agents add reliability — and where they fail.",
    },
  },
  {
    slug: "numerus",
    featured: true,
    technologies: ["TypeScript", "React", "PostgreSQL"],
    architecture: [
      {
        title: { fr: "Outil métier connecté aux opérations Occifloc", en: "Internal tool connected to Occifloc operations" },
        detail: {
          fr: "Application interne reliant calcul de devis, suivi des commandes/production, CRM commercial et préparation comptable, tout en laissant Axonaut comme source officielle de facturation.",
          en: "Internal application connecting quote pricing, order/production tracking, CRM outreach, and accounting prep while keeping Axonaut as the official invoicing source.",
        },
      },
    ],
    fr: {
      title: "Numerus",
      category: "Entrepreneuriat · Outil métier & Opérations",
      short: "Outil interne développé pour structurer le calcul de devis, les marges, le suivi de production et le CRM de mon entreprise Occifloc.",
      context: "Supprimer les saisies manuelles répétitives et sécuriser le calcul des coûts/marges sur les commandes de personnalisation textile d’Occifloc.",
      role: "Cadrage métier, modélisation PostgreSQL des commandes/devis/marges et développement des écrans opérationnels React/TypeScript.",
      features: [
        "Calcul structuré des devis avec visibilité directe sur les coûts matières, marquage et marges.",
        "Suivi des étapes de commande et de production, contacts CRM et relances commerciales.",
        "Préparation comptable et contrôles de cohérence avant facturation dans Axonaut.",
      ],
      limitations: [
        "Outil interne en évolution continue ; Axonaut reste le référentiel légal pour les devis et factures définitifs.",
      ],
      result: "Un outil utilisé en conditions réelles pour fiabiliser le pricing, le suivi de marge et l’exécution quotidienne d’Occifloc.",
    },
    en: {
      title: "Numerus",
      category: "Entrepreneurship · Operations & Margin Tool",
      short: "Internal tool built to structure quote pricing, margins, production tracking, and CRM workflows for my business Occifloc.",
      context: "Eliminate repetitive manual entry and secure cost/margin calculations on Occifloc’s custom textile orders.",
      role: "Business-process design, PostgreSQL schema for quotes/orders/margins, and React/TypeScript operational UI.",
      features: [
        "Structured quote calculator with direct visibility into unit costs, customization, and margins.",
        "Order and production-stage tracking, CRM contacts, and commercial follow-ups.",
        "Accounting preparation and consistency checks ahead of official invoicing in Axonaut.",
      ],
      limitations: [
        "Evolving internal tool; Axonaut remains the official system of record for final quotes and invoices.",
      ],
      result: "A production-used operational tool improving pricing accuracy, margin visibility, and daily execution at Occifloc.",
    },
  },
  {
    slug: "cfa-learning-engine",
    featured: false,
    technologies: ["Python", "SQLite", "Local AI"],
    fr: {
      title: "CFA Learning Engine",
      category: "Finance · Recherche documentaire IA",
      short: "Prototype d’extraction et de structuration locale de connaissances financières (corpus type CFA) avec évaluation comparative de modèles.",
      context: "Explorer comment structurer une base documentaire financière locale et évaluer objectivement la précision de modèles locaux sur des notions techniques.",
      role: "Pipeline Python d’ingestion documentaire, stockage SQLite et grille d’évaluation comparative de modèles locaux.",
      features: [
        "Extraction et indexation de sources financières locales.",
        "Structuration des concepts et mémoire documentaire dans SQLite.",
        "Évaluation comparative de modèles locaux sur des questions de finance.",
      ],
      limitations: [
        "Travaux exploratoires et fondations d’ingestion documentaire ; ne constitue pas encore une plateforme complète de révision.",
      ],
      result: "Des fondations propres d’ingestion et d’évaluation documentaire en local.",
    },
    en: {
      title: "CFA Learning Engine",
      category: "Finance · Local AI Document Research",
      short: "Prototype for local extraction and structuring of financial knowledge (CFA-style corpus) with comparative model evaluation.",
      context: "Explore how to structure a local financial knowledge base and benchmark local models objectively on technical finance topics.",
      role: "Python document-ingestion pipeline, SQLite knowledge store, and comparative evaluation harness for local models.",
      features: [
        "Extraction and indexing of local financial study sources.",
        "Concept structuring and source memory in SQLite.",
        "Comparative benchmarking of local models on finance questions.",
      ],
      limitations: [
        "Exploratory ingestion and evaluation foundations; not yet a full end-to-end learning platform.",
      ],
      result: "Reusable local document-ingestion and model-evaluation foundations.",
    },
  },
  {
    slug: "finance-app",
    featured: false,
    url: "https://github.com/MaximeFARRE/finance-app",
    technologies: ["Next.js", "React", "TypeScript"],
    fr: {
      title: "Finance App",
      category: "Finance · Révision espacée",
      short: "Application web local-first de révision espacée dédiée aux concepts de finance de marché et à la préparation d’entretiens techniques.",
      context: "Structurer durablement mes révisions (produits dérivés, risque, gestion d’actifs, comptabilité financière) avec un algorithme de répétition espacée.",
      role: "Conception de l’application Next.js/TypeScript local-first et structuration des fiches de révision financière.",
      features: [
        "Système de répétition espacée pour ancrer les concepts de finance de marché et d’analyse financière.",
        "Fonctionnement local-first rapide, sans dépendance serveur.",
      ],
      limitations: [
        "Outil personnel de préparation aux entretiens techniques.",
      ],
      result: "Une application web légère utilisée au quotidien pour structurer mes révisions finance.",
    },
    en: {
      title: "Finance App",
      category: "Finance · Spaced Repetition",
      short: "Local-first spaced-repetition web app built to review capital-markets concepts and prepare for technical finance interviews.",
      context: "Structure long-term retention of derivatives, market risk, asset management, and financial analysis topics through spaced repetition.",
      role: "Design and build of the local-first Next.js/TypeScript application and structured finance flashcards.",
      features: [
        "Spaced-repetition scheduling tailored to capital-markets and financial-analysis concepts.",
        "Fast local-first execution with no backend dependency.",
      ],
      limitations: [
        "Personal technical-interview preparation tool.",
      ],
      result: "A lightweight daily-use web app for structured finance review.",
    },
  },
  {
    slug: "bankin-extension",
    featured: false,
    url: "https://github.com/MaximeFARRE/bankin-patrimoine-extension",
    technologies: ["TypeScript", "Chrome", "CSV / JSON"],
    fr: {
      title: "Bankin Patrimoine Extension",
      category: "Patrimoine · Connecteur de données",
      short: "Extension Chrome locale pour exporter et normaliser (JSON/CSV) des transactions bancaires vers Patrimoine App.",
      context: "Supprimer l’export manuel fastidieux pour alimenter proprement mes outils patrimoniaux locaux.",
      role: "Développement TypeScript de l’extension Chrome et normalisation des schémas JSON/CSV.",
      features: [
        "Extraction locale des comptes et transactions.",
        "Normalisation en schémas JSON et CSV prêts pour l’import dans Patrimoine App.",
      ],
      limitations: [
        "La compatibilité dépend des évolutions de l’interface du service tiers.",
      ],
      result: "Un connecteur d’export propre réduisant les frictions d’import dans Patrimoine App.",
    },
    en: {
      title: "Bankin Patrimoine Extension",
      category: "Wealth · Data Connector",
      short: "Local Chrome extension to export and normalize (JSON/CSV) bank transactions into Patrimoine App.",
      context: "Remove tedious manual exports when feeding local wealth-tracking tools.",
      role: "TypeScript Chrome extension implementation and JSON/CSV schema normalization.",
      features: [
        "Local account and transaction extraction.",
        "Normalization into clean JSON and CSV schemas ready for Patrimoine App import.",
      ],
      limitations: [
        "Compatibility depends on changes in the third-party web interface.",
      ],
      result: "A clean export connector streamlining data ingestion into Patrimoine App.",
    },
  },
  {
    slug: "club-entrepreneur-library-v2",
    featured: false,
    url: "https://github.com/MaximeFARRE/club-entrepreneur-library-v2",
    technologies: ["Next.js", "TypeScript", "Supabase"],
    fr: {
      title: "Club Entrepreneur Library V2",
      category: "Association · Application web",
      short: "Application de catalogue et de gestion de prêts d’ouvrages pour le Club Entrepreneurs de l’ESILV.",
      context: "Rendre la bibliothèque de l’association accessible aux étudiants et fiabiliser le suivi des emprunts.",
      role: "Développement Next.js/TypeScript et base Supabase pour le catalogue et la gestion des prêts.",
      features: [
        "Catalogue consultable des ouvrages de finance, stratégie et entrepreneuriat.",
        "Suivi des emprunts et retours étudiants via Supabase.",
      ],
      limitations: [
        "Application conçue spécifiquement pour le fonctionnement interne de l’association.",
      ],
      result: "Un outil concret déployé pour la gestion quotidienne de la bibliothèque associative.",
    },
    en: {
      title: "Club Entrepreneur Library V2",
      category: "Student association · Web app",
      short: "Book catalog and student lending web app built for ESILV’s Club Entrepreneurs.",
      context: "Make the association’s library searchable for students and track book loans reliably.",
      role: "Next.js/TypeScript application and Supabase schema for catalog and loan management.",
      features: [
        "Searchable catalog of finance, strategy, and entrepreneurship books.",
        "Student loan and return tracking backed by Supabase.",
      ],
      limitations: [
        "Tailored specifically to the student association’s internal workflow.",
      ],
      result: "A practical tool supporting daily management of the association’s library.",
    },
  },
];

function localizeBlocks(blocks: LocalizedBlock[] | undefined, lang: "fr" | "en"): ProjectDeepDiveBlock[] {
  return (blocks ?? []).map((b) => ({ title: b.title[lang], detail: b.detail[lang] }));
}

function localizeGallery(items: LocalizedGalleryItem[] | undefined, lang: "fr" | "en"): ProjectGalleryItem[] | undefined {
  if (!items?.length) return undefined;
  return items.map((item) => ({ src: item.src, alt: item.alt[lang], caption: item.caption[lang] }));
}

function asProject(entry: Entry, lang: "fr" | "en"): Project {
  const t = entry[lang];
  return {
    slug: entry.slug,
    title: t.title,
    category: t.category,
    shortDescription: t.short,
    longDescription: t.context,
    technologies: entry.technologies,
    image: entry.image ?? "/images/projects/project-placeholder.svg",
    featured: entry.featured,
    whatItShows: t.result,
    context: t.context,
    objective: t.short,
    role: t.role,
    challenges: t.features,
    outcomes: [t.result],
    links: entry.url ? [{ label: "GitHub", href: entry.url }] : [],
    deepDive: {
      summary: t.short,
      scope: t.features,
      architecture: localizeBlocks(entry.architecture, lang),
      dataFlow: t.dataFlow ?? [],
      technicalChoices: localizeBlocks(entry.technicalChoices, lang),
      quality: t.quality ?? [],
      limitations: t.limitations,
      nextSteps: [],
      gallery: localizeGallery(entry.gallery, lang),
    },
  };
}

export const newProjects = entries.map((entry) => asProject(entry, "fr"));
export const newProjectTranslations = Object.fromEntries(entries.map((entry) => [entry.slug, asProject(entry, "en")]));
