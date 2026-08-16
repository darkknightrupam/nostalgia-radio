type VinylProps = {
  mountId: string;
  isPlaying: boolean;
  className?: string;
};

// There is exactly one YouTube iframe in the whole page (module-scope
// singleton in usePlayerEngine). This component is rendered once and
// repositioned between the desktop/mobile layouts purely with responsive
// CSS on this one element — never duplicated — so the visible player is
// never hidden behind a display:none ancestor while audio keeps playing.
export function Vinyl({ mountId, isPlaying, className = "" }: VinylProps) {
  return (
    <div className={`relative shrink-0 ${className}`}>
      <div
        className="vinyl-spin h-full w-full overflow-hidden rounded-full bg-night-deep ring-1 ring-white/10"
        style={{ animationPlayState: isPlaying ? "running" : "paused" }}
      >
        {/* Source is 16:9. Size it to the circle's full height and let it
            overflow symmetrically on width, so the circle mask is the
            only crop — squaring it first would crop twice. */}
        <div className="absolute left-1/2 top-1/2 aspect-video h-full -translate-x-1/2 -translate-y-1/2">
          <div id={mountId} className="h-full w-full" />
        </div>
      </div>
      {/* Spindle hole */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/70 ring-2 ring-white/40" />
    </div>
  );
}
