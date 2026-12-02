"use client";

import { useEffect, useState } from "react";

type FinancialHub = {
  city: string;
  exchange: string;
  timeZone: string;
  openMinutes: number;
  closeMinutes: number;
};

const hubs: FinancialHub[] = [
  { city: "PARIS", exchange: "EURONEXT", timeZone: "Europe/Paris", openMinutes: 9 * 60, closeMinutes: 17 * 60 + 30 },
  { city: "LONDON", exchange: "LSE", timeZone: "Europe/London", openMinutes: 8 * 60, closeMinutes: 16 * 60 + 30 },
  { city: "NEW YORK", exchange: "NYSE", timeZone: "America/New_York", openMinutes: 9 * 60 + 30, closeMinutes: 16 * 60 },
  { city: "TOKYO", exchange: "TSE", timeZone: "Asia/Tokyo", openMinutes: 9 * 60, closeMinutes: 15 * 60 }
];

type HubSnapshot = {
  city: string;
  exchange: string;
  time: string;
  isOpen: boolean;
};

function getHubSnapshot(hub: FinancialHub, now: Date): HubSnapshot {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: hub.timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).formatToParts(now);

  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const totalMinutes = hour * 60 + minute;
  const isWeekday = weekday !== "Sat" && weekday !== "Sun";
  const isOpen = isWeekday && totalMinutes >= hub.openMinutes && totalMinutes < hub.closeMinutes;

  return {
    city: hub.city,
    exchange: hub.exchange,
    time: `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`,
    isOpen
  };
}

export default function MarketClockBar() {
  const [snapshots, setSnapshots] = useState<HubSnapshot[] | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setSnapshots(hubs.map((hub) => getHubSnapshot(hub, now)));
    };
    update();
    const timer = window.setInterval(update, 15_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="market-bar" aria-label="Financial market clocks">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          {(snapshots ?? hubs.map((h) => ({ city: h.city, exchange: h.exchange, time: "--:--", isOpen: false }))).map(
            (hub) => (
              <span key={hub.city} className="market-clock-item" title={`${hub.exchange} (${hub.isOpen ? "Open" : "Closed"})`}>
                <span
                  className={`market-dot ${hub.isOpen ? "market-dot-open" : "market-dot-closed"}`}
                  aria-hidden="true"
                />
                <span className="text-[var(--muted)]">{hub.city}</span>
                <span className="tabular-nums text-[var(--foreground)]">{hub.time}</span>
              </span>
            )
          )}
        </div>

        <span className="hidden items-center gap-2 text-[var(--muted)] sm:inline-flex">
          <span className="text-[var(--primary)]">MFAR FP</span>
          <span aria-hidden="true">·</span>
          <span>PFE JAN 2028</span>
        </span>
      </div>
    </div>
  );
}
