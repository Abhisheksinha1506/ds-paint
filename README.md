# DS Paint — Tribute

![Concept art: A dual-screen handheld on a messy desk, its stylus sweeping a rainbow landscape across the touch screen.](docs/concept-art.svg)

## Overview

DS Paint is a Nintendo DS homebrew application distributed as a single
ROM image — DSP0.8.0329.nds, roughly 4 MB — from the early DS
homebrew scene. The filename encodes its version: 0.8, build 0329
(possibly a date, possibly a build counter). The surviving
documentation identifies it only as "a drawing app" whose "homebrew
paint tools use the touchscreen." There is no game, no score, and no
win condition — the play is creative. This project is a fan tribute
that rebuilds the concept as a faithful dual-screen paint program in
the browser, honouring the DS's native 256×192 touch resolution and
two-screen layout.

Because the original ROM's feature list is compiled and unknown, the
tribute implements a plausible standard toolset: pen, flood fill,
eraser, a 15-colour palette, four brush sizes, undo, clear, and
save/load. Everything is original code.

## Features

- **Dual-screen DS presentation** — the bottom "touch screen" is the
  drawing surface; the top screen shows a live preview plus tool
  status, mirroring the handheld's two displays.
- **256×192 canvas** — the Nintendo DS touch screen's native
  resolution, upscaled crisply.
- **Three tools** — pen (smooth Bresenham strokes with round stamps),
  flood fill (scanline-free stack fill), and eraser.
- **15-colour palette and 4 brush sizes** — clicked colours
  auto-switch to the pen, DS-style.
- **30-step undo and clear** — every stroke, fill, and clear is
  undoable.
- **Save and load** — artwork persists in localStorage; PNG export
  is available in the browser build.
- **Keyboard shortcuts** — 1–4 brush size, Z undo, E eraser, F fill,
  S save — for non-stylus play.

## How to Play / Controls

- **Drag on the lower canvas** — draw with the current tool
- **Click a colour swatch** — select colour (switches to pen)
- **Toolbar** — PEN, FILL, ERASER, UNDO, CLEAR buttons
- **Keys** — `1`–`4` brush size · `Z` undo · `E` eraser toggle ·
  `F` fill toggle · `S` save

## Getting Started

Open `game/index.html` in any modern browser — no build step, no
dependencies. The drawing engine is DOM-free, so
`node game/tests/smoke.js` verifies strokes, fills, undo, and export
headlessly.

## Game Content

As a utility tribute there are no levels — the content is the tool
itself. The sim layer exposes a pure pixel buffer with documented
operations (down/move/up strokes, flood fill, undo stack, clear,
data-URL export) that the renderer and tests share.

## Project Structure

```
game/
  index.html        — dual-canvas shell (top preview + touch screen)
  js/data.js        — screen size, palette, brush tables
  js/sim.js         — pixel-buffer engine: strokes, fill, undo, export
  js/render.js      — DS-styled dual-screen renderer + toolbar
  js/game.js        — pointer input, toolbar/keyboard handling, save
  tests/smoke.js    — 12-check headless test suite
wiki/               — design documentation pages
docs/               — build plan, known issues, playtest notes
```

## Using It Well

The flood fill is the fastest way to block in large areas — tap a
region once and it floods to the nearest drawn boundary. The eraser
paints white rather than transparency because the DS canvas composite
was opaque; strokes remain crisp at 2× upscale thanks to the
pixel-perfect renderer. Undo history holds thirty snapshots, enough
for a full sketch session, and saving happens automatically when a
stroke completes or when `S` is pressed.

## Roadmap / Known Issues

Known gaps: the original's actual feature set is unknown — this is a
plausible reconstruction, not a recovered feature list. No layers,
stencils, or pressure sensitivity. Future work could add a stamp
library, symmetry modes, and SD-card-style multi-slot saves.

## Background

DSP0.8.0329.nds belongs to the first wave of Nintendo DS homebrew —
2005-era tools and demos distributed as loose .nds images before flash
cards and the hbmenu ecosystem standardized distribution. Single-file
ROMs of a few megabytes were typical: self-contained ARM9 binaries
with assets packed inside, runnable in early emulators like
DeSmuME and on flash carts.

## Credits

Fan tribute created by the game-factory pipeline. The original
application and ROM remain the property of their author. No original
assets are distributed.

## Disclaimer

This is an unofficial fan-made tribute for preservation and
educational purposes. It is not affiliated with Nintendo or the
original developer. All trademarks belong to their owners.

## License

MIT License — see LICENSE.
