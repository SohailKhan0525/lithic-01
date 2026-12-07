# Verification
- Local `npm run build`: Next.js production compile and static export.
- The linked Vercel production deployment reached READY and served the page at https://lithic-01.vercel.app/.
- Cloud Chrome at width 1363 CSS px: eight semantic content sections, document width 1348 px, visual hero inspected. Activated the study link and scrubbed forward and backward in the film section. The actual HTML video playhead moved from 0 to 5.94 seconds and back to 3.34 seconds, with the displayed frame tracking 001 → 144 → 081. Video readiness was 4 and duration was 8 seconds.
- The cloud browser reported WebGL disabled, so it displayed the no-WebGL artwork. Native GPU rendering and a physical phone have not been verified in that browser. Responsive layouts and code-drawn no-WebGL alternatives are included.
- MP4: 800×450, 24 fps, 192 frames, 8 seconds, no audio, approximately 205 KB. Original procedural render; the Gemini generation did not provide an asset.

## Gemini motion update
- Production build passed locally; Chromium exercised 1366px, 390px and 320px viewports.
- The real Gemini clip displayed frames 042 → 190 → 077 → 240 during forward, reverse and end seeks. Actual presented frame updated the counter.
- Eight sections rendered, film chapter stroke and sticky navbar progress updated, and footer back-to-top returned to the document start. No horizontal overflow at the tested widths.
- Both WebGL canvases mounted in software-rendered Chromium. These checks did not use a physical phone or hardware GPU.

## Studio edition checks
- Next.js production build succeeded locally. Desktop and narrow layouts were tested in Chromium at 1440, 390, and 320 CSS px. All eight chapters were present and no horizontal overflow was found.
- Confirmed the Gemini poster loaded, the Motion-powered navigation progress varied, the film went forward and backward with scrolling, the final displayed frame reached 240, and the footer link returned to the top.
- The browser executed the authored Three.js cutaway on a software renderer; this was not a physical-device test.

## ASCII edition
- Production build passed. Chromium tests at 1440, 390 and 320 CSS px confirmed no horizontal overflow, an 80 × 24 printable ASCII hero plate, eight sections, no rendered raster image or canvas in the main content, and a working back-to-top link.
- Tests checked the artwork text itself changed while going forward, backward and to the end of the same Gemini clip. The final ASCII frame reached 240 at all three widths.
- Scrolled through the light path, anatomy and iris and verified their character grids changed at each sample. These checks did not use a physical phone.

## Read-only ASCII edition
- Production build passed and browser checks passed at 1440, 768, 390 and 320 CSS px. Each page presented eight sections, eight actual character-art titles, and no horizontal overflow. Every visible text character was printable ASCII or layout whitespace.
- Confirmed zero buttons, links, forms, custom focus targets or video controls. No visible image, SVG or canvas is used in the main content.
- Confirmed the glyphs in the Gemini reel changed in both scroll directions and all widths reached the final frame, 240. The hero resolved from partial to full ASCII; focal rays, cutaway and iris changed their actual text with scroll.

## Gallery edition
- Production build passed. Checked eight sections, no ASCII elements, rounded links and cards, the actual portrait asset, no horizontal page overflow at 1440, 768, 390 and 320 CSS px, and forward/reverse seeking through frame 240.
- Verified keyboard activation of the film link, native horizontal scroll of the material cards, and the field-notes download. A separate desktop browser check exercised the shared nav pill, pointer-driven spotlight and finite border sweep. These checks used Chromium, not a physical phone.

### Grid and optical plate pass
With WebGL disabled deliberately, the original inline SVG cutaway rendered all four optics, moved as the page scrolled, and reported the exploded state. The outline-free card surfaces and same 240-frame two-way film were rechecked at 1440, 768, 390 and 320 CSS px without page overflow. No ASCII assets returned and the Gemini source was not regraded.

### Header and copy revision
- Production build and browser checks passed at 1440, 768, 390 and 320 CSS px. The header has three chapter anchors, no progress element, no overlap, and no viewport overflow. Keyboard activation of Film and navigation to Field notes set the correct current chapter.
- Verified the rewritten hero and visible lens still; the untouched Gemini source still scrubs forward and backward to frame 240. Only the film scene retains a frame track.
