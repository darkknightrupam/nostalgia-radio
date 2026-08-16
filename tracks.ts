export type Track = {
  id: string;
  title: string;
  artist: string;
  film: string;
  year: number;
  duration: number; // seconds, shown before the player has metadata
  videoId: string;
};

export type Playlist = {
  id: string;
  name: string;
  tracks: Track[];
};

/**
 * PLACEHOLDER DATA ONLY.
 *
 * Per the brief: never add a real song here without the rights to use
 * it, or unless it streams from the rights holder's own YouTube upload
 * with embedding enabled. Nothing below is a real, cleared track —
 * every videoId is a dummy string so the app fails loudly (via
 * onError) instead of silently playing something unlicensed.
 *
 * Adding a real, cleared song is meant to be a one-line change: copy a
 * row, fill in the real id/title/artist/film/year/duration/videoId.
 */
export const playlists: Playlist[] = [
  {
    id: "late-night",
    name: "Late Night Rewind",
    tracks: [
      {
        id: "ln-1",
        title: "Replace with track title",
        artist: "Replace with artist",
        film: "Replace with film",
        year: 1978,
        duration: 245,
        videoId: "REPLACE_WITH_LICENSED_VIDEO_ID_1",
      },
      {
        id: "ln-2",
        title: "Replace with track title",
        artist: "Replace with artist",
        film: "Replace with film",
        year: 1982,
        duration: 268,
        videoId: "REPLACE_WITH_LICENSED_VIDEO_ID_2",
      },
      {
        id: "ln-3",
        title: "Replace with track title",
        artist: "Replace with artist",
        film: "Replace with film",
        year: 1975,
        duration: 231,
        videoId: "REPLACE_WITH_LICENSED_VIDEO_ID_3",
      },
    ],
  },
  {
    id: "rainy-day",
    name: "Rainy Day Adda",
    tracks: [
      {
        id: "rd-1",
        title: "Replace with track title",
        artist: "Replace with artist",
        film: "Replace with film",
        year: 1969,
        duration: 219,
        videoId: "REPLACE_WITH_LICENSED_VIDEO_ID_4",
      },
      {
        id: "rd-2",
        title: "Replace with track title",
        artist: "Replace with artist",
        film: "Replace with film",
        year: 1991,
        duration: 256,
        videoId: "REPLACE_WITH_LICENSED_VIDEO_ID_5",
      },
    ],
  },
  {
    id: "golden-era",
    name: "Golden Era",
    tracks: [
      {
        id: "ge-1",
        title: "Replace with track title",
        artist: "Replace with artist",
        film: "Replace with film",
        year: 1963,
        duration: 203,
        videoId: "REPLACE_WITH_LICENSED_VIDEO_ID_6",
      },
      {
        id: "ge-2",
        title: "Replace with track title",
        artist: "Replace with artist",
        film: "Replace with film",
        year: 1987,
        duration: 274,
        videoId: "REPLACE_WITH_LICENSED_VIDEO_ID_7",
      },
      {
        id: "ge-3",
        title: "Replace with track title",
        artist: "Replace with artist",
        film: "Replace with film",
        year: 1970,
        duration: 240,
        videoId: "REPLACE_WITH_LICENSED_VIDEO_ID_8",
      },
    ],
  },
];
