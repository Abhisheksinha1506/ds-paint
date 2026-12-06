# Build plan — DS Paint tribute

Evidence: single DSP0.8.0329.nds (~4MB NDS homebrew ROM); docs identify
it as "a drawing app; DS homebrew paint tools use the touchscreen".
Version 0.8 build 0329. No feature list survives.

Design: faithful DS paint-program tribute —
- 256x192 touch screen (DS native res), dual-screen layout
  (top preview + bottom canvas w/ toolbar)
- pen/fill/eraser tools, 15-color palette, 4 brush sizes
- Bresenham strokes w/ stamps, flood fill, 30-deep undo, clear
- localStorage save/load, PNG export in browser
- keyboard: 1-4 brush, Z undo, E eraser, F fill, S save
