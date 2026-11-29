# WheelItNames.com — Visual Brand & Asset Pack Guide

**Brand Positioning:** Premium, calm, minimalist creative studio for testing, comparing, speaking aloud, and refining name ideas (for babies, pets, businesses, teams, and creative projects).  
**Visual Language:** Selective 3D & liquid-glass object craft on a crisp light-first surface system. Zero casino/roulette clichés, zero baked illustration text, strong silhouette clarity down to `16 × 16 px` and `24 × 24 px`.

---

## 1. Design Tokens & Art Direction Palette

| Token | Hex / Value | Role |
| :--- | :--- | :--- |
| `--surface-canvas` | `#FFFFFF` | Primary light page canvas |
| `--surface-warm` | `#F7F6F2` | Secondary warm off-white studio surface & cards |
| `--surface-glass` | `rgba(255, 255, 255, 0.78)` + `backdrop-filter: blur(18px)` | Liquid-glass UI panels & floating cards |
| `--ink-primary` | `#15171E` | Primary charcoal/black typography & focal icon strokes |
| `--ink-secondary` | `#525766` | Restrained cool-neutral body copy & metadata |
| `--border-subtle` | `rgba(21, 23, 30, 0.10)` | Crisp glass hairline borders |
| `--accent-gradient` | `linear-gradient(135deg, #4F6EF7 0%, #7C5CFA 100%)` | Restrained cool blue-to-violet refractive accent |

---

## 2. Complete Asset Inventory, Intended Use & Recommended Display Sizes

Every item is exported as an **individual, standalone asset** with a clean transparent background (no white bounding boxes, mock frames, watermarks, or baked text).

### A. Brand Identity (`assets/brand/`)

| Asset Base Name | Files Provided | Intended Use | Recommended Display Size |
| :--- | :--- | :--- | :--- |
| **`logo-mark`** | `logo-mark.svg`, `logo-mark.png` (`512×512`), `logo-mark-mono.svg`, `logo-mark-mono.png` (`512×512`), `logo-mark-mono-light.svg`, `logo-mark-mono-light.png` (`512×512`) | Primary symbol-only brand mark (*The Interlocking Name-Loop W* — two folded rounded name-ribbons converging through a translucent liquid-glass prism). Pair beside a code-typeset `WheelItNames` wordmark in navigation headers, footers, and share cards. Use `logo-mark-mono` for single-ink light surfaces and `logo-mark-mono-light` on dark charcoal/gradient surfaces. | `28 × 28 px` – `40 × 40 px` in site navbar/footer; up to `96 × 96 px` on brand/onboarding screens. Clear down to `32 × 32 px`. |
| **`favicon`** | `favicon.svg`, `favicon.ico` (`16/32/48`), `favicon-32x32.png` (`32×32`), `apple-touch-icon.png` (`180×180`), `favicon.png` (`512×512`) | Simplified, bolstered-stroke version of the logo symbol with a crisp luminous center node and zero fine hairlines. Built for browser tabs, bookmarks, PWA manifests, and iOS/Android home screens. | `16 × 16 px` & `32 × 32 px` (browser tab), `180 × 180 px` (Apple touch icon), `512 × 512 px` (PWA icon). |

---

### B. 3D Liquid-Glass Illustrations (`assets/illustrations/`)

All 3D illustrations use dual-matte studio alpha extraction so frosted glass translucency, polished bevels, and subtle cool blue-violet edge refractions composite seamlessly over `#FFFFFF`, `#F7F6F2`, or soft tinted sections. Each includes a high-res transparent desktop `.png`, high-res `.webp`, and lightweight `-web.webp`.

| Asset Base Name | Files Provided | Intended Use | Recommended Display Size |
| :--- | :--- | :--- | :--- |
| **`hero-glass-names`** | `hero-glass-names.png` (`1600×1200`), `hero-glass-names.webp` (`1600×1200`), `hero-glass-names-web.webp` (`960×720`) | Homepage hero right-column visual. Three blank frosted liquid-glass name cards gently ascending along a slender metallic orbital loop, with a restrained blue-violet prism edge on the focal center card and open breathing room on the left for hero copy & CTAs. | Desktop right column: `520 – 720 px` wide (`aspect-ratio: 4 / 3`); Tablet/Mobile: `320 – 460 px` wide. Serve `.webp` / `-web.webp` via `<picture>` with `.png` fallback. |
| **`about-explore`** | `about-explore.png` (`1400×1050`), `about-explore.webp` (`1400×1050`), `about-explore-web.webp` (`800×600`) | About page / Product story section 1 (*Exploring Possibilities*). Five intact blank frosted white and warm ivory glass cards fanning outward in calm radial space, with a single cool blue-violet edge highlight on the foreground card. | Editorial split block or feature card: `400 – 560 px` wide (`aspect-ratio: 4 / 3`); Mobile: `100%` width (`max-width: 420 px`). |
| **`about-compare`** | `about-compare.png` (`1400×1050`), `about-compare.webp` (`1400×1050`), `about-compare-web.webp` (`800×600`) | About page / Product story section 2 (*Comparing & Refining a Shortlist*). Two parallel vertical frosted glass slabs hovering in calm side-by-side alignment, with the elevated right option catching a cool blue-violet glass edge highlight beside a clear crystal sphere. | Editorial split block or feature card: `400 – 560 px` wide (`aspect-ratio: 4 / 3`); Mobile: `100%` width (`max-width: 420 px`). |

---

### C. Feature Icons (`assets/icons/`)

Coherent family of 8 single-object liquid-glass icons (`64 × 64` native vector grid + `256 × 256` `@4x` transparent `.png` fallback). Designed with translucent frosted fills, crisp charcoal strokes, and a restrained blue-violet glass detail.

| Asset Base Name | Files Provided | Intended Use | Recommended Display Size |
| :--- | :--- | :--- | :--- |
| **`icon-add-name`** | `icon-add-name.svg`, `icon-add-name.png` | *Add or collect a name* — Rounded frosted glass name card paired with a luminous blue-violet `+` orb. Use on idea-capture inputs, empty states, and feature grids. | `24 × 24 px` – `32 × 32 px` in UI toolbars; `40 × 48 px` in marketing feature cards. |
| **`icon-pronunciation`** | `icon-pronunciation.svg`, `icon-pronunciation.png` | *Say a name aloud / pronunciation* — Sculpted glass speech capsule with charcoal voice-cadence bars and blue-violet acoustic waves. Use on audio/phonetic test controls and feature highlights. | `24 × 24 px` – `32 × 32 px` in studio controls; `40 × 48 px` in feature cards. |
| **`icon-spelling`** | `icon-spelling.svg`, `icon-spelling.png` | *Check spelling and readability* — Optical glass loupe inspecting clean syllabic rhythm bars on a frosted name strip (zero baked letters). Use on visual scan / readability checks. | `24 × 24 px` – `32 × 32 px` in analysis tabs; `40 × 48 px` in feature cards. |
| **`icon-variations`** | `icon-variations.svg`, `icon-variations.png` | *Explore name variations* — Fanned trio of translucent glass cards radiating from a single charcoal pivot point. Use on alternate-spelling / sibling-variant tools. | `24 × 24 px` – `32 × 32 px` in studio tabs; `40 × 48 px` in feature cards. |
| **`icon-compare`** | `icon-compare.svg`, `icon-compare.png` | *Compare two or more names* — Twin side-by-side glass option cards linked by a central focal node, highlighting the elevated choice. Use on head-to-head comparison views. | `24 × 24 px` – `32 × 32 px` in studio navigation; `40 × 48 px` in feature cards. |
| **`icon-shortlist`** | `icon-shortlist.svg`, `icon-shortlist.png` | *Save a shortlist* — Layered frosted glass ribbon bookmark set with a faceted blue-violet star emblem. Use on saved drawer triggers, favorites, and shortlist summaries. | `24 × 24 px` – `32 × 32 px` in header/drawer actions; `40 × 48 px` in feature cards. |
| **`icon-share-feedback`** | `icon-share-feedback.svg`, `icon-share-feedback.png` | *Share a shortlist or invite feedback* — Frosted glass share card overlapping a translucent blue-violet response bubble. Use on partner/team voting links and share modals. | `24 × 24 px` – `32 × 32 px` in share buttons/modals; `40 × 48 px` in feature cards. |
| **`icon-checklist`** | `icon-checklist.svg`, `icon-checklist.png` | *Review practical name considerations* — Frosted glass review slate with verified blue-violet check badges (initials, domain/handle availability, flow). Use on final-check panels. | `24 × 24 px` – `32 × 32 px` in checklist drawers; `40 × 48 px` in feature cards. |

---

### D. Name-Use Category Icons (`assets/categories/`)

Tasteful studio-grade glass symbols (`64 × 64` SVG + `256 × 256` transparent PNG) avoiding childish nursery clichés or generic corporate clip-art.

| Asset Base Name | Files Provided | Intended Use | Recommended Display Size |
| :--- | :--- | :--- | :--- |
| **`category-baby`** | `category-baby.svg`, `category-baby.png` | *Baby names* — Serene frosted crescent cradle arc holding a luminous glass pearl, evoking new beginnings with calm warmth. Use on category selectors and landing filters. | `28 × 28 px` – `36 × 36 px` in category pills; `48 × 56 px` in category cards. |
| **`category-pet`** | `category-pet.svg`, `category-pet.png` | *Pet names* — Minimalist circular frosted glass collar-tag medallion with an organic geometric paw-pebble silhouette. Use on pet-name workflows and category cards. | `28 × 28 px` – `36 × 36 px` in category pills; `48 × 56 px` in category cards. |
| **`category-business`** | `category-business.svg`, `category-business.png` | *Business or brand names* — Architectural glass prism monolith with a crisp top diamond facet and blue-violet side refraction. Use on brand/company/domain naming flows. | `28 × 28 px` – `36 × 36 px` in category pills; `48 × 56 px` in category cards. |
| **`category-team`** | `category-team.svg`, `category-team.png` | *Team or group names* — Three interlocking translucent glass rings united by a central charcoal triad node. Use on club, squad, workspace, and community group flows. | `28 × 28 px` – `36 × 36 px` in category pills; `48 × 56 px` in category cards. |
| **`category-project`** | `category-project.svg`, `category-project.png` | *Creative project or character names* — Tilted frosted story card accented with a 4-point crystalline spark prism. Use on book, game, podcast, album, or character naming flows. | `28 × 28 px` – `36 × 36 px` in category pills; `48 × 56 px` in category cards. |

---

### E. Decorative Background Elements (`assets/backgrounds/`)

Engineered with whisper-low contrast (`opacity` already attenuated and safe for `pointer-events: none; z-index: -1`) so typography, inputs, and buttons maintain effortless WCAG AAA/AA legibility.

| Asset Base Name | Files Provided | Intended Use | Recommended Display Size |
| :--- | :--- | :--- | :--- |
| **`background-ribbon`** | `background-ribbon.svg`, `background-ribbon.webp` (`1920×960`), `background-ribbon-web.webp` (`1280×640`), `background-ribbon.png` (`1920×960`) | Soft flowing translucent glass S-ribbon wave. Place behind wide section transitions, callout bands, or footer intros (`pointer-events: none`). Both ultra-light vector SVG (`1.4 KB`) and rendered 3D glass WebP/PNG are included. | Full-bleed section backdrop: `100vw` (`1200 – 1920 px` wide), positioned with `opacity: 0.65 – 1.0`. |
| **`background-orbit`** | `background-orbit.svg`, `background-orbit.webp` (`1200×1200`), `background-orbit.png` (`1200×1200`) | Faint tilted elliptical orbital curve with a dashed inner harmonic track and tiny glass node bead. Place subtly behind hero copy/illustrations or interactive comparison stages. | `640 × 640 px` – `1100 × 1100 px` (`pointer-events: none`), anchored off-center. Prefer the `1.3 KB` `.svg`. |
| **`background-blur`** | `background-blur.svg`, `background-blur.webp` (`1200×900`), `background-blur.png` (`1200×900`) | Low-contrast atmospheric ambient glow pairing warm studio ivory (`#E9E6DF`) with a whisper of cool blue-violet (`#5B6CF9`). Place behind translucent liquid-glass UI cards to give `backdrop-filter: blur()` subtle depth to refract. | `600 × 450 px` – `1200 × 900 px` behind glass card clusters. Prefer the `1 KB` `.svg`. |
