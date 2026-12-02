"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLocale } from "next-intl";

import { socialLinks } from "@/data/social-links";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

type CommandAction = {
  id: string;
  code: string;
  labelFr: string;
  labelEn: string;
  hintFr: string;
  hintEn: string;
  keywords: string[];
  run: () => void;
};

type EasterEggNote = {
  code: string;
  title: string;
  body: string;
};

export default function CommandPalette() {
  const locale = useLocale() as Locale;
  const en = locale === "en";
  const router = useRouter();
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [easterEgg, setEasterEgg] = useState<EasterEggNote | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const closePalette = () => {
    setOpen(false);
    setQuery("");
    setSelectedIndex(0);
    setEasterEgg(null);
  };

  const actions = useMemo<CommandAction[]>(
    () => [
      {
        id: "port",
        code: "PORT <GO>",
        labelFr: "Portfolio Engine V2 (Optimiseur 8 modèles & Terminal)",
        labelEn: "Portfolio Engine V2 (8-model Optimizer & Terminal)",
        hintFr: "Projet phare",
        hintEn: "Flagship project",
        keywords: ["port", "portfolio", "markowitz", "hrp", "cvar", "backtest", "engine", "quant"],
        run: () => {
          router.push("/projects/portfolio-engine-v2");
          closePalette();
        }
      },
      {
        id: "gp",
        code: "GP <GO>",
        labelFr: "Frontière efficiente & courbes hors échantillon",
        labelEn: "Efficient frontier & out-of-sample curves",
        hintFr: "Captures Portfolio Engine V2",
        hintEn: "Portfolio Engine V2 screens",
        keywords: ["gp", "graph", "chart", "frontier", "frontiere", "courbe", "sharpe"],
        run: () => {
          router.push("/projects/portfolio-engine-v2#screens");
          closePalette();
        }
      },
      {
        id: "des",
        code: "DES <GO>",
        labelFr: "Curriculum Vitae (CV & PDF)",
        labelEn: "Resume (CV & PDF)",
        hintFr: "Description profil",
        hintEn: "Profile description",
        keywords: ["des", "cv", "resume", "pdf", "description"],
        run: () => {
          router.push("/cv");
          closePalette();
        }
      },
      {
        id: "fa",
        code: "FA <GO>",
        labelFr: "Expériences (Acer Finance, Eurotitrisation, Occifloc)",
        labelEn: "Experience (Acer Finance, Eurotitrisation, Occifloc)",
        hintFr: "Parcours",
        hintEn: "Track record",
        keywords: ["fa", "experiences", "parcours", "acer", "eurotitrisation", "occifloc", "amf", "esilv"],
        run: () => {
          router.push("/experiences");
          closePalette();
        }
      },
      {
        id: "fde",
        code: "DATA <GO>",
        labelFr: "Financial Data Engine (DuckDB · 15+ sources)",
        labelEn: "Financial Data Engine (DuckDB · 15+ sources)",
        hintFr: "Infrastructure data",
        hintEn: "Data infrastructure",
        keywords: ["data", "fde", "duckdb", "fred", "alfred", "ecb", "edgar", "python"],
        run: () => {
          router.push("/projects/financial-data-engine");
          closePalette();
        }
      },
      {
        id: "bio",
        code: "BIO <GO>",
        labelFr: "À propos — Finance & IA",
        labelEn: "About — Finance & AI",
        hintFr: "MFARR",
        hintEn: "MFARR",
        keywords: ["bio", "mfarr", "mfar", "about", "propos", "ia", "ai", "profil"],
        run: () => {
          router.push("/about");
          closePalette();
        }
      },
      {
        id: "projects",
        code: "IDX <GO>",
        labelFr: "Tous les projets",
        labelEn: "All projects",
        hintFr: "Index complet",
        hintEn: "Full index",
        keywords: ["projects", "projets", "index", "idx", "agent", "patrimoine", "cpp", "ml"],
        run: () => {
          router.push("/projects");
          closePalette();
        }
      },
      {
        id: "msg",
        code: "MSG <GO>",
        labelFr: "Contact & disponibilité PFE janvier 2028",
        labelEn: "Contact & Jan 2028 internship availability",
        hintFr: "IB / Message",
        hintEn: "IB / Message",
        keywords: ["msg", "ib", "contact", "stage", "pfe", "2028"],
        run: () => {
          router.push("/contact");
          closePalette();
        }
      },
      {
        id: "copy-email",
        code: "EMAIL",
        labelFr: `Copier l’email (${socialLinks.email})`,
        labelEn: `Copy email (${socialLinks.email})`,
        hintFr: "Presse-papiers",
        hintEn: "Clipboard",
        keywords: ["email", "mail", "copy", "copier", "adresse"],
        run: () => {
          void navigator.clipboard?.writeText(socialLinks.email);
          setCopied(true);
          window.setTimeout(() => {
            setCopied(false);
            closePalette();
          }, 800);
        }
      },
      {
        id: "pdf",
        code: "PDF <GO>",
        labelFr: "Ouvrir le CV PDF dans un nouvel onglet",
        labelEn: "Open PDF resume in a new tab",
        hintFr: "Téléchargement direct",
        hintEn: "Direct download",
        keywords: ["pdf", "download", "telecharger", "cv"],
        run: () => {
          window.open(socialLinks.cv, "_blank", "noopener,noreferrer");
          closePalette();
        }
      },
      {
        id: "lang",
        code: en ? "FR <GO>" : "EN <GO>",
        labelFr: "Switch to English (EN)",
        labelEn: "Passer en français (FR)",
        hintFr: "Langue",
        hintEn: "Language",
        keywords: ["fr", "en", "lang", "english", "francais", "language"],
        run: () => {
          router.replace(pathname, { locale: en ? "fr" : "en" });
          closePalette();
        }
      },
      {
        id: "bsm",
        code: "BSM <GO>",
        labelFr: "Clin d’œil Black-Scholes & hors échantillon",
        labelEn: "Black-Scholes & out-of-sample note",
        hintFr: "Easter egg",
        hintEn: "Easter egg",
        keywords: ["bsm", "black", "scholes", "help", "f1", "alpha", "easter"],
        run: () => {
          setEasterEgg({
            code: "BSM · HELP <GO>",
            title: en ? "C = S·N(d₁) − K·e⁻ʳᵀ·N(d₂)" : "C = S·N(d₁) − K·e⁻ʳᵀ·N(d₂)",
            body: en
              ? "No guaranteed alpha here—just clean out-of-sample tests, zero look-ahead bias, and reproducible Python/DuckDB code. Press F1 twice (or email maxime@maxime-farre.xyz)."
              : "Pas d’alpha garanti ici — uniquement des tests hors échantillon propres, zéro look-ahead bias et du code Python/DuckDB reproductible. Appuyez deux fois sur F1 (ou écrivez à maxime@maxime-farre.xyz)."
          });
        }
      }
    ],
    [en, pathname, router]
  );

  const normalizedQuery = query.trim().toLowerCase().replace(/\s*<go>\s*$/i, "");

  const filtered = useMemo(() => {
    if (!normalizedQuery) return actions.filter((a) => a.id !== "bsm");
    return actions.filter((action) => {
      const haystack = `${action.code} ${action.labelFr} ${action.labelEn} ${action.keywords.join(" ")}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [actions, normalizedQuery]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setOpen(false);
        setEasterEgg(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (normalizedQuery === "help" || normalizedQuery === "f1") {
        actions.find((a) => a.id === "bsm")?.run();
        return;
      }
      const target = filtered[selectedIndex] ?? filtered[0];
      target?.run();
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="cmd-trigger"
        aria-label={en ? "Open command palette (Cmd+K)" : "Ouvrir la palette de commandes (Cmd+K)"}
      >
        <span className="hidden sm:inline">{en ? "Command" : "Commande"}</span>
        <kbd className="cmd-kbd">⌘K</kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={en ? "Terminal command palette" : "Palette de commandes terminal"}
          onClick={closePalette}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
              <span className="font-mono text-xs font-semibold tracking-wider text-[var(--primary)]">MFARR &gt;</span>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setSelectedIndex(0);
                  setEasterEgg(null);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder={
                  en
                    ? "Type DES, PORT, FA, GP, MSG, BSM or search..."
                    : "Tapez DES, PORT, FA, GP, MSG, BSM ou recherchez..."
                }
                className="w-full bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/60 focus:outline-none"
              />
              <button
                type="button"
                onClick={closePalette}
                className="rounded border border-[var(--border)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--muted)] hover:text-[var(--foreground)]"
              >
                ESC
              </button>
            </div>

            {copied && (
              <div className="border-b border-[var(--border)] bg-[var(--secondary)] px-4 py-2 font-mono text-xs text-[var(--foreground)]">
                {en ? `Copied ${socialLinks.email} ✓` : `Copié : ${socialLinks.email} ✓`}
              </div>
            )}

            {easterEgg ? (
              <div className="space-y-3 p-5">
                <p className="font-mono text-xs font-semibold tracking-widest text-[var(--primary)]">
                  {easterEgg.code}
                </p>
                <p className="font-mono text-lg text-[var(--foreground)]">{easterEgg.title}</p>
                <p className="text-sm leading-relaxed text-[var(--muted)]">{easterEgg.body}</p>
              </div>
            ) : (
              <ul className="max-h-80 overflow-y-auto py-2" role="listbox">
                {filtered.length === 0 ? (
                  <li className="px-4 py-6 text-center text-sm text-[var(--muted)]">
                    {en ? "No matching command. Try DES, PORT, FA, GP, MSG or BSM." : "Aucune commande. Essayez DES, PORT, FA, GP, MSG ou BSM."}
                  </li>
                ) : (
                  filtered.map((action, index) => (
                    <li key={action.id}>
                      <button
                        type="button"
                        onClick={action.run}
                        onMouseEnter={() => setSelectedIndex(index)}
                        className={`flex w-full items-center justify-between gap-4 px-4 py-2.5 text-left text-sm transition ${
                          index === selectedIndex
                            ? "bg-[var(--secondary)] text-[var(--foreground)]"
                            : "text-[var(--muted)] hover:bg-[var(--secondary)]/60"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="shrink-0 rounded bg-[var(--background)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--primary)]">
                            {action.code}
                          </span>
                          <span className="truncate text-[var(--foreground)]">
                            {en ? action.labelEn : action.labelFr}
                          </span>
                        </div>
                        <span className="hidden shrink-0 font-mono text-[11px] text-[var(--muted)] sm:inline">
                          {en ? action.hintEn : action.hintFr}
                        </span>
                      </button>
                    </li>
                  ))
                )}
              </ul>
            )}

            <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--background)] px-4 py-2 font-mono text-[11px] text-[var(--muted)]">
              <span>DES · PORT · FA · GP · MSG · BSM</span>
              <span>↑↓ · ↵ GO</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
