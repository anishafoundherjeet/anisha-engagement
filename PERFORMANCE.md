# Performance and release validation

Measured 6 December 2026. This report describes the optimized local release;
the live GitHub Pages site changes when this project is uploaded and deployed.

## Size

- Previous deployment: 12,460,287 bytes.
- Optimized deployment: 4,801,576 bytes.
- Reduction: 61.5%.

## Simulated mobile loading

Chromium with an iPhone 13 viewport, fresh browser contexts, cache disabled,
100 ms latency and 200,000 bytes/second download throughput (about 1.6 Mbps).
Both versions were served locally with the same network settings. These are
single-run comparisons, not production guarantees or physical-device tests.

| Check | Before | Optimized |
| --- | ---: | ---: |
| Opening seal loaded and envelope ready | 16.7 s | 4.0 s |
| Main background and Ganesh image loaded | 27.6 s | 7.3 s |
| Resource bytes observed before opening | 5,017,690 | 1,133,817 |

Image readiness is measured separately from tapping the envelope or completing
animations. Resource totals are measured at that point, not the full page size.
Music is no longer requested before the visitor opens the invitation.

## Changes

- High-quality WebP artwork, with transparent edges preserved; Ganesh resized to
  640 pixels wide. The original PNG seal remains for social previews.
- Full 135-second stereo soundtrack encoded as 160 kbps AAC, loaded on opening.
- Same typefaces, served as local Latin WOFF2 files with their OFL licenses.
- Opening seal displays without waiting for all fonts.
- Removed unused images, superseded media and unused event CSS/calendar files.
- Build includes referenced assets and font licenses only, preventing old files
  left in a repository from entering the deployment.

## Validation

- Mobile and desktop layouts checked at 320, 390 and 1440 pixels wide.
- Opening interaction, animated garden and music playback/pause/resume checked.
- Ganesh placement, event separation and compact closing contacts preserved.
- Calendar buttons and downloads, local images, phone links and console errors checked.
- No Google Fonts requests and no audio request before the opening tap.
- Each ZIP is integrity-checked and compared byte-for-byte with the source files.
- Each extracted project builds independently; its output matches the supplied
  dist folder, all local HTML/CSS asset links resolve, and obsolete assets are excluded.

See README.md for local running and separate deployment instructions.
