import { useLocale, useTranslations } from "next-intl";

import Container from "./container";
import { personalInfo } from "@/data/personal-info";
import { socialLinks } from "@/data/social-links";

export default function Footer() {
  const t = useTranslations("Footer");
  const en = useLocale() === "en";

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--card)]">
      <Container className="flex flex-col gap-5 py-8 text-sm text-[var(--muted)]">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <span>
              © {new Date().getFullYear()} {personalInfo.fullName}
            </span>
            <span className="ticker-pill">MFAR FP</span>
          </div>

          <div className="flex items-center gap-4">
            <a href={`mailto:${socialLinks.email}`} className="transition hover:text-[var(--primary)]">
              {t("email")}
            </a>

            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[var(--primary)]"
            >
              {t("linkedin")}
            </a>

            <a
              href={socialLinks.github}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[var(--primary)]"
            >
              {t("github")}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-[var(--border)]/60 pt-4 text-xs text-[var(--muted)]/80 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-[var(--muted)]/80">
            {en
              ? "Past performance is not indicative of future results — out-of-sample methodology is."
              : "Les performances passées ne préjugent pas des performances futures — la rigueur hors échantillon, oui."}
          </p>
          <span className="font-mono text-[11px] tracking-wider text-[var(--muted)]/70">
            ⌘K · DES · PORT · FA · GP
          </span>
        </div>
      </Container>
    </footer>
  );
}
