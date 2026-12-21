# Savio Mohan — The Series

This local adaptation uses [Sushmita Dasari’s Portfolio Series](https://github.com/Sushmitadasari/Portfolio_series) at commit d2dcf73ad8137e2da9189724de24e9982e2e15ca. The source repository did not include a license file at that commit. Confirm reuse terms with the author before public distribution.

## Run locally

Use Node.js 22 or later. Run npm ci, then npm run dev. The configured base path is /Portfolio/. Run npm run build to check TypeScript and produce dist, followed by npm run preview for a production preview.

The opening sequence supports Enter or Escape to skip. Select a viewer to personalize the section order. The profile menu lets you switch again and the footer replays the opening. The intro reel supports Space, arrow keys and Escape.

## Content

The main content lives in src/data/portfolio.ts. The profile, résumé and project descriptions are based on [Savio’s portfolio](https://github.com/SavioMohan1/Portfolio), résumé and public project repositories. The original headshot is clipped in the browser. The résumé links to Savio’s updated Google Drive PDF. The experience, skill and credential details are in src/data/stories.ts and src/data/learning.ts. Font files are bundled locally. No services or secrets are required.

## Checks

After building, run npm test for the Chrome interaction tests. Run node inspect.mjs to capture the opening, profile selector and default home at three widths. Tests use locally installed Chrome and temporary preview servers on ports 4185 and 4186.


## Purple edition

The fixed background in src/universe uses the previous Orbit renderer. The planet stays at viewport center, with 12% opacity on the scene. Its surface rotation is 0.24 radians per second. Reduced motion renders a still, and the CSS planet is the fallback when WebGL2 is unavailable.

The 12 original AI illustrations in public/assets/covers.png are a single sheet. src/components/Cover.tsx maps each decorative illustration to its card using an SVG viewport. They are conceptual artwork. The portrait is Savio’s original photograph.

Run node visual-test.mjs after the build to test the opening credit, background position, animation and reduced motion, and illustrated sections. The script uses a temporary Chrome instance with SwiftShader enabled for testing on port 4187.

Run node detail-test.mjs to check detail sheets, keyboard dismissal, skill toggles, social links and closing layout at three widths on port 4189.

## Publishing

The main branch checks the production build. GitHub Pages publishes from the root of gh-pages. After testing, copy the contents of dist to that branch and update 404.html from index.html. Keep .nojekyll and any legacy public links.
