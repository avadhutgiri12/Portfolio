# Design Spec — "A Room Full Of Ideas" Full Three.js Redesign

**Date:** 2027-01-02
**Branch:** `redesign/threejs-room` (branched from `main` at `b3e18ea`)
**Reference:** Uploaded 72s video (`Video-40821.mp4`, 720×1280 @ 30fps)

## Intent & Why

Replace the entire portfolio website UI with a single immersive, scroll-and-click-driven 3D room built in Three.js, matching the look, mood, pacing, and interactive stations of the reference video (*"A Room Full Of Ideas"*). Every section of the portfolio (Projects, Case Studies, Journey/Academics, Goals/Notes, About Me, Highlights/Notes, and Socials/Contact) lives strictly inside the 3D room as interactive physical props and glass/paper overlays — no separate detached site pages.

## Goals

- Reconstruct the reference video's **7 stations** in pure procedural Three.js (`three ^0.187.0` already installed) with smooth scroll-scrubbed + clickable camera choreography:
  1. **Wireframe Boot Loader** — Dark navy/indigo blueprint room draws in glowing white/blue wireframe edges with caption *"Just a second... Let me get settled"*, then fades/lights smoothly into the fully lit room.
  2. **Hero Room Overview** — Cozy twilight purple/cobalt bedroom studio: rounded panoramic window with twinkling warm string lights, full moon, drifting clouds & glowing city skyline; glowing Saturn neon sign on left wall; warm floor lamp & stuffed wooden bookshelf on left; wooden desk with chunky pastel-pink CRT monitor, keyboard, mouse mat, desk lamp, water bottle, seated developer avatar wearing headphones; potted plants on right; circular starry rug on warm wood floor. Overlay shows `HELLO, I'M`, Figma-style selection box around **Avadhut Giri**, pill role tags (`ML ENGINEER`, `FULL-STACK`, `AI + WEB`), 2-line pitch with highlighted chips, and `SCROLL TO EXPLORE ↓`. Persistent chrome: top-right white pill CTA (`Download résumé` → opens résumé/CV action or Contact/Notes modal — see Calls below) and right-side 7-stop vertical scroll progress rail.
  3. **CRT Monitor — Projects OS** — Camera zooms into the chunky pastel-pink CRT bezel decorated with sticky notes and star stickers. Inside the display lives an interactive pastel gradient desktop (`Avadhut Giri` + live local IST clock) with **2 folders**: `Case Studies` (CareSight AI, HomeWorth, LibraryHub — 3 projects) and `Shipped & Labs` (HireCraft, Addy Clips, Free Notes PDFs — 3+ items). Clicking a folder opens a horizontal 3D-feeling card carousel with tabbed switcher, screenshots (`/images/fall-detection.jpeg`, `/images/house-price-prediction.jpeg`, `/images/libraryhub-dashboard.png`, `/images/hirecraft.webp`), project summary, live/repo links, and an in-room Case Study detail drawer (full pipeline steps, metrics, fixes, and tools from `data/site.ts`).
  4. **Wall Journey & Posters** — Camera frames the purple wall under the glowing Saturn neon:
     - **`LIMITS.`** framed poster (click to inspect full screen).
     - **Polaroid photo strip** (click to open lightbox carousel using `/about-img.webp`, `/images/aboutIMG1.webp`, `/images/aboutIMG2.jpg`, Previous/Next/Exit).
     - **`MY JOURNEY SO FAR`** pinned cream timeline poster (click to open full-screen readable timeline: 2020–2021 Secondary, 2021–2023 Higher Secondary, 2023–2027 CS Degree, 2025 IIT Guwahati & TEDx Tech Head, 2025–2026 Shipped Products & 1st Prize TechNova 2026).
  5. **Notice Board — Sticky Notes** — Camera pans to a wall frame holding **4 colorful sticky notes** (amber, mint green, coral pink, lavender): *On a Mission*, *Building*, *Free Notes / Resources* (links to the in-room Free PDF Notes list from `data/notesData.ts`), and *On the Bucket List*. Clicking any note opens a zoomed readable sticky card with Previous/Next/Exit controls.
  6. **Bookshelf & Floor Lamp — "About Me" Flipbook** — Camera frames the wooden bookshelf beside the warm floor lamp. Clicking the **`Switch off` / `Switch on`** lamp pill toggles the Three.js floor lamp point/spot light + lampshade emissive glow (and updates room lighting mood!). One glowing cream spine on the shelf (*"Open my story — This one is about me."*) opens a realistic **hardcover page-flipping book** with 5 chapters (`01 Where It Started`, `02 How I Work`, `03 Building & ML`, `04 Outside Work`, `05 What's Next?`), table of contents, Previous/Next flip transitions, and Close.
  7. **Desk Letters & `PIXEL-LINK` Handheld ("Find me online")** —
     - First stop on the desk mat: wax-sealed envelopes (`Click to read`) opening a crisp cream card deck (*Letter 1..5 of 5* — highlights, awards, milestones & services overview, since no external testimonials exist yet).
     - Final stop: retro cream handheld console (`PIXEL-LINK`) beside the monitor. Left frosted glass panel: *"Find me online"*, 3-step controls (`START GAME` / Enter, arrow keys / WASD, walk up to a house and press `OPEN`), plus direct clickable links (GitHub, LinkedIn, Instagram, X, YouTube, Email). Right side: an **actually playable 2D pixel-art RPG village canvas (`Link Quest`)** styled like the video (waterfront, grassy path, trees, 6 pixel houses for GitHub, LinkedIn, Instagram, X, YouTube, Contact/Email, animated sprite, retro top status bar, sound toggle/score/visited counter, on-screen D-pad & A/B buttons for mobile/mouse).
- **Replace the entire site UI (Option B):**
  - Remove/retire the old scrolling sections from `/` and redirect `/work`, `/work/[slug]`, `/services`, `/hire`, `/notes`, `/academics`, `/contact`, `/business`, `/business/pricing`, and `/business/services` to `/` with a `?station=` / `?project=` query param so every URL opens the corresponding room view/overlay directly.
  - Keep `public/notes/*.pdf`, `public/notes/techie-addy-newtab.zip`, `public/images/*`, `app/api/github/route.ts`, `robots.ts`, and `data/*` intact.
  - Update `app/sitemap.ts` to list `/` (since secondary routes redirect into the room).
  - Exact redirect mapping (using temporary `307` redirects via `permanent: false` so routes can evolve safely without browser cache lock-in):
    - `/work` → `/?station=monitor`
    - `/work/[slug]` → `/?station=monitor&project=[slug]` (handled in `app/(site)/work/[slug]/page.tsx`)
    - `/academics` → `/?station=wall`
    - `/notes`, `/business/notes` → `/?station=notice&open=notes`
    - `/services`, `/hire`, `/business`, `/business/services`, `/business/pricing` → `/?station=monitor&folder=services`
    - `/contact` → `/?station=console`
- **Responsive & Accessible:**
  - Works cleanly on desktop (1280×720 / 1440×900) and mobile viewports (camera FOV/distance adapts by aspect ratio).
  - Respects `prefers-reduced-motion` (skips wireframe boot animation delay and reduces camera sway).
  - Full keyboard support (`ArrowUp`/`ArrowDown` or scroll for stations, `Escape` closes any open modal/overlay, `ArrowLeft`/`ArrowRight` cycles carousels/chapters/letters/notes, `WASD`/Arrows inside Link Quest).
  - Keep clean WebGL disposal and `dpr` capped at `<= 1.75` for smooth 60fps.

## Non-Goals

- No external `.glb` / `.gltf` 3D model downloads, no paid asset packs, no R3F (`@react-three/fiber`) dependency — keep plain `three` matching `lib/three/` conventions.
- No fake third-party testimonials or invented credentials — only real facts from `data/site.ts`, `data/portfolio.ts`, `data/serviceData.ts`, `data/notesData.ts`, and `data/pricing.ts`.
- No broken links when existing sub-routes are visited — all redirect into the 3D room.

## Approaches Considered

1. **Pure Procedural Three.js + React Overlays (Chosen)** — Build the entire cozy room geometry, dynamic canvas textures (poster artwork, book covers, starry rug, city window backdrop, CRT frame stickers, desk mat grid, envelopes), lighting, wireframe boot pass, and camera rig directly in `lib/three/roomScene.ts`, paired with crisp React overlay components in `components/room/` for the OS desktop, flipbook, timelines, notes, letters, photo lightbox, and playable pixel `Link Quest` canvas. *Pros:* zero new npm deps, exact visual control matching the video, instant load, crisp text readability inside overlays, works seamlessly with Next.js 16 & React 19. *Cons:* substantial procedural geometry craftsmanship required to look rich and cozy.
2. **External `.glb` Room + Blender Export** — *Rejected:* no `.glb` exists in the repo, downloading third-party assets risks licensing/broken looks, and doesn't allow matching the exact layout/text of the video cleanly.
3. **HTML/CSS Pseudo-3D Diorama** — *Rejected:* the user explicitly asked to redesign the UI totally in Three.js matching the video.

## Architecture & File Layout

- `data/roomContent.ts` — Centralized room-specific copy (chapters, sticky notes, letters, journey timeline, `LIMITS.` poster text, photo strip captions, and `Link Quest` village house map) grounded strictly in existing repo data.
- `lib/three/roomTextures.ts` — Procedural `<canvas>` textures (wood planks, starry circular rug, panoramic night sky/moon/clouds/city skyline, `MY JOURNEY SO FAR` poster, `LIMITS.` poster, polaroid strip, 4 sticky notes, colorful bookshelf spines + `"About me"` spine, desk blueprint cutting mat, wax-sealed envelope, glowing CRT stickers/notes, window string lights).
- `lib/three/roomScene.ts` — Full procedural Three.js scene controller:
  - Builds room shell (floor, wainscoting lower wall, purple upper walls, ceiling beam, panoramic rounded window frame with exterior night sky/city/moon plane & animated drifting clouds, twinkling string lights, Saturn neon tube sign + wall stars).
  - Builds furniture & props: wooden bookshelf packed with varied books + toy robot + mini camera + hanging ivy + rocket; standing floor lamp with interactive emissive shade + toggleable warm light; pouf ottoman; desk with legs/drawers, blueprint cutting mat, retro pink/peach CRT monitor bezel + live screen backing mesh, keyboard, mouse + cord, water bottle, potted plants (floor monstera + shelf succulents), desk envelopes with wax seal, `PIXEL-LINK` handheld stand, seated stylized developer avatar (head, headphones, hoodie, torso, gentle breathing/typing sway), notice board with 4 pinned sticky notes.
  - Wireframe boot pass: renders edge/wireframe overlay clones of the room geometry in crisp glowing blue/white lines that sweep/fade out into the lit room while subtitle plays.
  - Smooth camera rail across 7 stations (`HERO`, `MONITOR`, `WALL`, `NOTICE`, `BOOKSHELF`, `LETTERS`, `CONSOLE`) driven by continuous normalized scroll/wheel/rail progress `0..1`, subtle mouse parallax, plus instant jump-to-station and focused close-up states when a station overlay is open.
  - Raycast hover detection + 3D-to-2D projected hotspot anchor coordinates pushed to React via callback (minimal React re-renders!) so floating glass pills like `"Click to read"`, `"Switch off"`, `"Open my story"` track the actual 3D objects smoothly.
- `components/room/RoomExperience.tsx` — Top-level client component orchestrating canvas lifecycle, scroll progress (`0..1`), wheel/keyboard/touch station navigation, lamp toggle state, `?station=` / `?project=` deep-linking, and active overlay state.
- `components/room/RoomChrome.tsx` — Persistent top-right pill button, right-side 7-stop vertical rail, hero typography overlay (selection box + Figma role tags + pitch + `SCROLL TO EXPLORE`), wireframe boot caption, and projected 3D hotspot pills.
- `components/room/MonitorOverlay.tsx` — Interactive CRT desktop OS (folders: `Case Studies`, `Shipped & Labs`, `Free Notes`, `Services`), live IST clock, tabbed 3D horizontal card carousel, and full Case Study detail view (pipeline steps, metrics, fixes, tools, live/repo links).
- `components/room/WallOverlays.tsx` — Fullscreen `LIMITS.` poster viewer, Polaroid photo lightbox (`about-img.webp`, `aboutIMG1.webp`, `aboutIMG2.jpg`), and `MY JOURNEY SO FAR` full timeline poster viewer.
- `components/room/NoticeOverlay.tsx` — Zoomed sticky-note reader (4 notes + in-room Free Notes PDF drawer access).
- `components/room/StoryBookOverlay.tsx` — 5-chapter hardcover page-flipping **About me** book with realistic page curl/flip CSS 3D transform, table of contents, Previous/Next/Close.
- `components/room/LettersOverlay.tsx` — Wax-sealed cream card deck (`Highlights & What I Build` — 5 cards covering awards, IIT Guwahati, TEDx, services, and freelance availability).
- `components/room/LinkQuestConsole.tsx` — Retro cream `PIXEL-LINK` handheld bezel + left frosted glass instructions/direct links panel + playable 2D HTML5 Canvas RPG village (`Link Quest`) with collision, 6 interactive social houses (GitHub, LinkedIn, Instagram, X, YouTube, Email), visited tracker, score, synthesized Web Audio chiptune blip toggle, keyboard & touch/click D-pad controls.
- `components/room/NotesDrawer.tsx` — Clean in-room Free Notes & Extensions PDF downloader sourced from `data/notesData.ts`, accessible from the Monitor OS and Notice Board.
- `app/(site)/page.tsx` — Renders `<RoomExperience />` cleanly inside a `<Suspense>` boundary.
- `app/(site)/layout.tsx` — Stripped down shell (no old `Nav`, `Footer`, `Loader`, or `SiteShell` Lenis scroll wrapper fighting the 3D room wheel controller).
- `next.config.ts` — Redirects `/work`, `/services`, `/hire`, `/notes`, `/academics`, `/contact`, `/business`, `/business/pricing`, `/business/services`, and `/business/notes` into `/?station=...`.
- `app/(site)/work/[slug]/page.tsx` — Redirects cleanly to `/?station=monitor&project=[slug]` so deep links to any case study open directly inside the CRT Monitor OS.

## Visual Palette & Key Decisions

- **Visual Reference Palette (sampled from `Video-40821.mp4`):**
  - Walls: twilight violet/indigo upper (`#3e287a` / `#4c328f`), deep cobalt wainscoting lower (`#1c2f7a`), dark ceiling beam (`#140d21`), warm walnut floor planks (`#4b2e24`).
  - Window sky: deep midnight blue (`#0d1e48`) → soft dusk cyan horizon (`#1e4d8c`), pale cream full moon (`#f4e8c1`), silhouetted skyline with amber/blue lit windows, warm glowing string lights (`#ffd78a`).
  - Accents: Saturn neon ring (pink `#ff85c0` + ice blue `#8be9fd`), chunky CRT monitor bezel (warm pastel pink/peach `#e2a8a8` with `#c88a8a` inner bevel), screen OS pastel gradient (`#dce8ff` → `#e8d8ff` → `#ffdcd0`), warm floor lamp (`#ffcf85`), starry circular rug (navy `#1b295e` + amber border `#d98a4e`).
  - Wireframe boot: deep navy void (`#070a1c`), glowing white-blue edge outlines (`#b8d4ff` / `#7fa4ff`).
- **Editorial Content (`data/roomContent.ts`):** Grounded strictly in existing repo facts (`data/site.ts`, `data/portfolio.ts`, `data/serviceData.ts`, `data/pricing.ts`, `data/notesData.ts`) — zero invented employers, quotes, or credentials:
  - **CRT Monitor OS** has 3 folders: `Case Studies` (CareSight AI, HomeWorth, LibraryHub), `Shipped & Labs` (HireCraft, Addy Clips, Free Notes PDFs), and `Services & Hire` (6 services from `data/serviceData.ts`, pricing tiers from `data/pricing.ts`, and direct email / inquiry link).
  - **`LIMITS.`** framed poster: bold typographic art poster (*"NO LIMITS. / Ship, learn, repeat."* — opens zoomed with a concise mindset note).
  - **Notice Board (4 sticky notes):** *On a Mission* (shipping ML + web apps end-to-end), *Building* (full-stack apps, AI tools & `@techie.addy` content), *Free Notes* (opens the downloadable PDF guides drawer), and *Goals* (graduating CS 2027, internships & freelance builds).
  - **5-chapter "About me" flipbook:** `01 Where It Started`, `02 How I Work`, `03 Building & ML`, `04 Outside Work`, `05 What's Next?` — concise, warm editorial prose strictly matching existing bio facts.
  - **Desk Letters (5 wax-sealed cream cards):** *Highlights & What I Build* (`CARD 1 OF 5`..`5 OF 5`) — 1st Prize TechNova 2026, IIT Guwahati Data Science, TEDx Assam University Tech Head, Freelance Web & ML Builds, and How to Reach Me.
- **Top-right white pill CTA:** Labelled **`Résumé / CV`**, opens a crisp printable in-room CV modal (`components/room/ResumeOverlay.tsx`) populated from `data/site.ts` with a **`Print / Save PDF`** button (`window.print()` with `@media print` CSS).
- **Sub-routes retired into room redirects:** All legacy routes redirect cleanly into `/` with `?station=` query params as listed above (`permanent: false`); `app/business/*` pages are replaced by redirects while their data in `data/pricing.ts` and `data/serviceData.ts` powers the in-room `Services & Hire` folder.
- **Font pairing:** Reuse Google Fonts in `app/layout.tsx` (`Unbounded`, `Lexend`, `JetBrains Mono`) and add `Newsreader` via `next/font/google` for the flipbook & wax-sealed letters' warm editorial serif look.

## Risks & Mitigations

- **WebGL software rendering / GPU variance:** Keep lighting clean with 1 hemisphere light, 1 moonlight directional light, 1 desk warm point light, 1 toggleable floor lamp point light, 1 Saturn neon point light (no expensive shadow-map cascades across dozens of meshes — use crisp baked/canvas contact shadows + selective soft lighting).
- **Scroll vs. modal scroll conflicts:** Lock room camera scroll whenever any overlay (Monitor OS, Book, Timeline, Notes, Letters, Link Quest) is open; allow inner overlay scrolling naturally.
- **Hotspot jitter:** Project 3D anchor positions directly inside the `requestAnimationFrame` loop and update DOM `transform: translate3d(...)` via refs rather than React `setState` every frame.
- **Bundle / Next.js SSR safety:** Three.js scene runs strictly inside `useEffect` on the client; `window` / `document` never touched during SSR.

## Verification Plan

1. `npx tsc --noEmit` — zero TypeScript errors.
2. `npm run lint` — clean ESLint pass (no critical errors).
3. `npm run build` — production build succeeds cleanly.
4. Start dev server (`npm run dev` with `BypassSandbox: true` only when requested for user browser, plus sandboxed verification in our browser subagent!) and inspect:
   - Wireframe boot transitions cleanly into lit hero room
   - All 7 scroll stations & right-side progress rail
   - Lamp `Switch off / on` visibly toggles room lighting
   - CRT Monitor OS opens folders, carousel, case study detail, and live/repo links
   - Wall `LIMITS.`, Polaroid strip lightbox, and `MY JOURNEY SO FAR` timeline
   - Notice board 4 sticky notes + Free Notes PDF links
   - Bookshelf `"About me"` 5-chapter flipbook flips smoothly
   - Desk wax-sealed letters navigate 1..5
   - `PIXEL-LINK` `Link Quest` playable character moves between houses and shows social links
   - Responsive check at desktop and mobile widths
   - Check console logs for zero runtime/WebGL errors
