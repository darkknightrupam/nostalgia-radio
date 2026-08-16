// Module-scope singleton: the YT script and API-ready promise must not be
// recreated per component instance/render, or every remount would try to
// re-inject the script tag.

declare global {
  interface Window {
    YT: typeof YT;
    onYouTubeIframeAPIReady?: () => void;
  }
}

// Minimal shape of the parts of the YT namespace this app uses.
export namespace YT {
  export enum PlayerState {
    UNSTARTED = -1,
    ENDED = 0,
    PLAYING = 1,
    PAUSED = 2,
    BUFFERING = 3,
    CUED = 5,
  }

  export interface OnStateChangeEvent {
    data: PlayerState;
    target: Player;
  }

  export interface OnErrorEvent {
    data: number;
    target: Player;
  }

  export interface PlayerEvents {
    onReady?: (event: { target: Player }) => void;
    onStateChange?: (event: OnStateChangeEvent) => void;
    onError?: (event: OnErrorEvent) => void;
  }

  export interface PlayerVars {
    autoplay?: 0 | 1;
    controls?: 0 | 1;
    playsinline?: 0 | 1;
    rel?: 0 | 1;
    modestbranding?: 0 | 1;
    origin?: string;
  }

  export class Player {
    constructor(
      elementId: string,
      options: {
        videoId?: string;
        width?: string | number;
        height?: string | number;
        playerVars?: PlayerVars;
        events?: PlayerEvents;
      },
    ) {
      void elementId;
      void options;
    }
    playVideo(): void {}
    pauseVideo(): void {}
    seekTo(seconds: number, allowSeekAhead: boolean): void {
      void seconds;
      void allowSeekAhead;
    }
    loadVideoById(videoId: string): void {
      void videoId;
    }
    cueVideoById(videoId: string): void {
      void videoId;
    }
    getCurrentTime(): number {
      return 0;
    }
    getDuration(): number {
      return 0;
    }
    getPlayerState(): PlayerState {
      return PlayerState.UNSTARTED;
    }
    destroy(): void {}
  }
}

let apiReadyPromise: Promise<void> | null = null;

/** Loads the YouTube IFrame API script exactly once and resolves when ready. */
export function loadYouTubeIframeAPI(): Promise<void> {
  if (apiReadyPromise) return apiReadyPromise;

  apiReadyPromise = new Promise((resolve) => {
    if (typeof window === "undefined") return;

    if (window.YT && window.YT.Player) {
      resolve();
      return;
    }

    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve();
    };

    if (!document.getElementById("youtube-iframe-api")) {
      const script = document.createElement("script");
      script.id = "youtube-iframe-api";
      script.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(script);
    }
  });

  return apiReadyPromise;
}
