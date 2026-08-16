"use client";

import { usePlayerEngine } from "@/lib/usePlayerEngine";
import { formatTime } from "@/lib/format";
import { Vinyl } from "@/components/player/Vinyl";
import { SeekBar } from "@/components/player/SeekBar";
import { TransportDesktop, TransportMobile } from "@/components/player/Transport";
import { PlaylistTabs } from "@/components/player/PlaylistTabs";

export function Player() {
  const {
    playlists,
    playlistIndex,
    currentTrack,
    status,
    elapsed,
    duration,
    mountId,
    togglePlay,
    next,
    prev,
    seekToFraction,
    switchPlaylist,
  } = usePlayerEngine();

  const isPlaying = status === "playing";
  const progress = duration > 0 ? elapsed / duration : 0;
  const title = currentTrack?.title ?? "Loading…";
  const artist = currentTrack?.artist ?? "";

  return (
    <div className="w-full max-w-xl px-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-0">
      <PlaylistTabs playlists={playlists} activeIndex={playlistIndex} onSelect={switchPlaylist} />

      <div className="relative">
        {/* Ambient glow, quiet unless something is actually playing */}
        <div
          className={`player-glow pointer-events-none absolute -inset-6 -z-10 ${
            isPlaying ? "animate-breathe" : "opacity-10"
          }`}
        />

        {/* Desktop — one horizontal pill */}
        <div className="glass-pill hidden items-center gap-4 rounded-full p-3 pr-5 sm:flex">
          <div className="h-20 w-20 shrink-0" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-semibold text-cream">{title}</p>
            <p className="truncate text-[12.5px] text-cream/70">{artist}</p>
            <SeekBar progress={progress} onSeek={seekToFraction} className="mt-1.5" />
            <div className="mt-0.5 flex justify-between">
              <span className="font-mono-nums text-[10.5px] text-cream-dim">
                {formatTime(elapsed)}
              </span>
              <span className="font-mono-nums text-[10.5px] text-cream-dim">
                {formatTime(duration)}
              </span>
            </div>
          </div>
          <TransportDesktop
            isPlaying={isPlaying}
            onTogglePlay={togglePlay}
            onPrev={prev}
            onNext={next}
          />
        </div>

        {/* Mobile — stacked card */}
        <div className="glass-pill flex flex-col gap-3 rounded-[26px] p-4 sm:hidden">
          <div className="flex items-center gap-3">
            <div className="h-16 w-16 shrink-0" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-semibold text-cream">{title}</p>
              <p className="truncate text-[12.5px] text-cream/70">{artist}</p>
            </div>
          </div>
          <SeekBar progress={progress} onSeek={seekToFraction} />
          <div className="relative flex items-center">
            <span className="font-mono-nums text-[10.5px] text-cream-dim">
              {formatTime(elapsed)} / {formatTime(duration)}
            </span>
            <div className="absolute left-1/2 -translate-x-1/2">
              <TransportMobile
                isPlaying={isPlaying}
                onTogglePlay={togglePlay}
                onPrev={prev}
                onNext={next}
              />
            </div>
          </div>
        </div>

        {/* Single shared vinyl + YouTube iframe mount, repositioned by CSS
            only between the two layouts above — never duplicated. */}
        <Vinyl
          mountId={mountId}
          isPlaying={isPlaying}
          className="absolute left-4 top-4 z-10 h-16 w-16 sm:left-3 sm:top-1/2 sm:h-20 sm:w-20 sm:-translate-y-1/2"
        />
      </div>
    </div>
  );
}
