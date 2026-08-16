"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { track as trackAnalyticsEvent } from "@vercel/analytics";
import { loadYouTubeIframeAPI, YT } from "@/lib/youtube";
import { playlists, type Track } from "@/lib/tracks";

const IFRAME_TARGET_ID = "yt-player-mount";

export type EngineStatus = "idle" | "playing" | "paused" | "buffering";

export function usePlayerEngine() {
  const [playlistIndex, setPlaylistIndex] = useState(0);
  const [trackIndex, setTrackIndex] = useState(0);
  const [status, setStatus] = useState<EngineStatus>("idle");
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);

  const playerRef = useRef<YT.Player | null>(null);
  const rafRef = useRef<number | null>(null);
  // Guards against a stale onReady callback (from a previous mount, e.g.
  // React Strict Mode's dev double-invoke) clobbering a newer player.
  const readyTokenRef = useRef(0);

  // The player is created once and its event handlers are set up once
  // (see the mount effect below), so those handlers close over whatever
  // playlistIndex/trackIndex were at mount time. Mirror the reactive
  // state into refs so ENDED/onError — which fire long after mount —
  // always see the current playlist, not a stale one from mount.
  const playlistIndexRef = useRef(playlistIndex);
  const trackIndexRef = useRef(trackIndex);
  useEffect(() => {
    playlistIndexRef.current = playlistIndex;
  }, [playlistIndex]);
  useEffect(() => {
    trackIndexRef.current = trackIndex;
  }, [trackIndex]);

  const playlist = playlists[playlistIndex];
  const currentTrack: Track | undefined = playlist?.tracks[trackIndex];

  const stopPolling = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const startPolling = useCallback(() => {
    stopPolling();
    const tick = () => {
      const player = playerRef.current;
      if (player) {
        const t = player.getCurrentTime();
        if (Number.isFinite(t)) setElapsed(t);
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [stopPolling]);

  const goToTrack = useCallback(
    (nextTrackIndex: number, opts: { autoplay: boolean }) => {
      const list = playlists[playlistIndex];
      if (!list) return;
      const clamped = (nextTrackIndex + list.tracks.length) % list.tracks.length;
      setTrackIndex(clamped);
      setElapsed(0);
      const track = list.tracks[clamped];
      setDuration(track.duration);
      const player = playerRef.current;
      if (player && track) {
        if (opts.autoplay) {
          player.loadVideoById(track.videoId);
        } else {
          player.cueVideoById(track.videoId);
        }
      }
    },
    [playlistIndex],
  );

  // Set up the player once, against a stable mount point.
  useEffect(() => {
    let cancelled = false;
    const myToken = ++readyTokenRef.current;

    loadYouTubeIframeAPI().then(() => {
      if (cancelled || myToken !== readyTokenRef.current) return;
      const firstTrack = playlists[0]?.tracks[0];
      if (!firstTrack) return;

      playerRef.current = new window.YT.Player(IFRAME_TARGET_ID, {
        videoId: firstTrack.videoId,
        width: "100%",
        height: "100%",
        playerVars: {
          autoplay: 0,
          controls: 1,
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
        },
        events: {
          onReady: () => {
            setDuration(firstTrack.duration);
          },
          onStateChange: (event) => {
            const { data } = event;
            if (data === YT.PlayerState.PLAYING) {
              setStatus("playing");
              const d = playerRef.current?.getDuration();
              if (d) setDuration(d);
              startPolling();
            } else if (data === YT.PlayerState.PAUSED) {
              setStatus("paused");
              stopPolling();
            } else if (data === YT.PlayerState.BUFFERING) {
              setStatus("buffering");
            } else if (data === YT.PlayerState.ENDED) {
              stopPolling();
              setElapsed(0);
              setTrackIndex((prevIndex) => {
                const list = playlists[playlistIndexRef.current];
                if (!list) return prevIndex;
                const nextIndex = (prevIndex + 1) % list.tracks.length;
                const nextTrack = list.tracks[nextIndex];
                setDuration(nextTrack.duration);
                playerRef.current?.loadVideoById(nextTrack.videoId);
                return nextIndex;
              });
            }
          },
          onError: (event) => {
            // Video pulled, embedding disabled after ship, region-locked,
            // etc. Skip forward automatically and log it — never get
            // stuck on a dead track.
            const failedTrack =
              playlists[playlistIndexRef.current]?.tracks[trackIndexRef.current];
            trackAnalyticsEvent("youtube_playback_error", {
              code: event.data,
              videoId: failedTrack?.videoId ?? "unknown",
            });
            setTrackIndex((prevIndex) => {
              const list = playlists[playlistIndexRef.current];
              if (!list) return prevIndex;
              const nextIndex = (prevIndex + 1) % list.tracks.length;
              const nextTrack = list.tracks[nextIndex];
              setDuration(nextTrack.duration);
              playerRef.current?.loadVideoById(nextTrack.videoId);
              return nextIndex;
            });
          },
        },
      });
    });

    return () => {
      cancelled = true;
      stopPolling();
      playerRef.current?.destroy();
      playerRef.current = null;
    };
    // Intentionally run once: the player is created against a fixed DOM
    // node and re-targeted via loadVideoById/cueVideoById afterwards.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const togglePlay = useCallback(() => {
    const player = playerRef.current;
    if (!player) return;
    if (status === "playing") {
      player.pauseVideo();
    } else {
      player.playVideo();
    }
  }, [status]);

  const next = useCallback(() => {
    goToTrack(trackIndex + 1, { autoplay: status === "playing" });
  }, [goToTrack, trackIndex, status]);

  const prev = useCallback(() => {
    goToTrack(trackIndex - 1, { autoplay: status === "playing" });
  }, [goToTrack, trackIndex, status]);

  const seekToFraction = useCallback(
    (fraction: number) => {
      const player = playerRef.current;
      if (!player || !duration) return;
      const clamped = Math.min(1, Math.max(0, fraction));
      const target = clamped * duration;
      player.seekTo(target, true);
      setElapsed(target);
    },
    [duration],
  );

  const switchPlaylist = useCallback(
    (nextPlaylistIndex: number) => {
      if (nextPlaylistIndex === playlistIndex) return;
      const wasPlaying = status === "playing";
      setPlaylistIndex(nextPlaylistIndex);
      setTrackIndex(0);
      setElapsed(0);
      const nextTrack = playlists[nextPlaylistIndex]?.tracks[0];
      if (!nextTrack) return;
      setDuration(nextTrack.duration);
      const player = playerRef.current;
      if (player) {
        if (wasPlaying) {
          player.loadVideoById(nextTrack.videoId);
        } else {
          player.cueVideoById(nextTrack.videoId);
        }
      }
    },
    [playlistIndex, status],
  );

  return {
    playlists,
    playlist,
    playlistIndex,
    currentTrack,
    status,
    elapsed,
    duration,
    mountId: IFRAME_TARGET_ID,
    togglePlay,
    next,
    prev,
    seekToFraction,
    switchPlaylist,
  };
}
