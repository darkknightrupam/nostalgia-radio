import { HeroBackground } from "@/components/HeroBackground";
import { TopBar } from "@/components/TopBar";
import { Player } from "@/components/player/Player";

export default function Home() {
  return (
    <main className="relative flex min-h-dvh flex-1 flex-col items-center justify-between overflow-hidden">
      <HeroBackground />
      <div className="grain-overlay -z-10" />

      <TopBar />

      <div className="flex flex-col items-center px-4 pt-24 text-center sm:pt-28">
        <p className="font-display text-sm uppercase tracking-[0.3em] text-cream-dim">
          on air
        </p>
        <h1 className="font-display mt-2 text-3xl text-cream sm:text-4xl">
          Nightglow Radio
        </h1>
        <p className="mt-2 max-w-sm text-sm text-cream-dim">
          Songs that still know your name. Pick a mood, press play, drift.
        </p>
      </div>

      <Player />
    </main>
  );
}
