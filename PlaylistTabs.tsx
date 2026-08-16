import type { Playlist } from "@/lib/tracks";

type PlaylistTabsProps = {
  playlists: Playlist[];
  activeIndex: number;
  onSelect: (index: number) => void;
};

export function PlaylistTabs({ playlists, activeIndex, onSelect }: PlaylistTabsProps) {
  return (
    <div className="mb-3 flex justify-center gap-1.5 sm:justify-start sm:pl-2">
      {playlists.map((playlist, index) => {
        const active = index === activeIndex;
        return (
          <button
            key={playlist.id}
            type="button"
            onClick={() => onSelect(index)}
            aria-pressed={active}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${
              active
                ? "bg-white/15 text-cream"
                : "text-cream-dim hover:text-cream"
            }`}
          >
            {playlist.name}
          </button>
        );
      })}
    </div>
  );
}
