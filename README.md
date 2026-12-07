# LITHIC / 01

[Live site](https://lithic-01.vercel.app/)

An original, fictional manual lens design study. An eight-section editorial site with a reversible macro film, an exploded WebGL model, and an animated iris.

- Next.js, React, Three.js, and GSAP ScrollTrigger.
- No checkout, remote runtime media, user data, or API keys.
- The 8-second film is a local procedural render. Gemini's video tool returned an error and did not produce the deployed film.
- The 50 mm lens is a concept. The numbers on the plate are not a manufacturing prescription or tested specifications.

Run `npm ci && npm run dev`. Run `npm run build` to generate the static production export. To regenerate the film and poster, use `bash scripts/render-film.sh` with g++, OpenMP, and ffmpeg.

See [the design plan](design-plan.md) for section and motion intent.

### Gemini motion revision
The deployed edit uses Sohail's generated Gemini clip, re-encoded for silent web playback and scroll seeking. The visible Gemini mark is preserved. The original procedural film and renderer remain in source as provenance, but are not used by the route. GSAP owns scene choreography and Motion for React owns navigation, chapter indicators and link feedback.

### Studio edition reference audit

[20 product sites](audit-products.md) · [10 Awwwards-recognized experiences](audit-awwwards.md)

The Studio edition uses its own warm-paper editorial layout, source-credited film still and scrubbable video, an original simplified optical diagram, and a separate 3D cutaway. Audits distinguish live interactions from page structure and case-study evidence. No reference site's assets were reused.

### ASCII edition
The artwork is rendered with printable ASCII characters. The first Gemini frame is provided as a no-JavaScript text plate (`node scripts/ascii-poster.mjs`, needs ffmpeg). In the reel, GSAP selects a frame of the same approved ten-second source clip. The renderer samples it on an 80 × 24 grid and displays the resulting characters only; it does not show the source video itself. The light path, cutaway, iris and texture plates are original character graphics. Motion still drives chapter strokes and sticky navigation.

### Read-only ASCII edition
The landing page now reads like an optical terminal printout. The masthead, headings, copy, labels, diagrams, film and footer are built from printable ASCII. Headings have real accessible names. There are no links, buttons, forms, or video controls on the page. Ordinary scrolling is the only input. The Gemini clip remains the source for the live character reel; the cutaway, iris and light path change character by character.

### Gallery edition (current)
The current landing page replaces the read-only ASCII experiment with the original Gemini footage, rounded content cards, native anchor actions, a vertical optical sequence, and a horizontal material gallery. GSAP handles the slow section reveals and scroll-scrubbed film; Motion handles navigation and button feedback.

Three independently authored adaptations are documented in the [design plan](design-plan.md): 21st's shared active pill, Aceternity's pointer-tracked card spotlight, and Magic UI's perimeter beam. No registry installers, remote UI-library assets, or third-party component source are required.
