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
    technologies: ["Python", "NumPy", "Skfolio", "Optuna", "FastAPI", "React", "SQLite"],
    image: "/images/projects/portfolio_engine_overview.png",
    gallery: [
      {
        src: "/images/projects/portfolio_engine_overview.png",
        alt: {
          fr: "Portfolio Engine V2 — Global Market & Macro Overview",
          en: "Portfolio Engine V2 — Global Market & Macro Overview",
        },
        caption: {
          fr: "Terminal Overview : suivi cross-asset (MSCI World, taux 10Y US/Euro AAA, VIX, Or, Brent) et lecture instantanée des régimes de marché maison (déformation de courbe, structure VIX, régime 60/40, liquidité nette Fed).",
          en: "Overview terminal: cross-asset monitor (MSCI World, US/Euro AAA 10Y yields, VIX, Gold, Brent) and real-time custom market regimes (yield-curve deformation, VIX term structure, 60/40 regime, Fed net liquidity).",
        },
      },
      {
        src: "/images/projects/portfolio_engine_yield_curves.png",
        alt: {
          fr: "Portfolio Engine V2 — Courbe des taux US Treasury, forwards 1A et déformation de courbe",
          en: "Portfolio Engine V2 — US Treasury yield curve, 1Y forwards, and curve-deformation regime",
        },
        caption: {
          fr: "Fixed Income : courbe des taux US Treasury (1M–30Y), taux forwards implicites 1A bootstrappés, courbe réelle TIPS, historique (-6M/-1A) et quadrant de déformation de courbe (Bear Flattener sur 12 semaines).",
          en: "Fixed Income: US Treasury curve (1M–30Y), bootstrapped 1Y implied forward rates, TIPS real curve, historical overlays (-6M/-1Y), and 4-quadrant curve-deformation phase chart (12-week trajectory).",
        },
      },
      {
        src: "/images/projects/portfolio_engine_bond_convexity.png",
        alt: {
          fr: "Portfolio Engine V2 — Convexité obligataire, portage & roll-down et analytique DV01",
          en: "Portfolio Engine V2 — Bond convexity, 12M carry & roll-down, and DV01 analytics",
        },
        caption: {
          fr: "Analytique obligataire institutionnelle : profil prix–rendement exact vs tangente linéaire de duration modifiée (chocs -200 à +200 pb), portage & roll-down 12M par maturité, DV01, convexité et coussin de taux.",
          en: "Institutional fixed-income analytics: exact price–yield curve vs. linear modified duration tangent (-200 to +200 bps shocks), 12M carry & roll-down by tenor, DV01, convexity, and 12M rate cushion.",
        },
      },
      {
        src: "/images/projects/portfolio_engine_risk.png",
        alt: {
          fr: "Portfolio Engine V2 — Structure à terme du VIX et thermomètre de stress multi-classes",
          en: "Portfolio Engine V2 — VIX term structure and multi-asset stress thermometer",
        },
        caption: {
          fr: "Risk & Sentiment : courbe de structure à terme du VIX (1J→6M, Contango vs Backwardation) et thermomètre de stress multi-classes en percentiles historiques (VIX, VSTOXX, SKEW, MOVE, GVZ, OVX, GPR, NFCI).",
          en: "Risk & Sentiment: VIX term structure (1D→6M, Contango vs. Backwardation) and cross-asset historical-percentile stress thermometer (VIX, VSTOXX, SKEW, MOVE, GVZ, OVX, GPR, NFCI).",
        },
      },
      {
        src: "/images/projects/portfolio_engine_economics_cycles.png",
        alt: {
          fr: "Portfolio Engine V2 — Régime macroéconomique 4 quadrants et risque de récession US",
          en: "Portfolio Engine V2 — 4-quadrant macro regime and US recession probability",
        },
        caption: {
          fr: "Economic Cycles : trajectoire macro 4 quadrants sur 18 mois (Expansion, Surchauffe, Stagflation, Ralentissement) et modèle de risque de récession (composite maison, Probit NY Fed 12M, Chauvet-Piger avec ombrage NBER).",
          en: "Economic Cycles: 18-month 4-quadrant macro-regime trajectory (Expansion, Overheating, Stagflation, Slowdown) and US recession monitor (custom composite, NY Fed 12M Probit, Chauvet-Piger with NBER recession shading).",
        },
      },
      {
        src: "/images/projects/portfolio_engine_economics_monetary.png",
        alt: {
          fr: "Portfolio Engine V2 — Cycles des taux directeurs mondiaux et liquidité globale G3",
          en: "Portfolio Engine V2 — Global policy-rate cycles and G3 net liquidity",
        },
        caption: {
          fr: "Monetary & Liquidity : cycles des taux directeurs mondiaux (Fed, BCE, BoE, BoJ, BNS, PBoC), indice causal de liquidité globale, liquidité nette Fed (WALCL – TGA – RRP) et agrégat de bilans G3.",
          en: "Monetary & Liquidity: global central-bank policy rate cycles (Fed, ECB, BoE, BoJ, SNB, PBoC), custom global liquidity index, Fed net liquidity (WALCL – TGA – RRP), and G3 balance-sheet aggregate.",
        },
      },
      {
        src: "/images/projects/portfolio_engine_strategy_lab.png",
        alt: {
          fr: "Portfolio Engine V2 — Strategy Lab et comparaison multi-stratégies",
          en: "Portfolio Engine V2 — Strategy Lab and multi-strategy comparison",
        },
        caption: {
          fr: "Strategy Lab : bibliothèque SQLite de stratégies, backtests et validations, comparaison cumulée base 100 et onglets Synthèse, Performance, Risque, Allocation, Transactions et Robustesse / Walk-Forward.",
          en: "Strategy Lab: SQLite registry of strategies, backtests, and validations, base-100 cumulative comparison, and Summary, Performance, Risk, Allocation, Transactions, and Robustness / Walk-Forward tabs.",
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
        title: { fr: "Noyau quantitatif NumPy interne & jobs asynchrones", en: "Internal NumPy quantitative kernel & async jobs" },
        detail: {
          fr: "Moteur Python interne (remplaçant `bt` par un noyau vectorisé NumPy, couplé à Skfolio et Optuna) exposant les mêmes briques de backtest, d’optimisation et de validation en CLI, via une API FastAPI (jobs SQLite asynchrones + flux SSE) et en application desktop macOS (`pywebview`).",
          en: "Internal Python engine (replacing `bt` with a vectorized NumPy kernel alongside Skfolio and Optuna) exposing identical backtesting, optimization, and validation engines via CLI, FastAPI (SQLite async jobs + SSE), and a packaged macOS desktop app (`pywebview`).",
        },
      },
      {
        title: { fr: "Terminal Marchés, Taux & Cycles Macro", en: "Markets, Fixed Income & Macro-Cycles Terminal" },
        detail: {
          fr: "Alimenté localement par Financial Data Engine : vues Overview, Markets (Equities, Sectors, Factors, Fixed Income avec courbes souveraines G4 & convexité obligataire, Commodities, Currencies, Risk & Sentiment) et Economics (Growth, Inflation, Employment, Monetary & Liquidity, Debt, Economic Cycles avec ombrage NBER, règle de Taylor, Shiller CAPE et BIS REER/DSR).",
          en: "Powered locally by Financial Data Engine: Overview, Markets (Equities, Sectors, Factors, Fixed Income with G4 yield curves & bond convexity, Commodities, Currencies, Risk & Sentiment), and Economics (Growth, Inflation, Employment, Monetary & Liquidity, Debt, Economic Cycles with NBER shading, Taylor rule, Shiller CAPE, and BIS REER/DSR).",
        },
      },
      {
        title: { fr: "Registre SQLite & Portefeuilles Live (DAG)", en: "SQLite Experiment Registry & Live Portfolios (DAG)" },
        detail: {
          fr: "Registre persistant (188 expériences enregistrées : backtests, stratégies, optimisations et validations walk-forward/bootstrap/DSR/PBO avec test final scellé), complété par un module Portefeuilles Live avec valorisation DAG quotidienne, look-through récursif et workflow de propositions.",
          en: "Persistent experiment registry (188 saved runs across backtests, strategies, optimizations, and walk-forward/bootstrap/DSR/PBO validations with sealed final test), paired with a Live Portfolios module featuring daily DAG valuation, recursive look-through, and proposal approval workflows.",
        },
      },
    ],
    technicalChoices: [
      {
        title: { fr: "8 modèles d’allocation évalués hors échantillon & validation anti-overfitting", en: "8 out-of-sample allocation models & anti-overfitting validation" },
        detail: {
          fr: "Calibration stricte sur Train (Markowitz, Equal Weight, Max Sharpe, Max Diversification, Risk Parity, Min Variance, Min CVaR, HRP) puis évaluation sur Test disjoint avec frais, rebalancement, walk-forward, bootstrap, Deflated Sharpe Ratio (DSR) et Probability of Backtest Overfitting (PBO).",
          en: "Strict Train calibration (Markowitz, Equal Weight, Max Sharpe, Max Diversification, Risk Parity, Min Variance, Min CVaR, HRP) evaluated on a disjoint Test window with fees, rebalancing, walk-forward, bootstrap, Deflated Sharpe Ratio (DSR), and Probability of Backtest Overfitting (PBO).",
        },
      },
      {
        title: { fr: "Analytique obligataire & risque/rendement institutionnelle", en: "Institutional fixed-income & risk-return analytics" },
        detail: {
          fr: "Calcul exact de duration modifiée, convexité, DV01, coussin de taux 12M, carry & roll-down, taux forwards implicites bootstrappés, et côté portefeuille : CAGR, volatilité, Max Drawdown, Sharpe, Sortino, Calmar, Tracking Error, Beta, Alpha, Information Ratio et turnover.",
          en: "Exact modified duration, convexity, DV01, 12M rate cushion, carry & roll-down, and bootstrapped forward yields; paired on the portfolio side with CAGR, volatility, Max Drawdown, Sharpe, Sortino, Calmar, Tracking Error, Beta, Alpha, Information Ratio, and turnover.",
        },
      },
    ],
    fr: {
      title: "Portfolio Engine V2",
      category: "Finance quantitative · Terminal Macro, Taux & Backtesting",
      short: "Station locale de recherche quantitative (v2.1) : terminal marchés/taux/macro, laboratoire de backtests sur noyau NumPy interne, optimiseur 8 modèles hors échantillon et suivi de portefeuilles Live.",
      context: "Concevoir un poste de travail institutionnel local, indépendant des tableurs, reliant suivi des marchés/taux/régimes macroéconomiques, backtesting multi-actifs rigoureux, validation anti-surapprentissage et suivi de portefeuilles.",
      role: "Conception complète de l’architecture quant et logicielle : noyau NumPy interne, optimisation Skfolio/Optuna, validation walk-forward/DSR/PBO, API FastAPI avec jobs asynchrones SSE, registre SQLite, interface terminal React et launcher desktop macOS.",
      features: [
        "Terminal Marchés & Taux : courbes souveraines G4 quotidiennes (US, Bund, Gilt, JGB), forwards 1A bootstrappés, convexité obligataire, carry & roll-down 12M, DV01, structure à terme VIX (1J→6M) et thermomètre de stress multi-classes.",
        "Terminal Économie & Cycles : quadrant macro 4 régimes, probabilité de récession (Probit NY Fed, Chauvet-Piger, ombrage NBER), règle de Taylor, Shiller CAPE, BIS REER/DSR, cycles de banques centrales et liquidité nette Fed/G3.",
        "Strategy Lab & Optimizer : noyau de backtest NumPy interne, comparaison hors échantillon de 8 modèles Skfolio avec frontière efficiente, validation chronologique (walk-forward, bootstrap, DSR/PBO, test final scellé) et 188 expériences archivées en SQLite.",
        "Portefeuilles Live : valorisation quotidienne par DAG (fonds FDE et poches internes), look-through récursif, signaux connectés au Terminal et workflow d’approbation de rééquilibrage.",
      ],
      dataFlow: [
        "Lecture locale sans appel réseau des séries marchés, taux et macro depuis Financial Data Engine (DuckDB).",
        "Calcul côté backend des courbes de taux, convexité, régimes macro, stress multi-classes et indicateurs maison.",
        "Paramétrage de l’univers, des frais, de la cadence de rebalancement et du protocole chronologique (Train / Validation / Test scellé).",
        "Exécution sur noyau NumPy interne et optimisation Skfolio/Optuna via jobs SQLite asynchrones + SSE.",
        "Archivage reproductible des résultats et métriques dans SQLite avec contrôle de comparabilité des conventions.",
      ],
      quality: [
        "Séparation stricte Train / Validation / Test final scellé avec diagnostics walk-forward, bootstrap, DSR et PBO contre le sur-apprentissage.",
        "Avertissements explicites dans l’interface sur les différences de conventions, devises ou séries Yahoo ajustées ; suite pytest + tests E2E Playwright.",
      ],
      limitations: [
        "Les performances passées et simulations hors échantillon dépendent de l’univers retenu, des hypothèses de frais et du régime de marché observé.",
        "Les séries ajustées issues de sources publiques exigent une validation financière indépendante avant tout usage en gestion réelle (signalé directement dans l’interface).",
      ],
      result: "Une station de recherche quantitative complète (v2.1, desktop macOS + web) reliant 1 464 séries locales, analytique obligataire/macro institutionnelle, 8 modèles d’optimisation et 188 expériences versionnées.",
    },
    en: {
      title: "Portfolio Engine V2",
      category: "Quantitative finance · Macro, Rates & Backtesting Terminal",
      short: "Local quantitative research workstation (v2.1): markets/rates/macro terminal, internal NumPy backtesting lab, 8-model out-of-sample optimizer, and Live Portfolio DAG tracking.",
      context: "Build an end-to-end local institutional workstation beyond spreadsheets, connecting markets, rates, and macro-regime monitoring with rigorous multi-asset backtesting, anti-overfitting validation, and live portfolio monitoring.",
      role: "End-to-end quantitative and software engineering: internal NumPy backtesting kernel, Skfolio/Optuna optimization, walk-forward/DSR/PBO validation, FastAPI backend with async SQLite jobs & SSE, React terminal UI, and macOS desktop launcher.",
      features: [
        "Markets & Fixed Income terminal: daily G4 sovereign yield curves (US, Bund, Gilt, JGB), bootstrapped 1Y forwards, bond convexity, 12M carry & roll-down, DV01, VIX term structure (1D→6M), and cross-asset stress thermometer.",
        "Economics & Cycles terminal: 4-quadrant macro regime, US recession probability (NY Fed Probit, Chauvet-Piger, NBER shading), Taylor rule, Shiller CAPE, BIS REER/DSR, global policy-rate cycles, and Fed/G3 net liquidity.",
        "Strategy Lab & Optimizer: internal NumPy backtest kernel, out-of-sample comparison of 8 Skfolio allocation models with Efficient Frontier, chronological validation (walk-forward, bootstrap, DSR/PBO, sealed final test), and 188 persisted SQLite runs.",
        "Live Portfolios: daily DAG valuation (FDE funds & internal sleeves), recursive look-through, terminal-linked signals, and rebalancing proposal approval workflow.",
      ],
      dataFlow: [
        "Read local market, fixed-income, and macroeconomic series from Financial Data Engine (DuckDB) with zero runtime network fetches.",
        "Compute yield curves, bond convexity, macro quadrants, cross-asset stress percentiles, and custom regime indicators on the backend.",
        "Configure asset universe, fees, rebalancing schedule, and chronological split (Train / Validation / Sealed Test).",
        "Execute internal NumPy backtests and Skfolio/Optuna optimizations via SQLite async jobs and SSE streaming.",
        "Persist reproducible experiment records in SQLite with cross-run convention-comparability guards.",
      ],
      quality: [
        "Strict Train / Validation / Sealed Final Test workflow backed by walk-forward, bootstrap, DSR, and PBO anti-overfitting diagnostics.",
        "Explicit UI warnings on convention/currency mismatches and adjusted public series; covered by pytest and Playwright E2E suites.",
      ],
      limitations: [
        "Historical and out-of-sample results depend on universe selection, fee assumptions, and observed market regimes.",
        "Publicly sourced adjusted-close series require independent financial validation before any live investment use (flagged directly in the UI).",
      ],
      result: "A complete quantitative research workstation (v2.1, macOS desktop + web) linking 1,464 local series, institutional rates/macro analytics, 8 portfolio optimizers, and 188 persisted experiments.",
    },
  },
  {
    slug: "financial-data-engine",
    featured: true,
    url: "https://github.com/MaximeFARRE/Financial-Data-Engine",
    technologies: ["Python", "DuckDB", "Pandas", "FRED / ALFRED", "ECB / BIS", "SEC EDGAR"],
    image: "/images/projects/fde_architecture_coverage.png",
    gallery: [
      {
        src: "/images/projects/fde_architecture_coverage.png",
        alt: {
          fr: "Financial Data Engine — Couverture des 44 connecteurs et profondeur historique DuckDB (1854–2026)",
          en: "Financial Data Engine — 44 connectors coverage and DuckDB historical depth (1854–2026)",
        },
        caption: {
          fr: "Inventaire réel de la base DuckDB locale : 44 connecteurs, 1 464 séries actives (+236 archivées), 4,85 millions de points de données et profondeurs historiques vérifiées (Shiller 1871, GPR 1900, Kenneth French 1926, NY Fed ACM 1961).",
          en: "Live snapshot of the local DuckDB store: 44 connectors, 1,464 active series (+236 archived), 4.85M stored data points, and verified historical spans (Shiller 1871, GPR 1900, Kenneth French 1926, NY Fed ACM 1961).",
        },
      },
      {
        src: "/images/projects/fde_g4_yields_acm.png",
        alt: {
          fr: "Financial Data Engine — Courbes souveraines G4 10Y et prime de terme NY Fed ACM (1961–2026)",
          en: "Financial Data Engine — G4 10Y sovereign yields and NY Fed ACM Term Premium (1961–2026)",
        },
        caption: {
          fr: "Extractions directes depuis DuckDB : rendements souverains G4 10 ans (US Treasury, Bund Bundesbank, Gilt Bank of England, JGB Japan MoF) et 65 ans de prime de terme quotidienne NY Fed ACM (16 337 séances).",
          en: "Direct DuckDB extracts: G4 10-year sovereign nominal yields (US Treasury, Bundesbank Bund, Bank of England Gilt, Japan MoF JGB) and 65 years of daily NY Fed ACM term premia (16,337 sessions).",
        },
      },
      {
        src: "/images/projects/fde_valuation_vol_risk.png",
        alt: {
          fr: "Financial Data Engine — Shiller CAPE séculaire, structure à terme VIX Cboe et risque géopolitique",
          en: "Financial Data Engine — Secular Shiller CAPE, Cboe VIX term structure, and geopolitical risk",
        },
        caption: {
          fr: "Séries multi-fréquences unifiées sous une même API pandas : valorisation séculaire Shiller CAPE depuis 1900, structure à terme Cboe (VIX1D→VIX6M), indice de risque géopolitique GPR et tensions logistiques NY Fed GSCPI.",
          en: "Multi-frequency series unified under one pandas API: secular Shiller CAPE since 1900, Cboe VIX term structure (VIX1D→VIX6M), Caldara-Iacoviello GPR index, and NY Fed GSCPI supply-chain pressure.",
        },
      },
    ],
    architecture: [
      {
        title: { fr: "44 connecteurs institutionnels et de marché isolés", en: "44 isolated institutional & market connectors" },
        detail: {
          fr: "Un module découplé par fournisseur couvrant banques centrales & macro (FRED/ALFRED, BCE, Bundesbank, Bank of England, Japan MoF, US Treasury, NY Fed SOFR/ACM/GSCPI, BIS, Eurostat, World Bank, Cleveland Fed, DBnomics, INSEE), marchés & ETF (MSCI Net TR, Amundi UCITS, STOXX/VSTOXX, Cboe, Euronext, SSGA, Yahoo Finance) et recherche académique/risque (Shiller, Kenneth French, AQR, GPR, Damodaran, CFTC COT, SEC EDGAR).",
          en: "One decoupled module per provider covering central banks & macro (FRED/ALFRED, ECB, Bundesbank, Bank of England, Japan MoF, US Treasury, NY Fed SOFR/ACM/GSCPI, BIS, Eurostat, World Bank, Cleveland Fed, DBnomics, INSEE), markets & ETFs (MSCI Net TR, Amundi UCITS, STOXX/VSTOXX, Cboe, Euronext, SSGA, Yahoo Finance), and academic/risk datasets (Shiller, Kenneth French, AQR, GPR, Damodaran, CFTC COT, SEC EDGAR).",
        },
      },
      {
        title: { fr: "Stockage analytique DuckDB versionné (4,85 M de points)", en: "Versioned DuckDB analytical store (4.85M data points)" },
        detail: {
          fr: "Base locale DuckDB conservant 1 464 séries actives (+236 archivées `discontinued`), 4,02 M d’observations macro, 832 k lignes de prix OHLCV / `adjusted_close`, une table `corporate_actions` (dividendes et splits) et les clichés de révisions historiques disponibles.",
          en: "Local DuckDB database holding 1,464 active series (+236 archived `discontinued`), 4.02M macro observations, 832k OHLCV / `adjusted_close` price rows, a dedicated `corporate_actions` table (dividends & splits), and available release vintages.",
        },
      },
    ],
    technicalChoices: [
      {
        title: { fr: "Contrôle des biais de données (point-in-time & zéro forward-fill silencieux)", en: "Data-bias controls (point-in-time & zero silent forward-fill)" },
        detail: {
          fr: "L’API Python (`get`, `get_prices`, `health`, `ensure`) renvoie des Series/DataFrames pandas sans remplissage implicite, expose un diagnostic `health()` calibré par fréquence (fraîcheur, bornes, anomalies) et supporte `as_of` sur les clichés ALFRED pour limiter le look-ahead bias.",
          en: "The Python API (`get`, `get_prices`, `health`, `ensure`) returns pandas Series/DataFrames with no silent forward-fill, provides frequency-calibrated `health()` diagnostics (freshness, bounds, anomalies), and supports `as_of` queries on ALFRED vintages to limit look-ahead bias.",
        },
      },
      {
        title: { fr: "Synchronisation parallélisée avec per-host throttling & cycle de vie", en: "Parallelized sync with per-host throttling & lifecycle tracking" },
        detail: {
          fr: "Orchestrateur CLI (`setup`, `sync --due`, `sync --full`) parallélisant les fournisseurs distincts (`FINANCIAL_DATA_SYNC_WORKERS`) tout en sérialisant les écritures DuckDB, avec backoff 503, limitation par hôte et gestion explicite des séries arrêtées (`discontinued`).",
          en: "CLI orchestrator (`setup`, `sync --due`, `sync --full`) parallelizing distinct providers (`FINANCIAL_DATA_SYNC_WORKERS`) while serializing DuckDB writes, with 503 backoff, per-host throttling, and explicit `discontinued` series lifecycle tracking.",
        },
      },
    ],
    fr: {
      title: "Financial Data Engine",
      category: "Données financières · Infrastructure Python & DuckDB",
      short: "Bibliothèque Python locale unifiant 44 connecteurs institutionnels et de marché dans DuckDB : 1 464 séries actives (+236 archivées), 4,85 M de points (1854–2026), corporate actions et vintages ALFRED.",
      context: "Découpler mes outils financiers (dont Portfolio Engine V2) des API externes instables grâce à une couche de données locale, traçable, vérifiable et réutilisable.",
      role: "Architecture de la bibliothèque Python, schéma DuckDB versionné, 44 connecteurs (banques centrales, courbes G4, facteurs académiques, marchés, CFTC, SEC EDGAR), diagnostics de qualité et CLI de synchronisation parallélisée.",
      features: [
        "44 connecteurs couvrant 1 464 séries actives et 4,85 M de points : banques centrales & courbes G4 (FRED/ALFRED, BCE, Bundesbank, BoE, Japan MoF, US Treasury, NY Fed ACM/GSCPI, BIS, Eurostat), marchés (MSCI, Amundi, STOXX/VSTOXX, Cboe, Yahoo) et facteurs/risques (Shiller, Kenneth French, AQR, GPR, CFTC COT, SEC EDGAR).",
        "Stockage DuckDB avec métadonnées de provenance, historique jusqu’à 172 ans (1854–2026), prix OHLCV / `adjusted_close` et table dédiée `corporate_actions` (dividendes et splits).",
        "API Python concise (`get`, `get_prices`, `ensure`, `health`) retournant des objets pandas sans forward-fill implicite, avec diagnostic de fraîcheur calibré et support des clichés ALFRED (`as_of`).",
        "Synchronisation incrémentale parallélisée par fournisseur avec per-host throttling, retries/locks durcis et suivi du cycle de vie des séries arrêtées.",
      ],
      dataFlow: [
        "Découverte de séries dans le catalogue embarqué (`search_catalog`) ou via OpenFIGI (`ensure`) sans téléchargement implicite.",
        "Collecte parallélisée par fournisseur distinct avec contrôle d’intervalle par hôte et backoff sur erreurs 503.",
        "Validation des métadonnées (unité, fréquence, devise) et écriture transactionnelle versionnée dans DuckDB.",
        "Exposition directe en `pandas.Series` / `DataFrame` (sans forward-fill silencieux) pour Portfolio Engine V2 et la recherche locale.",
      ],
      quality: [
        "Tests automatisés couvrant schéma DuckDB, providers, retries/verrous de synchronisation, gestion des séries `discontinued` et diagnostics `health()`.",
        "Traçabilité complète des provenances, devises natives, calendriers et limites contractuelles de chaque source.",
      ],
      limitations: [
        "La couverture, les révisions point-in-time et les quotas dépendent des conditions propres à chaque fournisseur externe.",
        "La base locale est initialisée par machine et ne remplace pas un flux institutionnel licencié type Bloomberg ou FactSet.",
      ],
      result: "Une brique d’infrastructure Python/DuckDB installable de 4,85 millions de points qui alimente directement Portfolio Engine V2 en local, sans latence réseau ni couplage API.",
    },
    en: {
      title: "Financial Data Engine",
      category: "Financial data · Python & DuckDB Infrastructure",
      short: "Local Python library unifying 44 institutional and market connectors in DuckDB: 1,464 active series (+236 archived), 4.85M data points (1854–2026), corporate actions, and ALFRED vintages.",
      context: "Decouple my financial applications (including Portfolio Engine V2) from fragile external APIs through a traceable, verifiable, reusable local data layer.",
      role: "Python library architecture, versioned DuckDB schema, 44 connectors (central banks, G4 yield curves, academic factors, markets, CFTC, SEC EDGAR), data-quality diagnostics, and parallelized sync CLI.",
      features: [
        "44 connectors covering 1,464 active series and 4.85M points: central banks & G4 curves (FRED/ALFRED, ECB, Bundesbank, BoE, Japan MoF, US Treasury, NY Fed ACM/GSCPI, BIS, Eurostat), markets (MSCI, Amundi, STOXX/VSTOXX, Cboe, Yahoo), and factors/risk (Shiller, Kenneth French, AQR, GPR, CFTC COT, SEC EDGAR).",
        "DuckDB storage with provenance metadata, up to 172 years of history (1854–2026), OHLCV / `adjusted_close` prices, and a dedicated `corporate_actions` table (dividends & splits).",
        "Concise Python API (`get`, `get_prices`, `ensure`, `health`) returning pandas objects with zero silent forward-fill, frequency-calibrated freshness diagnostics, and ALFRED point-in-time vintages (`as_of`).",
        "Parallelized incremental sync across distinct providers with per-host throttling, hardened retries/locks, and discontinued-series lifecycle management.",
      ],
      dataFlow: [
        "Discover series in the embedded catalog (`search_catalog`) or resolve via OpenFIGI (`ensure`) with no hidden downloads.",
        "Fetch in parallel across distinct providers with per-host rate throttling and 503 retry backoff.",
        "Validate source metadata (unit, frequency, currency) and commit versioned transactional writes to DuckDB.",
        "Serve clean `pandas.Series` / `DataFrame` outputs (no silent forward-fill) directly to Portfolio Engine V2 and research scripts.",
      ],
      quality: [
        "Automated test suite covering DuckDB schema, provider connectors, sync retries/locks, discontinued series handling, and `health()` staleness checks.",
        "Full provenance tracking for native currencies, source calendars, and provider-specific caveats.",
      ],
      limitations: [
        "Coverage, point-in-time revisions, and rate limits depend on each external provider’s API.",
        "The local database is initialized per machine and does not replace a licensed institutional feed such as Bloomberg or FactSet.",
      ],
      result: "An installable Python/DuckDB data layer storing 4.85M validated data points that directly powers Portfolio Engine V2 offline with full provenance.",
    },
  },
  {
    slug: "patrimoine-app-v2",
    featured: true,
    url: "https://github.com/MaximeFARRE/patrimoine-app",
    technologies: ["Next.js", "React", "TypeScript", "SQLite", "Recharts"],
    image: "/images/projects/patrimoine_v2_portfolio.png",
    gallery: [
      {
        src: "/images/projects/patrimoine_v2_portfolio.png",
        alt: {
          fr: "Patrimoine App V2 — Portefeuille Bourse et comparaison MSCI World (données démo)",
          en: "Patrimoine App V2 — Investment portfolio and MSCI World comparison (demo data)",
        },
        caption: {
          fr: "Portefeuille Bourse (jeu de données démo anonymisé) : valorisation, décomposition effet marché vs effet change, dividendes et comparaison TWR face au MSCI World à flux identiques.",
          en: "Investment portfolio view (synthetic demo dataset): valuation, market vs. FX effect breakdown, dividends, and cash-flow-matched TWR comparison against MSCI World.",
        },
      },
      {
        src: "/images/projects/patrimoine_v2_allocation.png",
        alt: {
          fr: "Patrimoine App V2 — Allocation par classe d’actifs et métriques de performance (données démo)",
          en: "Patrimoine App V2 — Asset-class allocation and performance metrics (demo data)",
        },
        caption: {
          fr: "Allocation par classe d’actifs et top positions, accompagnée des métriques de risque/rendement : TWR depuis l’origine et sur 12 mois, volatilité annualisée, max drawdown et ratio de Sharpe.",
          en: "Asset-class and top-position breakdown paired with portfolio analytics: inception & 12M TWR, annualized volatility, max drawdown, and Sharpe ratio.",
        },
      },
      {
        src: "/images/projects/patrimoine_v2_montecarlo.png",
        alt: {
          fr: "Patrimoine App V2 — Simulation stochastique Monte Carlo 500 chemins (données démo)",
          en: "Patrimoine App V2 — 500-path stochastic Monte Carlo simulation (demo data)",
        },
        caption: {
          fr: "Cockpit prévisionnel : simulation Monte Carlo sur 500 trajectoires (P10 / P50 / P90 en euros constants), Value at Risk 95 %, stress-tests et horizon d’objectif patrimonial.",
          en: "Forecasting cockpit: 500-path Monte Carlo simulation (P10 / P50 / P90 in constant euros), 95% Value at Risk, stress tests, and target-horizon tracking.",
        },
      },
      {
        src: "/images/projects/patrimoine_v2_dashboard.png",
        alt: {
          fr: "Patrimoine App V2 — Vue d’ensemble consolidée famille (données démo)",
          en: "Patrimoine App V2 — Consolidated household overview (demo data)",
        },
        caption: {
          fr: "Vue d’ensemble consolidée (données démo) : patrimoine net, liquidités, actifs investis, dette restante, capacité d’investissement mensuelle et dernières opérations.",
          en: "Consolidated overview (demo data): net worth, cash, invested assets, remaining debt, monthly savings capacity, and latest ledger transactions.",
        },
      },
    ],
    architecture: [
      {
        title: { fr: "Refonte web locale Next.js + SQLite", en: "Local Next.js + SQLite rebuild" },
        detail: {
          fr: "Réécriture structurée de ma première application desktop Python/PyQt6 vers une architecture Next.js + TypeScript + SQLite locale : comptes multi-actifs, ledger de transactions, flux, portefeuille bourse avec TWR/benchmark, projections Monte Carlo et contrôles de qualité des données.",
          en: "Structured rewrite of my earlier Python/PyQt6 desktop application into a local Next.js + TypeScript + SQLite stack: multi-asset accounts, transaction ledger, cash flows, TWR/benchmark portfolio analytics, Monte Carlo projections, and data-quality checks.",
        },
      },
    ],
    fr: {
      title: "Patrimoine App V2",
      category: "Gestion de patrimoine · Application locale",
      short: "Application web locale Next.js + SQLite pour consolider un patrimoine multi-actifs, comparer la performance au MSCI World et simuler des trajectoires Monte Carlo.",
      context: "Faire évoluer un premier outil desktop Python/PyQt6 vers une interface web locale plus maintenable pour centraliser comptes bancaires, enveloppes boursières (PEA/CTO), transactions, métriques TWR/Sharpe et projections patrimoniales.",
      role: "Modélisation du schéma SQLite, logique comptable multi-comptes (transactions, flux, imports), écrans Next.js/TypeScript/Recharts, moteur Monte Carlo et contrôles de cohérence des données.",
      features: [
        "Consolidation multi-comptes et multi-classes d’actifs (liquidités, livrets, PEA/CTO, actifs privés, crédits) avec vue famille/personne.",
        "Analytique Portefeuille Bourse : effet marché vs effet change, comparaison TWR face au MSCI World à flux identiques, allocation, volatilité et Sharpe.",
        "Projections déterministes, simulation stochastique Monte Carlo (500 chemins P10/P50/P90), stress-tests et contrôles de qualité des données en local.",
      ],
      limitations: [
        "Les projections constituent des scénarios d’hypothèses, pas des prévisions de rendement ; les captures présentées utilisent un jeu de données de démonstration anonymisé.",
      ],
      result: "Une architecture Next.js + SQLite propre et strictement locale, reliant suivi opérationnel multi-comptes, analytique boursière et projections patrimoniales.",
    },
    en: {
      title: "Patrimoine App V2",
      category: "Wealth management · Local application",
      short: "Local Next.js + SQLite web application to consolidate multi-asset wealth, benchmark performance against MSCI World, and run Monte Carlo wealth simulations.",
      context: "Evolve an earlier Python/PyQt6 desktop tool into a cleaner local web architecture consolidating bank accounts, brokerage accounts, transactions, TWR/Sharpe analytics, and wealth projections.",
      role: "SQLite schema modeling, multi-account accounting logic (transactions, cash flows, imports), Next.js/TypeScript/Recharts screens, Monte Carlo engine, and data-consistency checks.",
      features: [
        "Multi-account and multi-asset consolidation (cash, savings, brokerage, private assets, loans) with household and individual views.",
        "Investment portfolio analytics: market vs. FX effect breakdown, cash-flow-matched TWR vs. MSCI World, allocation charts, volatility, and Sharpe ratio.",
        "Deterministic projections, 500-path Monte Carlo simulation (P10/P50/P90), stress tests, and local data-quality alerts.",
      ],
      limitations: [
        "Projections are assumption-based scenarios rather than forecasts; all screenshots shown use a synthetic demo dataset to preserve personal privacy.",
      ],
      result: "A clean, strictly local Next.js + SQLite application connecting multi-account tracking, portfolio analytics, and scenario simulations.",
    },
  },
  {
    slug: "agent-lab",
    featured: true,
    url: "https://github.com/MaximeFARRE/agent-lab",
    technologies: ["TypeScript", "React Flow", "Ollama", "SQLite", "macmon"],
    image: "/images/projects/agent_lab_workflow_graph.png",
    gallery: [
      {
        src: "/images/projects/agent_lab_workflow_graph.png",
        alt: {
          fr: "Agent Lab — Graphe interactif du workflow, journal d’événements et inspecteur de tokens",
          en: "Agent Lab — Interactive workflow graph, event log, and token/latency inspector",
        },
        caption: {
          fr: "Console Live : graphe du workflow React Flow (préparation fixture → agent → vérification indépendante), journal horodaté des événements et inspecteur complet (modèle local, tokens entrée/sortie, vitesse tokens/s).",
          en: "Live console: React Flow workflow DAG (fixture prep → agent step → independent verification), timestamped event log, and run inspector (local model, input/output tokens, observed tokens/s).",
        },
      },
      {
        src: "/images/projects/agent_lab_live.png",
        alt: {
          fr: "Agent Lab — Vérification indépendante et diff de modification isolée",
          en: "Agent Lab — Independent verification checks and isolated diff output",
        },
        caption: {
          fr: "Exécution en bac à sable : contrôle indépendant des assertions (`files`, `output`, `readme`, `script`) et inspection du diff généré par l’agent local avant toute validation.",
          en: "Sandboxed execution: independent assertion checks (`files`, `output`, `readme`, `script`) and diff inspection of the local agent's changes prior to approval.",
        },
      },
      {
        src: "/images/projects/agent_lab_analytics.png",
        alt: {
          fr: "Agent Lab — Tableau Analytics des exécutions locales",
          en: "Agent Lab — Local runs Analytics dashboard",
        },
        caption: {
          fr: "Analytics sur les 500 derniers runs : filtres par workflow/agent/modèle/skill, taux de réussite agrégé (84 %), temps moyen par réussite et suivi des arrêts demandés.",
          en: "Analytics across the last 500 runs: filters by workflow/agent/model/skill, aggregate success rate (84%), average time per success, and cancellation tracking.",
        },
      },
      {
        src: "/images/projects/agent_lab_system.png",
        alt: {
          fr: "Agent Lab — Télémétrie matérielle locale macmon",
          en: "Agent Lab — Local macmon hardware telemetry",
        },
        caption: {
          fr: "Supervision matérielle hors ligne (`macmon`, échantillonnage 5 s) : charge CPU/GPU pondérée en fréquence, RAM/pression mémoire, températures et puissance système.",
          en: "Offline hardware supervision (`macmon`, 5s sampling): frequency-weighted CPU/GPU utilization, RAM/memory pressure, thermals, and system wattage.",
        },
      },
      {
        src: "/images/projects/agent_lab_history.png",
        alt: {
          fr: "Agent Lab — Historique SQLite des exécutions et traces",
          en: "Agent Lab — SQLite run history and traces",
        },
        caption: {
          fr: "Historique persistant SQLite : statut de chaque exécution, durée, volume de tokens consommés, nombre de tentatives et accès direct aux traces JSONL.",
          en: "Persistent SQLite run history: per-run status, duration, token count, observed attempts, and direct inspection of JSONL execution traces.",
        },
      },
    ],
    architecture: [
      {
        title: { fr: "Supervision d’agents IA 100 % locale et isolée", en: "100% local, isolated AI agent supervision" },
        detail: {
          fr: "Workflows déclaratifs JSON (`workflows/`), agents Markdown (`agents/`), graphe temps réel React Flow, exécution isolée sur modèles locaux Ollama/Pi RPC, persistance SQLite + traces JSONL par run et télémétrie CPU/GPU (`macmon`).",
          en: "Declarative JSON workflows (`workflows/`), Markdown agent definitions (`agents/`), real-time React Flow DAG, isolated local inference via Ollama/Pi RPC, SQLite + JSONL per-run traces, and CPU/GPU telemetry (`macmon`).",
        },
      },
    ],
    fr: {
      title: "Agent Lab",
      category: "Ingénierie IA locale · Supervision & Traces",
      short: "Banc d’essai local pour orchestrer, visualiser en graphe et mesurer la fiabilité de workflows d’agents IA (React Flow, Ollama, SQLite, traces JSONL et monitoring matériel).",
      context: "Tester l’automatisation par agents IA avec une vraie discipline d’ingénierie : exécution isolée, vérification indépendante, traçabilité complète des étapes, mesure des taux de réussite et contrôle des ressources machine.",
      role: "Conception du moteur de workflows déclaratifs, console temps réel React Flow (Live/History/System/Analytics), journalisation SQLite/JSONL et collecte télémétrique CPU/GPU hors ligne.",
      features: [
        "Orchestration de workflows JSON sur copies isolées avec graphe visuel React Flow et modèles locaux Ollama (zéro envoi cloud).",
        "Observabilité complète : vérification indépendante par assertions, inspection du diff, traces JSONL, historique SQLite et annulation propre.",
        "Analytics sur les 500 derniers runs (taux de réussite, durée, latence/tokens) et télémétrie matérielle temps réel CPU/GPU/puissance (`macmon`).",
      ],
      limitations: [
        "Banc d’essai volontairement verrouillé sur des scénarios synthétiques contrôlés : l’exécution sur dépôts réels et la planification nocturne restent désactivées par sécurité.",
      ],
      result: "Un environnement reproductible pour évaluer concrètement ce que les agents IA locaux font bien — et où ils échouent.",
    },
    en: {
      title: "Agent Lab",
      category: "Local AI engineering · Supervision & Traces",
      short: "Local testbed to orchestrate, visualize as a DAG, and benchmark AI agent workflows (React Flow, Ollama, SQLite, JSONL traces, and hardware telemetry).",
      context: "Evaluate AI-agent automation with real engineering discipline: isolated execution, independent assertion checks, full step-by-step traceability, success-rate measurement, and hardware monitoring.",
      role: "Design of the declarative workflow engine, real-time React Flow supervision UI (Live/History/System/Analytics), SQLite/JSONL logging, and offline CPU/GPU telemetry collection.",
      features: [
        "Declarative JSON workflow orchestration on isolated sandboxes with interactive React Flow DAG and local Ollama models (zero cloud exposure).",
        "Full observability: independent verification checks, diff inspection, JSONL traces, SQLite run history, and clean cancellation.",
        "Analytics dashboard across the last 500 runs (success rates, runtime, latency/tokens) and live CPU/GPU/power telemetry (`macmon`).",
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
    technologies: ["TypeScript", "Next.js", "React", "PostgreSQL"],
    image: "/images/projects/numerus_architecture.png",
    architecture: [
      {
        title: { fr: "Outil métier connecté aux opérations et à la pré-comptabilité d’Occifloc", en: "Internal tool connected to Occifloc operations & pre-accounting" },
        detail: {
          fr: "Application interne reliant moteur de devis/marges DTF, synchronisation des commandes/production, CRM Brevo et pré-comptabilité (dépôt multi-PDF, extraction déterministe + secours OpenAI, rapprochement bancaire, compte 471, TVA et exports cabinet), tout en laissant Axonaut comme source officielle de facturation.",
          en: "Internal application connecting DTF quote/margin pricing, order/production sync, Brevo CRM, and pre-accounting (multi-PDF receipt parsing with deterministic rules + OpenAI fallback, bank matching, suspense account 471, VAT checks, and CPA exports) while keeping Axonaut as the legal invoicing source.",
        },
      },
    ],
    fr: {
      title: "Numerus",
      category: "Entrepreneuriat · Outil métier, Marges & Pré-comptabilité",
      short: "Plateforme interne développée pour piloter le calcul de devis/marges, la production, le CRM et la pré-comptabilité de mon entreprise Occifloc.",
      context: "Supprimer les saisies manuelles répétitives, fiabiliser le calcul des coûts/marges sur les commandes de personnalisation textile d’Occifloc et rendre les anomalies comptables immédiatement visibles.",
      role: "Cadrage métier, modélisation PostgreSQL (devis, commandes, marges, écritures, règles bancaires/fournisseurs), intégrations Axonaut/Brevo et développement Next.js/TypeScript utilisé par 5 utilisateurs.",
      features: [
        "Moteur de devis structuré (textile, personnalisation, paliers DTF) avec visibilité temps réel sur coûts matières, marges et création officielle dans Axonaut.",
        "Suivi complet des commandes (approvisionnement, production, livraison, paiement), CRM et campagnes Brevo avec gestion des rôles (Admin, Comptable, Commercial).",
        "Pré-comptabilité : extraction multi-PDF par règles déterministes (+ secours OpenAI), rapprochement factures/paiements partiels, contrôle TVA, immobilisations et exports balance/bilan simplifié.",
      ],
      limitations: [
        "Outil interne en production ; Axonaut reste le référentiel légal des factures et le cabinet comptable le référentiel fiscal. Le schéma présenté est volontairement anonymisé par confidentialité client.",
      ],
      result: "Un outil utilisé quotidiennement par 5 collaborateurs (direction, comptables, commercial) pour sécuriser les marges, la production et la qualité comptable d’Occifloc.",
    },
    en: {
      title: "Numerus",
      category: "Entrepreneurship · Operations, Margins & Pre-Accounting",
      short: "Internal platform built to run quote pricing, margins, production tracking, CRM, and pre-accounting workflows for my business Occifloc.",
      context: "Eliminate repetitive manual entry, secure cost/margin calculations on Occifloc’s custom textile orders, and surface accounting reconciliation anomalies early.",
      role: "Business-process design, PostgreSQL schema (quotes, orders, margins, ledger entries, bank/supplier rules), Axonaut/Brevo integrations, and Next.js/TypeScript screens used by 5 team members.",
      features: [
        "Structured quote calculator (garments, customization, tiered DTF costs) with real-time unit-cost/margin visibility and direct quote creation in Axonaut.",
        "End-to-end order pipeline (sourcing, production, delivery, payment), CRM contacts, and Brevo campaigns with role-based permissions (Admin, Accountant, Sales).",
        "Pre-accounting suite: multi-PDF receipt parsing via deterministic rules (+ OpenAI fallback), partial invoice/bank reconciliation, VAT checks, fixed assets, and trial-balance exports.",
      ],
      limitations: [
        "Production internal tool; Axonaut remains the legal invoicing system of record and the external CPA handles official filings. The visual overview is anonymized to protect client confidentiality.",
      ],
      result: "A daily-use operational platform for 5 users (management, accountants, sales) strengthening pricing accuracy, margin control, and accounting readiness at Occifloc.",
    },
  },
  {
    slug: "cfa-learning-engine",
    featured: false,
    technologies: ["Python", "FastAPI", "SQLite", "FSRS", "Local AI"],
    image: "/images/projects/cfa_learning_dashboard.png",
    gallery: [
      {
        src: "/images/projects/cfa_learning_dashboard.png",
        alt: {
          fr: "CFA Learning Engine — Adaptive Dashboard et file prioritaire FSRS",
          en: "CFA Learning Engine — Adaptive Dashboard and FSRS priority queue",
        },
        caption: {
          fr: "Adaptive Dashboard : suivi du taux de maîtrise global, concepts à réviser selon FSRS 4.5, précision aux quiz et file prioritaire triée par dépendances de prérequis.",
          en: "Adaptive Dashboard: overall mastery tracking, FSRS 4.5 due review queue, quiz accuracy, and prerequisite-ordered daily study priority list.",
        },
      },
      {
        src: "/images/projects/cfa_learning_dag.png",
        alt: {
          fr: "CFA Learning Engine — Knowledge DAG Map des prérequis CFA",
          en: "CFA Learning Engine — Knowledge DAG Map of CFA prerequisites",
        },
        caption: {
          fr: "Knowledge DAG Map : graphe orienté acyclique modélisant les dépendances entre concepts financiers (ex. Arithmetic Mean → Geometric Mean → Holding Period Return → Annualized/Continuous Return).",
          en: "Knowledge DAG Map: directed acyclic graph modeling financial concept dependencies (e.g., Arithmetic Mean → Geometric Mean → Holding Period Return → Annualized/Continuous Return).",
        },
      },
      {
        src: "/images/projects/cfa_learning_home.png",
        alt: {
          fr: "CFA Learning Engine — Learning Journey séquentiel CFA Level I",
          en: "CFA Learning Engine — Sequential CFA Level I Learning Journey",
        },
        caption: {
          fr: "Learning Journey : parcours guidé par chapitres et checkpoints (concepts clés, formules LaTeX normalisées et questions d’entraînement).",
          en: "Learning Journey: chapter-by-chapter roadmap with checkpoints covering key concepts, sanitized LaTeX formulas, and practice questions.",
        },
      },
      {
        src: "/images/projects/cfa_learning_flashcards.png",
        alt: {
          fr: "CFA Learning Engine — Flashcard Player à rappel actif FSRS",
          en: "CFA Learning Engine — Active-recall FSRS Flashcard Player",
        },
        caption: {
          fr: "Flashcard Player : entraînement par rappel actif adossé à l’algorithme de répétition espacée FSRS.",
          en: "Flashcard Player: active-recall session backed by FSRS spaced-repetition scheduling.",
        },
      },
    ],
    fr: {
      title: "CFA Learning Engine",
      category: "Finance · Moteur d’apprentissage adaptatif & DAG",
      short: "Moteur local d’ingestion documentaire CFA (229 sources, 11 438 pages PDF) couplé à un graphe de prérequis DAG, une répétition espacée FSRS et un dashboard web FastAPI.",
      context: "Transformer un large corpus financier local (type CFA) en une base structurée de concepts, formules LaTeX et évaluations, avec un diagnostic adaptatif des lacunes par graphe de prérequis.",
      role: "Pipeline Python d’ingestion/benchmark de modèles, schéma SQLite versionné (Alembic), graphe de connaissances DAG, moteur adaptatif FSRS/SM-2, API FastAPI et interface web MasteryEngine.",
      features: [
        "Ingestion et indexation locale de 229 sources CFA (107 PDF / 11 438 pages) avec normalisation déterministe des formules LaTeX et garde-fous qualité.",
        "Graphe orienté acyclique (Knowledge DAG) reliant les concepts et diagnostiquant automatiquement les prérequis manquants.",
        "Interface web interactive FastAPI : Learning Journey par checkpoints, Adaptive Dashboard, Quiz Studio et Flashcard Player FSRS 4.5.",
      ],
      limitations: [
        "Moteur personnel adossé à un corpus documentaire local non redistribuable ; la génération sémantique de masse sur l’ensemble des niveaux reste progressive.",
      ],
      result: "Une application complète d’ingestion documentaire, de graphe de connaissances DAG et de révision adaptative FSRS en local.",
    },
    en: {
      title: "CFA Learning Engine",
      category: "Finance · Adaptive Learning Engine & Knowledge DAG",
      short: "Local CFA document-ingestion engine (229 sources, 11,438 PDF pages) paired with a prerequisite Knowledge DAG, FSRS spaced repetition, and a FastAPI web dashboard.",
      context: "Turn a large local financial study corpus (CFA-style curriculum) into a structured knowledge graph of concepts, normalized LaTeX formulas, and adaptive assessments.",
      role: "Python ingestion and model-benchmarking pipeline, versioned SQLite schema (Alembic), prerequisite DAG, FSRS/SM-2 adaptive service, FastAPI API, and MasteryEngine web dashboard.",
      features: [
        "Local extraction and indexing of 229 CFA sources (107 PDFs / 11,438 pages) with deterministic LaTeX formula sanitization and quality safeguards.",
        "Directed Acyclic Graph (Knowledge DAG) linking financial concepts and diagnosing missing prerequisite gaps automatically.",
        "Interactive FastAPI web dashboard featuring Learning Journey checkpoints, Adaptive Dashboard, Quiz Studio, and FSRS 4.5 Flashcard Player.",
      ],
      limitations: [
        "Personal engine built on a non-redistributable local study corpus; full semantic coverage across every curriculum topic is generated incrementally.",
      ],
      result: "An end-to-end local system combining document ingestion, prerequisite DAG modeling, and FSRS adaptive study UI.",
    },
  },
  {
    slug: "finance-app",
    featured: false,
    url: "https://github.com/MaximeFARRE/finance-app",
    technologies: ["Next.js", "React", "TypeScript"],
    image: "/images/projects/finance_app_track.png",
    gallery: [
      {
        src: "/images/projects/finance_app_track.png",
        alt: {
          fr: "Finance App — Parcours structuré Finance de marché",
          en: "Finance App — Structured Capital Markets learning track",
        },
        caption: {
          fr: "Parcours Finance de marché : progression par mondes et leçons (actions, obligations, courbe des taux, options, futures, change, ETF) avec système d’XP et niveaux.",
          en: "Capital Markets track: progression across worlds and lessons (equities, bonds, yield curves, options, futures, FX, ETFs) with XP and level tracking.",
        },
      },
      {
        src: "/images/projects/finance_app_card.png",
        alt: {
          fr: "Finance App — Micro-carte interactive de révision espacée",
          en: "Finance App — Interactive spaced-repetition micro-card",
        },
        caption: {
          fr: "Micro-carte interactive : définition, explication structurée et auto-évaluation pour piloter les intervalles de répétition espacée.",
          en: "Interactive micro-card: definition, structured explanation, and self-grading buttons driving spaced-repetition intervals.",
        },
      },
      {
        src: "/images/projects/finance_app_home.png",
        alt: {
          fr: "Finance App — Accueil local-first et gestion import/export",
          en: "Finance App — Local-first home screen and import/export controls",
        },
        caption: {
          fr: "Écran d’accueil local-first avec accès rapide aux révisions dues, espace d’administration et import/export JSON des cartes.",
          en: "Local-first home screen with quick access to due reviews, deck administration, and JSON card import/export.",
        },
      },
    ],
    fr: {
      title: "Finance App",
      category: "Finance · Révision espacée",
      short: "Application web local-first de révision espacée dédiée aux concepts de finance de marché et à la préparation d’entretiens techniques.",
      context: "Structurer durablement mes révisions (produits dérivés, courbe des taux, risque, gestion d’actifs, analyse financière) avec un parcours interactif et un algorithme de répétition espacée.",
      role: "Conception de l’application Next.js/TypeScript local-first, parcours gamifié par mondes/leçons et structuration des micro-cartes interactives.",
      features: [
        "Parcours progressif en finance de marché (actions, obligations, courbe des taux, ETF, options, futures, change, analyse fondamentale).",
        "Micro-cartes interactives (QCM, vrai/faux, numérique, définitions) avec répétition espacée et fonctionnement local-first sans serveur.",
      ],
      limitations: [
        "Outil personnel de préparation aux entretiens techniques.",
      ],
      result: "Une application web légère utilisée au quotidien pour ancrer durablement mes connaissances en finance de marché.",
    },
    en: {
      title: "Finance App",
      category: "Finance · Spaced Repetition",
      short: "Local-first spaced-repetition web app built to review capital-markets concepts and prepare for technical finance interviews.",
      context: "Structure long-term retention of derivatives, yield curves, market risk, asset management, and financial analysis topics through interactive tracks and spaced repetition.",
      role: "Design and build of the local-first Next.js/TypeScript application, world/lesson progression, and structured interactive finance cards.",
      features: [
        "Progressive capital-markets tracks covering equities, bonds, yield curves, ETFs, options, futures, FX, and fundamental analysis.",
        "Interactive micro-cards (MCQ, true/false, numeric, definitions) with spaced repetition and instant local-first execution.",
      ],
      limitations: [
        "Personal technical-interview preparation tool.",
      ],
      result: "A lightweight daily-use web app for structured market-finance interview preparation.",
    },
  },
  {
    slug: "bankin-extension",
    featured: false,
    url: "https://github.com/MaximeFARRE/bankin-patrimoine-extension",
    technologies: ["TypeScript", "Chrome", "CSV / JSON"],
    image: "/images/projects/bankin_extension_pipeline.png",
    fr: {
      title: "Bankin Patrimoine Extension",
      category: "Patrimoine · Connecteur de données",
      short: "Extension Chrome locale (Manifest V3) pour exporter, anonymiser et normaliser en schéma V2 (JSON/CSV) des transactions bancaires vers Patrimoine App.",
      context: "Supprimer l’export manuel fastidieux pour alimenter proprement mes outils patrimoniaux locaux tout en garantissant une confidentialité totale (zéro serveur distant).",
      role: "Développement TypeScript de l’extension Chrome Manifest V3, rédaction des ressources sensibles, classification complète des comptes/prêts et normalisation JSON/CSV V2.",
      features: [
        "Extraction strictement locale des comptes, liens portefeuille et sous-types de crédits depuis la session navigateur.",
        "Rédaction automatique des identifiants sensibles, métadonnées de hachage anti-doublon et normalisation en schéma V2 JSON/CSV pour Patrimoine App.",
      ],
      limitations: [
        "La compatibilité dépend des évolutions de l’interface du service tiers ; aucune donnée personnelle n’est transmise à l’extérieur.",
      ],
      result: "Un connecteur local testé réduisant les frictions d’import et fiabilisant l’ingestion dans Patrimoine App.",
    },
    en: {
      title: "Bankin Patrimoine Extension",
      category: "Wealth · Data Connector",
      short: "Local Chrome extension (Manifest V3) to export, redact, and normalize (Schema V2 JSON/CSV) bank transactions into Patrimoine App.",
      context: "Remove tedious manual exports when feeding local wealth-tracking tools while preserving strict zero-cloud data privacy.",
      role: "TypeScript Chrome Manifest V3 extension engineering, sensitive resource redaction, complete account/loan classification, and Schema V2 JSON/CSV normalization.",
      features: [
        "Strictly local extraction of accounts, portfolio links, and structured loan subtypes directly in the browser session.",
        "Automatic redaction of sensitive identifiers, repeated-hash deduplication metadata, and clean Schema V2 JSON/CSV exports for Patrimoine App.",
      ],
      limitations: [
        "Compatibility depends on changes in the third-party web interface; no personal data ever leaves the local machine.",
      ],
      result: "A tested local export connector streamlining and hardening data ingestion into Patrimoine App.",
    },
  },
  {
    slug: "club-entrepreneur-library-v2",
    featured: false,
    url: "https://github.com/MaximeFARRE/club-entrepreneur-library-v2",
    technologies: ["Next.js", "TypeScript", "Supabase", "Brevo"],
    image: "/images/projects/club_library_catalog.png",
    fr: {
      title: "Club Entrepreneur Library V2",
      category: "Association · Application web",
      short: "Application de catalogue collaboratif, recherche ISBN et gestion de prêts d’ouvrages pour le Club Entrepreneurs de l’ESILV.",
      context: "Rendre la bibliothèque de l’association accessible aux étudiants et fiabiliser le suivi des emprunts et relances de retour.",
      role: "Développement Next.js/TypeScript, base Supabase sécurisée par RLS, lookup ISBN intelligent et notifications automatisées Brevo.",
      features: [
        "Catalogue consultable des ouvrages de finance, stratégie et entrepreneuriat avec recherche par tags et lookup ISBN.",
        "Suivi des emprunts/retours étudiants via Supabase (RLS) et notifications automatisées par e-mail (Brevo).",
      ],
      limitations: [
        "Application conçue spécifiquement pour le fonctionnement interne de l’association.",
      ],
      result: "Un outil concret déployé pour la gestion quotidienne de la bibliothèque associative.",
    },
    en: {
      title: "Club Entrepreneur Library V2",
      category: "Student association · Web app",
      short: "Collaborative book catalog, ISBN lookup, and student lending web app built for ESILV’s Club Entrepreneurs.",
      context: "Make the association’s library searchable for students and track book loans and return reminders reliably.",
      role: "Next.js/TypeScript application, RLS-secured Supabase schema, smart ISBN lookup, and automated Brevo notifications.",
      features: [
        "Searchable catalog of finance, strategy, and entrepreneurship books with category tags and smart ISBN lookup.",
        "Student loan and return tracking backed by Supabase (RLS) with automated Brevo email notifications.",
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
