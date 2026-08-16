import { IconNext, IconPause, IconPlay, IconPrev } from "@/components/icons";

type TransportProps = {
  isPlaying: boolean;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
};

export function TransportDesktop({ isPlaying, onTogglePlay, onPrev, onNext }: TransportProps) {
  return (
    <div className="flex shrink-0 items-center gap-1">
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous track"
        className="flex h-8 w-8 items-center justify-center rounded-full text-cream-dim transition-colors hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
      >
        <IconPrev className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? "Pause" : "Play"}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-linear-to-b from-accent-soft to-accent-deep text-night shadow-[0_4px_14px_-2px_rgba(232,163,61,0.6)] ring-1 ring-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {isPlaying ? <IconPause className="h-4 w-4" /> : <IconPlay className="ml-0.5 h-4 w-4" />}
      </button>
      <button
        type="button"
        onClick={onNext}
        aria-label="Next track"
        className="flex h-8 w-8 items-center justify-center rounded-full text-cream-dim transition-colors hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
      >
        <IconNext className="h-4 w-4" />
      </button>
    </div>
  );
}

export function TransportMobile({ isPlaying, onTogglePlay, onPrev, onNext }: TransportProps) {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous track"
        className="flex h-11 w-11 items-center justify-center rounded-full text-cream-dim transition-colors active:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
      >
        <IconPrev className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? "Pause" : "Play"}
        className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-linear-to-b from-accent-soft to-accent-deep text-night shadow-[0_6px_18px_-3px_rgba(232,163,61,0.7)] ring-1 ring-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {isPlaying ? <IconPause className="h-6 w-6" /> : <IconPlay className="ml-0.5 h-6 w-6" />}
      </button>
      <button
        type="button"
        onClick={onNext}
        aria-label="Next track"
        className="flex h-11 w-11 items-center justify-center rounded-full text-cream-dim transition-colors active:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
      >
        <IconNext className="h-5 w-5" />
      </button>
    </div>
  );
}
