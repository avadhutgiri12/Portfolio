# "A Room Full Of Ideas" Three.js Redesign — Implementation Plan

**Goal:** Replace the entire portfolio website UI with a single interactive 3D bedroom studio built in procedural Three.js matching the uploaded 72-second reference video (`Video-40821.mp4`), with all secondary routes redirecting directly to their corresponding room station.

**Architecture:** Plain Three.js (`three ^0.187.0`) scene controller (`lib/three/roomScene.ts`) + procedural `<canvas>` textures (`lib/three/roomTextures.ts`) driving a 7-station scroll/click camera rail, wireframe-to-lit boot sequence, interactive floor lamp lighting toggle, raycasted hover/click targets, and ref-projected hotspot pills. Crisp React overlays (`components/room/*`) render the CRT Monitor OS (folders, 3D carousel, case studies, services & pricing), Wall posters/timeline/photo lightbox, Notice board sticky notes + Free Notes PDFs, 5-chapter page-flipping "About me" book, wax-sealed Desk Letters, printable Résumé/CV modal, and playable 2D pixel village (`Link Quest`).

**Tech Stack:** Next.js 16.3.6 (App Router), React 19.2.8, TypeScript (strict), Tailwind CSS v4, Three.js 0.187.0, lucide-react.

**Spec:** `docs/superpowers/specs/2027-01-02-threejs-room-redesign-design.md`

## Tasks

1. **Content & Plan** (`data/roomContent.ts`) — Centralize all room copy strictly grounded in existing `data/*` files: 7 station configs, 3 Monitor OS folders (`Case Studies`, `Shipped & Labs`, `Services & Hire`), `LIMITS.` poster, polaroid captions, journey timeline, 4 sticky notes, 5-chapter "About me" book, 5 wax-sealed desk cards, and `Link Quest` house map.
2. **Procedural Textures** (`lib/three/roomTextures.ts`) — Generate crisp offscreen `<canvas>` textures for wood floor planks, starry circular rug, panoramic night sky/moon/city skyline, `MY JOURNEY SO FAR` timeline poster, `LIMITS.` poster, polaroid photo strip, notice board cork + 4 sticky notes, bookshelf colorful spines + glowing `"About me"` spine, desk blueprint cutting mat, wax-sealed envelopes, CRT stickers & screen OS preview glow, and handheld `PIXEL-LINK` preview screen.
3. **3D Room Engine** (`lib/three/roomScene.ts`) — Build the entire cozy room geometry (walls, wainscoting, beams, rounded panoramic window, drifting clouds, twinkling string lights, Saturn neon sign + stars, bookshelf with books/robot/camera/rocket/hanging ivy, toggleable floor lamp, pouf ottoman, desk with CRT monitor/keyboard/mouse/water bottle/plants/envelopes/handheld stand/avatar, notice board), wireframe boot overlay pass that sweeps smoothly into the lit room, 7-station spline/interpolated camera rig with parallax, raycast interaction, and direct DOM-transform hotspot projection callback.
4. **Interactive Overlays** (`components/room/*`):
   - `MonitorOverlay.tsx` — Pastel CRT OS desktop, live IST clock, 3 folders, horizontal 3D card carousel, full Case Study detail view, Services & Pricing view.
   - `WallOverlays.tsx` — `LIMITS.` poster modal, Polaroid photo lightbox, `MY JOURNEY SO FAR` fullscreen timeline.
   - `NoticeOverlay.tsx` — Zoomed sticky note deck + button to open Free Notes drawer.
   - `NotesDrawer.tsx` — Downloadable PDFs & Chrome extension from `data/notesData.ts`.
   - `StoryBookOverlay.tsx` — Realistic 5-chapter page-flipping hardcover book with TOC & flip animation.
   - `LettersOverlay.tsx` — Cream wax-sealed card deck (`1 OF 5`..`5 OF 5`).
   - `LinkQuestConsole.tsx` — Retro cream `PIXEL-LINK` console + left glass instructions/links + playable 2D RPG pixel village (`Link Quest`) with Web Audio blip sound toggle, keyboard & touch D-pad.
   - `ResumeOverlay.tsx` — Printable in-room CV modal populated from `data/site.ts`.
   - `RoomChrome.tsx` — Wireframe boot subtitle, Hero typography (Figma selection box, role tags, pitch, `SCROLL TO EXPLORE`), top-right `Résumé / CV` pill, right-side 7-stop vertical scroll rail, station info card, and floating hotspot pills.
   - `RoomExperience.tsx` — Orchestrates canvas, wheel/touch/keyboard/rail navigation, lamp toggle, deep-link `?station=` / `?project=` / `?folder=` / `?open=` query params, and active overlay lock.
5. **Routes, Styling & Cleanup**:
   - `app/layout.tsx` — Add `Newsreader` Google Font (`--font-serif`) for warm book/letter typography.
   - `app/room.css` — Focused stylesheet for the 3D room viewport, wireframe boot, hero selection box, overlays, 3D book flip, CRT OS, pixel console, and `@media print` CV rules.
   - `app/(site)/layout.tsx` & `app/(site)/page.tsx` — Clean full-viewport shell rendering `<RoomExperience />` inside `<Suspense>`.
   - `next.config.ts`, `app/(site)/work/[slug]/page.tsx`, `app/sitemap.ts` — Redirect all secondary routes cleanly into `/?station=...` (`permanent: false`) and streamline sitemap to `/`.
6. **Verification** — `npx tsc --noEmit`, `npm run lint`, `npm run build`, then start the dev server and visually verify all 7 stations, lamp toggle, CRT OS, Flipbook, Link Quest gameplay, mobile responsiveness, and console cleanliness in the browser.
