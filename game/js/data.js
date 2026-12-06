'use strict';
// DS Paint (DSP0.8.0329.nds) — Fan Tribute.
// Evidence: single NDS homebrew ROM (~4MB), version 0.8 build 0329,
// identified by docs as "a drawing app; DS homebrew paint tools use
// the touchscreen". No features survive — tribute rebuilds a plausible
// DS-style paint program.
const DATA = (() => {
  const SCREEN = { w: 256, h: 192 };        // DS touch screen native res
  const TOP = { w: 256, h: 192 };            // DS top screen preview
  // DS-ish palette: 15 colors + eraser
  const COLORS = ['#000000', '#ffffff', '#ff3b30', '#ff9500', '#ffcc00', '#4cd964',
    '#5ac8fa', '#007aff', '#5856d6', '#ff2d55', '#8e8e93', '#a2845e', '#7a4a21',
    '#30d158', '#bf5af2'];
  const BRUSHES = [1, 2, 4, 8];
  return { SCREEN, TOP, COLORS, BRUSHES };
})();
if (typeof module !== 'undefined') module.exports = DATA;
