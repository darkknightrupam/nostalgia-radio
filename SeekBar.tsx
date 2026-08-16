"use client";

import { useCallback, useRef, useState } from "react";

type SeekBarProps = {
  progress: number; // 0..1
  onSeek: (fraction: number) => void;
  className?: string;
};

export function SeekBar({ progress, onSeek, className = "" }: SeekBarProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [dragging, setDragging] = useState(false);

  const fractionFromClientX = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0) return 0;
    return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      setDragging(true);
      onSeek(fractionFromClientX(e.clientX));
    },
    [fractionFromClientX, onSeek],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!dragging) return;
      onSeek(fractionFromClientX(e.clientX));
    },
    [dragging, fractionFromClientX, onSeek],
  );

  const endDrag = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDragging(false);
  }, []);

  const pct = `${Math.min(100, Math.max(0, progress * 100))}%`;

  return (
    <div
      ref={trackRef}
      role="slider"
      aria-label="Seek"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") onSeek(Math.min(1, progress + 0.02));
        if (e.key === "ArrowLeft") onSeek(Math.max(0, progress - 0.02));
      }}
      className={`group relative flex h-6 w-full touch-none items-center ${className}`}
    >
      <div className="relative h-[3px] w-full rounded-full bg-white/15">
        <div
          className="seek-fill-glow absolute inset-y-0 left-0 rounded-full bg-accent"
          style={{ width: pct }}
        />
        <div
          className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream opacity-0 shadow transition-opacity duration-150 group-hover:opacity-100"
          style={{ left: pct }}
        />
      </div>
    </div>
  );
}
