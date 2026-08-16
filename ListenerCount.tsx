"use client";

import { useEffect, useState } from "react";

const BASE = 214;

export function ListenerCount() {
  const [count, setCount] = useState(BASE);

  useEffect(() => {
    const id = setInterval(() => {
      setCount((c) => {
        const drift = Math.round((Math.random() - 0.5) * 6);
        const next = c + drift;
        return Math.min(340, Math.max(120, next));
      });
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-center gap-2 text-sm text-cream-dim">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-static opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-static" />
      </span>
      <span className="font-mono-nums">{count.toLocaleString("en-IN")}</span>
      <span className="hidden sm:inline">listening</span>
    </div>
  );
}
