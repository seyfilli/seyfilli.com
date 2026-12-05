# seyfilli.com — DESIGN

## Phase 0 · Brief
- **Subject:** Seyfullah Niyazi Tokmak (seyfilli). Builds games and web products with AI tools; former
  project manager at Pratik Bilişim; grew up in his father's curtain business (İkbal Perde) and now
  digitises it (Perde ERP, ikbalperde.com). Games: KAOPİT (Unity, in development), Live Corp (Teknofest).
- **Audience:** freelance clients (shop owners, curtain businesses who might buy the ERP) and game studios.
- **Job:** show the work, earn a mail. Primary CTA: "Mail at" → seyfullahtokmak9@gmail.com.
- **Language:** Turkish only. **Honesty rule:** he does not hand-write code; copy says so plainly.

## Phase 1 · Concept

| | A. Perde (family material) | B. Pit stop timer (game) | C. Ölçü defteri (process) |
|---|---|---|---|
| Idea | Every page is a window; a pleated curtain opens on it and gathers at the sides | Every project is a lap on a timing board | The site is a fitter's measurement notebook |
| Anchor | his father's curtain shop, the ERP's pile factors, "perde arkası" | KAOPİT pit-stop game | ERP measurement entry (en × boy, pile ×2.5) |
| Signature | curtain of pleats opens on load, closes/reopens between pages | split times tick per project | measurements written by hand onto the page |
| O / F / Fe / P | 5 / 5 / 4 / 1 | 3 / 3 / 4 / 3 | 4 / 4 / 3 / 2 |

**Pick A.** It joins all three worlds of his: the family trade, the stage of games, and "perde arkası"
(behind the scenes) as the honest name for how each project was made. Steal from C: measurements as
labels (loader counts the curtain width in cm, project meta written as "en × boy").

```
Idea:        A pleated curtain opens on every page; the work is what stands in the window.
Metaphor:    a curtain shop's fitting: pleats, rails, rings, measurements, the stage behind.
Signature:   the curtain (N pleats per side) gathers to the edges on load and between pages,
             sways at rest with the pointer, and gathers further as you scroll.
Emotion:     a theatre going quiet before the show; craft, not gimmick.
Motion verb: "gather and sway" — panels compress toward the rail with a soft inertia (expo.inOut),
             pleats settle with small lag; nothing bounces.
Screenshot:  the name set huge in linen ink, two smoke-grey pleated curtains framing it.
```

## Phase 2 · Art direction
**Palette (curtain world: füme fon, keten, pirinç halka)**
- `ground` #0E0D0C — the dark room behind the window
- `ink` #EEE8DF — keten (linen)
- `muted` #A79F94 — unbleached linen, AA on ground (≈7:1)
- `line` rgb(238 232 223 / .14)
- `curtain` #34302C (füme) with pleat shading #221F1C → #4A453F
- `accent` #C9965A — brass curtain ring. Only: focus ring, the current-page marker, measurement ticks.

**Type**
- Display: **Big Shoulders Display** 600–800 (tall, condensed — vertical rhythm like pleats). Uppercase for
  the name and section heads; tracking −0.01em (condensed faces need little), leading 0.86.
- Text/UI: **Host Grotesk** 400–600. Tabular figures for years and measurements.
- Both with latin-ext for Turkish (ş ğ İ ı).

**Grid:** 12 cols, gutter fluid. Hanging lines at col 1, col 5, col 9. Section rhythm: hero full viewport,
featured "airy", index "tight", statement "normal", journey "airy", footer full.
**Shape:** radius 0 for media; 999px only for pills (filters/labels). **Motion:** engine eases; curtain 1.0–1.2 s.

**Composition per section (each family once)**
```
HERO (poster)            FEATURED (asymmetric pair)       INDEX (index list + preview)
|▒▒|  SEYFULLAH    |▒▒|  [video 8col      ] 01 ERP text   01 Perde ERP     Web·Perde   2026
|▒▒|  NİYAZİ       |▒▒|        text 4col  [video 8col]   02 KAOPİT        Oyun        2026
|▒▒|  TOKMAK       |▒▒|                                  ...   (cursor preview / mobile thumbs)
STATEMENT (8-10 col large paragraph)   JOURNEY (data: big years + entries + photos)   FOOTER (finale: big CTA)
```
**Genericness test:** a generic model would make a dark portfolio with a centered name and three cards.
Changed: the curtain is the frame of every page (not a hero effect), the index is set like a cutting list
(measurement columns), case pages have a "Perde arkası" chapter, 404 reuses the ERP's empty state
("Bu pencereye henüz perde asılmadı").

**Interaction treatments (one per role)**
- Primary CTAs: a curtain panel closes over the label from the pointer side (fill), label in ink↔ground.
- Project rows/cards: media "opens" — clip-path from a center slit (like parting a curtain) + scale 1.04 inside.
- Nav: underline that draws like a curtain rod (accent 1px), current page keeps it.
- Utility links: color only.

**Idle:** the curtain pleats sway (driver: time + pointer x), paused off screen, still under reduced motion.
