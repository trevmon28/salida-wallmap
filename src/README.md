# Sketch and mock-up scripts

Node scripts that drew the sketch badges and composed the draft 2 mock-up.

- `scenes.js`: one drawing function per sketch (`s01` ... `s11`).
- `lib.js`: the hand-drawn shapes, figures, badge frame and the map colour palette.
- `render.js`: writes each sketch to SVG (`THEME=map OUT=v2 node render.js`).
- `compose2.js`: places pins, labels and badges on the base map (`node compose2.js <base.jpg> <out.svg> <placement.csv>`).

Install with `npm install` (rough.js, opentype.js and three Fontsource fonts). Paths in the scripts assume the original working folder, so adjust them before rerunning.
