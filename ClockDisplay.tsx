"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

function splitParts(date: Date) {
  const parts = formatter.formatToParts(date);
  const hour = parts.find((p) => p.type === "hour")?.value ?? "--";
  const minute = parts.find((p) => p.type === "minute")?.value ?? "--";
  const dayPeriod = parts.find((p) => p.type === "dayPeriod")?.value ?? "";
  return { hour, minute, dayPeriod };
}

export function ClockDisplay() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!now) {
    // Avoid a server/client mismatch flash — render nothing until mounted.
    return <div className="font-mono-nums text-sm text-cream-dim opacity-0">--:--</div>;
  }

  const { hour, minute, dayPeriod } = splitParts(now);

  return (
    <div className="font-mono-nums flex items-baseline gap-1 text-sm text-cream sm:text-base">
      <span>{hour}</span>
      <span className="animate-blink">:</span>
      <span>{minute}</span>
      <span className="ml-0.5 text-[0.7em] uppercase tracking-wide text-cream-dim">
        {dayPeriod}
      </span>
    </div>
  );
}
