Drop your two background images here:

- `scene-wide.png` — landscape, used by default and on desktop/landscape viewports
- `scene-tall.png` — portrait, separately composed (not a crop of the wide one), used when `@media (orientation: portrait)` matches

Until both files exist, the page falls back to a solid night-blue background
(`--color-night-deep` in `app/globals.css`) so the layout still renders correctly.
