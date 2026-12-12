"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLocale } from "next-intl";

export type LightboxImageItem = {
  src: string;
  alt: string;
  caption?: string;
};

type ProjectLightboxProps = {
  heroImage?: LightboxImageItem;
  galleryItems: LightboxImageItem[];
};

export default function ProjectLightbox({ heroImage, galleryItems }: ProjectLightboxProps) {
  const en = useLocale() === "en";
  const allImages = heroImage ? [heroImage, ...galleryItems] : galleryItems;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % allImages.length));
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + allImages.length) % allImages.length));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, allImages.length]);

  const current = activeIndex !== null ? allImages[activeIndex] : null;
  const totalCount = allImages.length;

  return (
    <div id="screens" className="scroll-mt-24 pb-12">
      {heroImage && (
        <figure className="mb-8">
          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            className="group relative block w-full overflow-hidden rounded-lg border border-[var(--border)] text-left transition hover:border-[var(--primary)]"
            aria-label={en ? `Zoom image: ${heroImage.alt}` : `Agrandir l’image : ${heroImage.alt}`}
          >
            <div className="project-image">
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                fill
                sizes="(max-width: 768px) 100vw, 1100px"
                className="object-cover object-top transition duration-300 group-hover:scale-[1.01]"
                priority
              />
            </div>
            <span className="lightbox-badge">
              {totalCount > 1
                ? en
                  ? `1 / ${totalCount} · Click to inspect ↗`
                  : `1 / ${totalCount} · Cliquer pour explorer ↗`
                : en
                  ? "Click to zoom ↗"
                  : "Cliquer pour agrandir ↗"}
            </span>
          </button>
          {heroImage.caption && (
            <figcaption className="mt-3 text-sm text-[var(--muted)]">{heroImage.caption}</figcaption>
          )}
        </figure>
      )}

      {galleryItems.length > 0 && (
        <div>
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <p className="eyebrow">
              {en ? `KEY SCREENS & CHARTS (${totalCount})` : `CAPTURES & GRAPHES CLÉS (${totalCount})`}
            </p>
            <span className="font-mono text-xs text-[var(--muted)]">
              {en ? "Click any visual for full-screen carousel (← / →)" : "Cliquer sur un visuel pour le carrousel plein écran (← / →)"}
            </span>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item, idx) => {
              const targetIndex = heroImage ? idx + 1 : idx;
              return (
                <figure key={item.src} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(targetIndex)}
                    className="group relative block w-full overflow-hidden rounded-lg border border-[var(--border)] text-left transition hover:border-[var(--primary)]"
                    aria-label={en ? `Zoom image: ${item.alt}` : `Agrandir l’image : ${item.alt}`}
                  >
                    <div className="project-image">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    <span className="lightbox-badge">
                      {targetIndex + 1} / {totalCount} ↗
                    </span>
                  </button>
                  {item.caption && (
                    <figcaption className="mt-2.5 text-xs leading-relaxed text-[var(--muted)]">
                      {item.caption}
                    </figcaption>
                  )}
                </figure>
              );
            })}
          </div>
        </div>
      )}

      {current && activeIndex !== null && (
        <div
          className="fixed inset-0 z-[110] flex flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative flex w-full max-w-6xl flex-col gap-4"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 font-mono text-xs text-[var(--muted)]">
              <span>
                {activeIndex + 1} / {allImages.length}
              </span>
              <div className="flex items-center gap-2">
                {allImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setActiveIndex((activeIndex - 1 + allImages.length) % allImages.length)}
                      className="rounded border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-[var(--foreground)] hover:border-[var(--primary)]"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIndex((activeIndex + 1) % allImages.length)}
                      className="rounded border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-[var(--foreground)] hover:border-[var(--primary)]"
                    >
                      →
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="rounded border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-[var(--foreground)] hover:border-[var(--primary)]"
                >
                  ESC ✕
                </button>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--background)]">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            {current.caption && (
              <p className="text-center text-sm text-[var(--foreground)]/90">{current.caption}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
