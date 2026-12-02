"use client";

import { useState } from "react";
import { useLocale } from "next-intl";

export default function CopyEmailButton({ email, className = "button-secondary" }: { email: string; className?: string }) {
  const en = useLocale() === "en";
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button type="button" onClick={handleCopy} className={className}>
      {copied ? (en ? "Email copied ✓" : "Email copié ✓") : en ? "Copy email" : "Copier l’email"}
    </button>
  );
}
