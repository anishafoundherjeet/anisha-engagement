# Anisha & Harjeet — Shagan Ceremony

Standalone static invitation for 15 January 2027, with all fonts, artwork,
music and calendar downloads hosted locally. No runtime packages or backend.

## Run and build

Install Node.js with npm. In this folder run `npm start`, then visit
http://127.0.0.1:5173. No `npm install` is needed. Press Ctrl+C to stop.

To run the second invitation on port 5174 on macOS, Windows or Linux:

```sh
node -e "process.env.PORT='5174'; require('./scripts/serve.cjs')"
```

Run `npm run build` to recreate `dist/`. Run `npm run preview` to serve that build.

## Deploy independently

Upload this project's contents to its own GitHub repository, including
`.github/workflows/pages.yml`. Set GitHub Pages to use GitHub Actions.
The workflow builds and publishes this invitation. You can also publish just
the contents of `dist/` with a static host.

Replace the previous source files with these updated files. The build publishes
only assets referenced by HTML, CSS or JavaScript, plus font licenses, so obsolete
files left in a repository will not enter `dist/`. Keep asset references literal
in those source files so the dependency-free build can find them.

The build accepts `SITE_URL` as the final HTTPS URL for absolute social-preview
image links. The GitHub Pages workflow sets this automatically. The existing PNG
A&H social-preview seal is retained for messaging clients.

## Invitation details

Shagan: 15 January 2027, 6:30 PM onwards, The Ritz, 2nd floor, Moti Nagar.

Anisha remains first; mothers' names precede fathers'. The opening uses Ganesh
artwork and the closing has Anil Goel (Father) and Ankit Goel (Brother) with
click-to-call phone numbers. Directions use direct Google Maps URLs. Calendar
events and the countdown use IST and are specific to this invitation.

## Performance changes — December 2026

- Existing artwork encoded as high-quality WebP (quality 94, alpha quality 100).
  Only Ganesh was resized, to 640 pixels wide, still above the size needed for
  its 140-pixel display on high-density phones. Other images retain their size.
- The full 135-second stereo music track uses 160 kbps AAC in M4A instead of
  320 kbps MP3. Music begins on the envelope tap; it does not preload on arrival.
- Original typefaces use local Latin WOFF2 files; redistribution licenses ship in
  `assets/fonts/`. No Google Fonts stylesheet or third-party font requests.
- The image-based opening seal no longer waits for web fonts.
- Removed unused couple artwork, old image/audio copies, obsolete event styles,
  and unused calendar files. The engagement card also omits wedding timeline and
  Gurudwara styling. Artwork fallbacks, music controls and garden animation stay.
- Browser asset cache versions have been updated.

The files in `assets/` are production assets. Edit `index.html` for wording,
`css/style.css` for appearance, and `js/main.js` plus the corresponding `.ics`
files for dates and calendar details. Rebuild after each change.

See `PERFORMANCE.md` for the measured size and validation results.
