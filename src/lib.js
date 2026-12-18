// Sketch toolkit: hand-drawn vector shapes (rough.js) -> plain SVG paths.
const rough = require('roughjs');
const ot = require('opentype.js');
const fs = require('fs');
const gen = rough.generator();

function loadFont(p) {
  const b = fs.readFileSync(p);
  return ot.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
}
const TITLE_FONT = loadFont(__dirname + '/node_modules/@fontsource/caveat/files/caveat-latin-700-normal.woff');
const SUB_FONT = loadFont(__dirname + '/node_modules/@fontsource/patrick-hand/files/patrick-hand-latin-400-normal.woff');

const C = {
  ink: '#2f2a26', paper: '#fbf6ea', sky: '#cfe2ea', skyDeep: '#a9c9da', cloud: '#fbfaf6',
  snow: '#f8f6f0', snowShade: '#d9e2ea', farMtn: '#9fb4c6', farMtn2: '#b7c7d4', midMtn: '#7f97a8',
  forest: '#5d7a57', forestDark: '#3e5a45', sage: '#9aa98a', grass: '#c9b98a', dryGrass: '#d8c79b',
  dirt: '#c9a97c', gravel: '#d7c6a6', rock: '#b9ab98', water: '#86b4c9', waterDeep: '#5f93ad',
  gold: '#e3b748', goldLight: '#efd27d', bark: '#f3efe4', wood: '#9b6b45', woodDark: '#7a5236',
  red: '#c0573c', maroon: '#7d3434', orange: '#e0843a', blue: '#4f78a8', navy: '#2f4566',
  teal: '#3e8f95', black: '#3a3734', gray: '#8c8a86', olive: '#6d6b45', green: '#5f8f4e',
  skin: '#e8c4a0', skin2: '#d9a982', hair: '#4a3426', hairLight: '#8a6a4a', white: '#f6f4ee',
  pink: '#d9608c', yellow: '#e8c33c', purple: '#7c62a8', khaki: '#c9b68a', denim: '#5d7596',
  town: '#d8cdb8', roof: '#a8574a', field: '#a8b86f',
};

const MAP = { // palette drawn from the Salida poster map: cream paper, sage relief, river blue, charcoal linework
  ink: '#3a3632', paper: '#f5f2ea', sky: '#e4ecea', skyDeep: '#c9dbe0', cloud: '#fbf9f3',
  snow: '#f7f5ee', snowShade: '#cfd9d6', farMtn: '#b9c4ad', farMtn2: '#cdd5c0', midMtn: '#9aa88c',
  forest: '#7f9072', forestDark: '#5f6f57', sage: '#b3bea1', grass: '#d9dcc2', dryGrass: '#e3dfc8',
  dirt: '#d3c7ae', gravel: '#e2dccb', rock: '#c4c0b2', water: '#8fb4c8', waterDeep: '#6f9fba',
  gold: '#c9ae6a', goldLight: '#dccb95', bark: '#f5f2ea', wood: '#8a7a68', woodDark: '#5f544a',
  red: '#b0705a', maroon: '#6e4a44', orange: '#c98f5e', blue: '#6f9fba', navy: '#4a657a',
  teal: '#6a9a98', black: '#3a3632', gray: '#8f8e86', olive: '#7a7d5c', green: '#7f9072',
  skin: '#e6cdb4', skin2: '#d6b79a', hair: '#4a4038', hairLight: '#8a7a68', white: '#f5f2ea',
  pink: '#c9929a', yellow: '#d6bf73', purple: '#8a84a6', khaki: '#cdc3a4', denim: '#7088a0',
  town: '#e6e1d2', roof: '#b0806c', field: '#c2cba8', ribbon: '#3a3632', ribbonEnd: '#5a504a',
};
C.ribbon = C.red; C.ribbonEnd = C.maroon;
const THEME = process.env.THEME || 'map';
if (THEME === 'map') Object.assign(C, MAP);
const CAPS_FONT = loadFont(__dirname + '/node_modules/@fontsource/josefin-sans/files/josefin-sans-latin-600-normal.woff');
const CAPS_FONT_LIGHT = loadFont(__dirname + '/node_modules/@fontsource/josefin-sans/files/josefin-sans-latin-400-normal.woff');
function mute(hex) { // pull any stray scene colour toward the map's soft, low-saturation range
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const grey = 0.3 * r + 0.59 * g + 0.11 * b;
  const f = (v, p) => Math.round(((v + (grey - v) * 0.45) * 0.72) + p * 0.28);
  return '#' + [f(r, 0xf5), f(g, 0xf2), f(b, 0xea)].map(v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')).join('');
}
function applyTheme(svg) {
  if (THEME !== 'map') return svg;
  const keep = new Set(Object.values(MAP));
  return svg.replace(/#[0-9a-fA-F]{6}\b/g, (h) => keep.has(h.toLowerCase()) ? h : mute(h));
}

class Sketch {
  constructor(seed = 1) { this.seed = seed; this.els = []; }
  o(extra = {}) {
    return Object.assign({ seed: this.seed++, roughness: 1.1, bowing: 0.8, stroke: C.ink,
      strokeWidth: 2, fillStyle: 'solid', fixedDecimalPlaceDigits: 1 }, extra);
  }
  emit(d) {
    for (const p of gen.toPaths(d)) {
      const sw = p.stroke === 'none' ? '' : ` stroke="${p.stroke}" stroke-width="${p.strokeWidth}"`;
      this.els.push(`<path d="${p.d}" fill="${p.fill || 'none'}"${sw}${p.stroke === 'none' ? ' stroke="none"' : ''} stroke-linecap="round" stroke-linejoin="round"/>`);
    }
  }
  raw(s) { this.els.push(s); }
  rect(x, y, w, h, fill) { this.raw(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`); }
  poly(pts, fill, e = {}) { this.emit(gen.polygon(pts, this.o(Object.assign({ fill }, e)))); }
  shade(pts, color, e = {}) {
    this.emit(gen.polygon(pts, this.o(Object.assign({ fill: color, fillStyle: 'hachure', hachureGap: 5,
      fillWeight: 1.1, hachureAngle: -50, stroke: 'none' }, e))));
  }
  flat(pts, fill, e = {}) { this.poly(pts, fill, Object.assign({ stroke: 'none' }, e)); }
  line(x1, y1, x2, y2, e = {}) { this.emit(gen.line(x1, y1, x2, y2, this.o(e))); }
  curve(pts, e = {}) { this.emit(gen.curve(pts, this.o(e))); }
  circle(x, y, d, fill, e = {}) { this.emit(gen.circle(x, y, d, this.o(Object.assign({ fill }, e)))); }
  ellipse(x, y, w, h, fill, e = {}) { this.emit(gen.ellipse(x, y, w, h, this.o(Object.assign({ fill }, e)))); }
  path(d, fill, e = {}) { this.emit(gen.path(d, this.o(Object.assign({ fill }, e)))); }

  // ---------- landscape pieces ----------
  mountains(baseY, peaks, fill, snowFrac = 0, e = {}) {
    const pts = [[-20, baseY], ...peaks, [620, baseY]];
    this.poly(pts, fill, Object.assign({ strokeWidth: 1.6 }, e));
    if (snowFrac > 0) {
      for (let i = 1; i < pts.length - 1; i++) {
        const [px, py] = pts[i], [lx, ly] = pts[i - 1], [rx, ry] = pts[i + 1];
        if (py > ly || py > ry) continue; // only local peaks
        const t = snowFrac;
        const L = [px + (lx - px) * t, py + (ly - py) * t], R = [px + (rx - px) * t, py + (ry - py) * t];
        const zz = [];
        for (let k = 1; k < 5; k++) {
          const f = k / 5; zz.push([L[0] + (R[0] - L[0]) * f, L[1] + (R[1] - L[1]) * f + (k % 2 ? 9 : -4)]);
        }
        this.poly([[px, py], R, ...zz.reverse(), L], C.snow, { strokeWidth: 1.2, roughness: 0.9 });
      }
    }
  }
  cloud(x, y, w, h = w * 0.38, fill = C.cloud) {
    const p = [[x, y], [x + w * 0.18, y - h * 0.55], [x + w * 0.42, y - h], [x + w * 0.68, y - h * 0.7], [x + w * 0.86, y - h * 0.35], [x + w, y]];
    let d = `M${x},${y}`;
    for (let i = 1; i < p.length; i++) {
      const dx = p[i][0] - p[i - 1][0], dy = p[i][1] - p[i - 1][1];
      const r = Math.hypot(dx, dy) * 0.62; d += ` A${r.toFixed(1)},${(r * 0.9).toFixed(1)} 0 0 1 ${p[i][0].toFixed(1)},${p[i][1].toFixed(1)}`;
    }
    d += ' Z';
    this.path(d, fill, { strokeWidth: 1.5, roughness: 0.8 });
  }
  spruce(x, b, h, w, fill = C.forest, n = 6) {
    const top = b - h, R = [], L = [];
    for (let i = 1; i <= n; i++) {
      const y = top + h * 0.9 * i / n, hw = (w / 2) * (0.25 + 0.75 * i / n);
      R.push([x + hw, y]); if (i < n) R.push([x + hw * 0.45, y - 1]);
      L.push([x - hw, y]); if (i < n) L.push([x - hw * 0.45, y - 1]);
    }
    const yb = top + h * 0.9, tw = Math.max(2, w * 0.05);
    const pts = [[x, top], ...R, [x + tw, yb], [x + tw, b], [x - tw, b], [x - tw, yb], ...L.reverse()];
    this.poly(pts, fill, { strokeWidth: 1.5 });
  }
  pine(x, b, h, fill = C.forestDark) { // ponderosa: tall trunk, clumpy crown
    this.poly([[x - 3, b], [x - 2, b - h * 0.85], [x + 2, b - h * 0.85], [x + 3, b]], C.woodDark, { strokeWidth: 1.2 });
    const cy = b - h * 0.72;
    for (const [dx, dy, s] of [[-0.18, 0.05, 0.34], [0.18, 0.02, 0.36], [0, -0.16, 0.36], [-0.1, -0.3, 0.26], [0.1, -0.33, 0.24], [0, 0.18, 0.3]])
      this.ellipse(x + dx * h, cy + dy * h, s * h, s * h * 0.62, fill, { strokeWidth: 1.2 });
  }
  bush(x, b, w, fill = C.forest) {
    this.ellipse(x - w * 0.22, b - w * 0.22, w * 0.6, w * 0.42, fill, { strokeWidth: 1.2 });
    this.ellipse(x + w * 0.2, b - w * 0.2, w * 0.62, w * 0.4, fill, { strokeWidth: 1.2 });
    this.ellipse(x, b - w * 0.36, w * 0.55, w * 0.42, fill, { strokeWidth: 1.2 });
  }
  aspen(x, b, h, tw = 9, lean = 0, crown = null) {
    const tx = x + lean;
    this.poly([[x - tw / 2, b], [tx - tw * 0.3, b - h], [tx + tw * 0.3, b - h], [x + tw / 2, b]], C.bark, { strokeWidth: 1.5 });
    for (let k = 1; k < 6; k++) {
      const f = k / 6.3, yy = b - h * f, xx = x + (tx - x) * f + ((k % 2) ? -tw * 0.15 : tw * 0.12);
      this.ellipse(xx, yy, tw * 0.5, 3, C.ink, { strokeWidth: 0.8, roughness: 0.6 });
    }
    this.line(tx, b - h * 0.85, tx - h * 0.12, b - h * 1.02, { strokeWidth: 1.3 });
    this.line(tx, b - h * 0.78, tx + h * 0.13, b - h * 0.96, { strokeWidth: 1.3 });
    if (crown) for (const [dx, dy, s] of [[-0.12, -1.0, 0.28], [0.12, -0.98, 0.3], [0, -1.1, 0.3]])
      this.ellipse(tx + dx * h, b + dy * h, s * h, s * h * 0.7, crown, { strokeWidth: 1.1 });
  }
  boulder(x, b, w, h, fill = C.rock) {
    this.poly([[x - w / 2, b], [x - w * 0.45, b - h * 0.6], [x - w * 0.15, b - h], [x + w * 0.3, b - h * 0.9], [x + w / 2, b - h * 0.3], [x + w * 0.45, b]], fill, { strokeWidth: 1.6 });
  }

  // ---------- people (faceless) ----------
  limb(x1, y1, x2, y2, w, fill) {
    const a = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(a) * w / 2, ny = Math.cos(a) * w / 2;
    this.poly([[x1 + nx, y1 + ny], [x2 + nx * 0.85, y2 + ny * 0.85], [x2 - nx * 0.85, y2 - ny * 0.85], [x1 - nx, y1 - ny]], fill, { strokeWidth: 1.4, roughness: 0.7 });
  }
  head(x, y, r, o = {}) {
    const skin = o.skin || C.skin;
    if (o.hairLong) this.poly([[x - r * 1.05, y - r * 0.2], [x - r * 1.2, y + r * 2.2], [x + r * 1.2, y + r * 2.2], [x + r * 1.05, y - r * 0.2]], o.hairLong, { strokeWidth: 1.2 });
    this.circle(x, y, r * 2, o.back ? (o.hair || C.hair) : skin, { strokeWidth: 1.5, roughness: 0.7 });
    const hat = o.hat, hc = o.hatColor || C.navy;
    if (hat === 'beanie') this.path(`M${x - r},${y - r * 0.1} A${r},${r * 1.05} 0 0 1 ${x + r},${y - r * 0.1} Z`, hc, { strokeWidth: 1.4 });
    if (hat === 'cap') { this.path(`M${x - r},${y - r * 0.15} A${r},${r} 0 0 1 ${x + r},${y - r * 0.15} Z`, hc, { strokeWidth: 1.4 });
      if (!o.back) this.poly([[x - r * 0.2, y - r * 0.2], [x + r * 1.6, y - r * 0.1], [x + r * 1.5, y + r * 0.1], [x - r * 0.2, y]], hc, { strokeWidth: 1.2 }); }
    if (hat === 'helmet') { this.path(`M${x - r * 1.2},${y + r * 0.1} A${r * 1.2},${r * 1.25} 0 0 1 ${x + r * 1.2},${y + r * 0.1} Z`, hc, { strokeWidth: 1.5 });
      this.line(x - r * 0.4, y - r * 0.9, x - r * 0.5, y - r * 0.1, { strokeWidth: 1 }); this.line(x + r * 0.35, y - r * 0.95, x + r * 0.45, y - r * 0.1, { strokeWidth: 1 }); }
    if (hat === 'straw') { this.ellipse(x, y - r * 0.35, r * 3.6, r * 0.9, C.goldLight, { strokeWidth: 1.4 });
      this.path(`M${x - r * 0.85},${y - r * 0.4} A${r * 0.85},${r * 0.95} 0 0 1 ${x + r * 0.85},${y - r * 0.4} Z`, C.goldLight, { strokeWidth: 1.4 });
      this.line(x - r * 0.85, y - r * 0.55, x + r * 0.85, y - r * 0.55, { stroke: C.purple, strokeWidth: 3, roughness: 0.4 }); }
    if (hat === 'bucket') { this.ellipse(x, y - r * 0.3, r * 3.0, r * 0.8, hc, { strokeWidth: 1.4 }); this.path(`M${x - r * 0.9},${y - r * 0.35} A${r * 0.9},${r * 1.0} 0 0 1 ${x + r * 0.9},${y - r * 0.35} Z`, hc, { strokeWidth: 1.4 }); }
    if (hat === 'elf') { this.poly([[x - r, y - r * 0.3], [x + r * 1.6, y - r * 1.9], [x + r, y - r * 0.3]], C.green, { strokeWidth: 1.3 });
      this.poly([[x - r * 1.05, y - r * 0.2], [x + r * 1.05, y - r * 0.2], [x + r * 1.0, y - r * 0.6], [x - r, y - r * 0.6]], C.red, { strokeWidth: 1.2 }); }
    if (hat === 'antlers') { for (const s of [-1, 1]) { const bx = x + s * r * 0.5;
      this.curve([[bx, y - r * 0.8], [bx + s * r * 0.4, y - r * 1.8], [bx + s * r * 1.1, y - r * 2.4]], { stroke: C.red, strokeWidth: 3.2, roughness: 0.6 });
      this.line(bx + s * r * 0.35, y - r * 1.6, bx + s * r * 1.1, y - r * 1.5, { stroke: C.red, strokeWidth: 3, roughness: 0.5 }); } }
    if (hat === 'hair') this.path(`M${x - r},${y} A${r},${r * 1.05} 0 0 1 ${x + r},${y} Z`, o.hair || C.hair, { strokeWidth: 1.3 });
    if (hat === 'hood') this.path(`M${x - r * 1.2},${y + r * 0.6} A${r * 1.2},${r * 1.3} 0 0 1 ${x + r * 1.2},${y + r * 0.6} L${x + r * 0.9},${y + r * 0.3} A${r * 0.9},${r} 0 0 0 ${x - r * 0.9},${y + r * 0.3} Z`, hc, { strokeWidth: 1.3 });
    if (o.shades && !o.back) this.line(x - r * 0.6, y - r * 0.05, x + r * 0.6, y - r * 0.05, { strokeWidth: 3, roughness: 0.3 });
  }
  // person standing; x = center, b = feet y, h = height. arms: [lx,ly],[rx,ry] hand positions (absolute) or keywords.
  person(x, b, h, o = {}) {
    const r = h * 0.085, hy = b - h + r, sh = hy + r * 1.35, hip = b - h * 0.46, tw = h * (o.wide || 0.24);
    const jacket = o.jacket || C.blue, pants = o.pants || C.black;
    const lean = o.lean || 0; // horizontal shift of upper body
    // legs
    const legW = h * 0.085, stance = o.stance || 0.09;
    const fl = o.feetL || [x - h * stance, b], fr = o.feetR || [x + h * stance, b];
    if (!o.noLegs) {
      this.limb(x - tw * 0.22 + lean * 0.3, hip, fl[0], fl[1] - 2, legW, pants);
      this.limb(x + tw * 0.22 + lean * 0.3, hip, fr[0], fr[1] - 2, legW, pants);
      this.ellipse(fl[0] - 2, fl[1] - 1, legW * 1.5, legW * 0.7, C.ink, { strokeWidth: 1 });
      this.ellipse(fr[0] + 2, fr[1] - 1, legW * 1.5, legW * 0.7, C.ink, { strokeWidth: 1 });
    }
    // arms behind torso for 'back' style first
    const hand = (k, side) => {
      if (Array.isArray(k)) return k;
      const sx = x + side * tw * 0.5 + lean;
      if (k === 'up') return [sx + side * h * 0.08, sh - h * 0.38];
      if (k === 'out') return [sx + side * h * 0.3, sh + h * 0.08];
      if (k === 'hip') return [sx + side * h * 0.08, hip - h * 0.02];
      if (k === 'wave') return [sx + side * h * 0.2, sh - h * 0.25];
      return [sx + side * h * 0.04, hip + h * 0.07]; // down
    };
    const L = hand(o.armL || 'down', -1), R = hand(o.armR || 'down', 1);
    const armW = h * 0.075, jL = [x - tw * 0.42 + lean, sh + armW * 0.4], jR = [x + tw * 0.42 + lean, sh + armW * 0.4];
    const drawArm = (j, hnd) => {
      if (o.armElbows && o.armElbows[hnd === L ? 0 : 1]) { const e = o.armElbows[hnd === L ? 0 : 1]; this.limb(j[0], j[1], e[0], e[1], armW, jacket); this.limb(e[0], e[1], hnd[0], hnd[1], armW * 0.9, jacket); }
      else this.limb(j[0], j[1], hnd[0], hnd[1], armW, jacket);
      this.circle(hnd[0], hnd[1], armW * 0.95, o.gloves || C.skin, { strokeWidth: 1, roughness: 0.5 });
    };
    if (o.armsBehind) { drawArm(jL, L); drawArm(jR, R); }
    // torso
    const tb = o.torsoBottom || hip + h * 0.03;
    this.poly([[x - tw * 0.3 + lean, sh], [x + tw * 0.3 + lean, sh], [x + tw * 0.5 + lean * 0.9, sh + h * 0.045], [x + tw * 0.52, tb], [x - tw * 0.52, tb], [x - tw * 0.5 + lean * 0.9, sh + h * 0.045]], jacket, { strokeWidth: 1.6 });
    if (o.vest) this.poly([[x - tw * 0.3 + lean, sh + 4], [x + tw * 0.3 + lean, sh + 4], [x + tw * 0.34, tb - h * 0.08], [x - tw * 0.34, tb - h * 0.08]], o.vest, { strokeWidth: 1.2 });
    if (o.stripes) for (const f of [0.35, 0.6]) this.line(x - tw * 0.48 + lean * (1 - f), sh + (tb - sh) * f, x + tw * 0.48 + lean * (1 - f), sh + (tb - sh) * f, { stroke: o.stripes, strokeWidth: 2.5, roughness: 0.5 });
    if (o.puffy) for (const f of [0.3, 0.55, 0.8]) this.line(x - tw * 0.46 + lean * (1 - f), sh + (tb - sh) * f, x + tw * 0.46 + lean * (1 - f), sh + (tb - sh) * f, { strokeWidth: 1, roughness: 0.6 });
    if (o.backpack) this.poly([[x - tw * 0.32 + lean, sh + 6], [x + tw * 0.32 + lean, sh + 6], [x + tw * 0.3, hip - 4], [x - tw * 0.3, hip - 4]], o.backpack, { strokeWidth: 1.4 });
    if (!o.armsBehind) { drawArm(jL, L); drawArm(jR, R); }
    this.head(x + lean, hy, r, o);
    if (o.holding) o.holding(L, R);
  }
  // seated / kneeling figure (crouching in front row)
  crouch(x, b, h, o = {}) {
    const r = h * 0.085 * 1.6; // h here is crouched height
    const hy = b - h + r, sh = hy + r * 1.3, tw = h * 0.36;
    const jacket = o.jacket || C.blue, pants = o.pants || C.black;
    this.limb(x - tw * 0.3, b - h * 0.32, x - tw * 0.9, b - h * 0.05, h * 0.13, pants);
    this.limb(x + tw * 0.3, b - h * 0.32, x + tw * 0.9, b - h * 0.05, h * 0.13, pants);
    this.poly([[x - tw * 0.48, sh], [x + tw * 0.48, sh], [x + tw * 0.5, b - h * 0.28], [x - tw * 0.5, b - h * 0.28]], jacket, { strokeWidth: 1.5 });
    this.limb(x - tw * 0.42, sh + 4, x - tw * 0.6, b - h * 0.22, h * 0.11, jacket);
    this.limb(x + tw * 0.42, sh + 4, x + tw * 0.6, b - h * 0.22, h * 0.11, jacket);
    this.ellipse(x - tw * 0.95, b - 3, h * 0.2, h * 0.08, C.ink, { strokeWidth: 1 });
    this.ellipse(x + tw * 0.95, b - 3, h * 0.2, h * 0.08, C.ink, { strokeWidth: 1 });
    this.head(x, hy, r, o);
  }
  dog(x, b, s, fill = C.black) {
    this.ellipse(x, b - s * 0.45, s * 1.1, s * 0.5, fill, { strokeWidth: 1.4 });
    this.circle(x + s * 0.55, b - s * 0.8, s * 0.45, fill, { strokeWidth: 1.3 });
    this.poly([[x + s * 0.48, b - s * 0.95], [x + s * 0.42, b - s * 0.7], [x + s * 0.55, b - s * 0.78]], fill, { strokeWidth: 1 });
    for (const dx of [-0.35, -0.15, 0.2, 0.38]) this.line(x + dx * s, b - s * 0.3, x + dx * s, b, { strokeWidth: 3, stroke: fill, roughness: 0.5 });
    this.curve([[x - s * 0.55, b - s * 0.55], [x - s * 0.8, b - s * 0.8], [x - s * 0.9, b - s * 0.7]], { strokeWidth: 2 });
  }
  bike(x, b, s, frame = C.green) { // x = rear wheel center x, b = ground
    const wr = s * 0.36, rx = x, fx = x + s * 1.05, wy = b - wr;
    this.circle(rx, wy, wr * 2, 'none', { strokeWidth: 2.4 }); this.circle(fx, wy, wr * 2, 'none', { strokeWidth: 2.4 });
    this.circle(rx, wy, wr * 1.6, 'none', { strokeWidth: 0.8 }); this.circle(fx, wy, wr * 1.6, 'none', { strokeWidth: 0.8 });
    const bb = [x + s * 0.45, wy + 2], seat = [x + s * 0.32, wy - s * 0.5], head = [x + s * 0.88, wy - s * 0.52];
    for (const [p, q] of [[[rx, wy], bb], [bb, seat], [seat, [rx, wy]], [seat, head], [bb, head], [head, [fx, wy]]]) this.line(p[0], p[1], q[0], q[1], { stroke: frame, strokeWidth: 4, roughness: 0.6 });
    this.line(head[0], head[1], head[0] - s * 0.04, head[1] - s * 0.1, { strokeWidth: 3 });
    this.line(head[0] - s * 0.14, head[1] - s * 0.1, head[0] + s * 0.08, head[1] - s * 0.12, { strokeWidth: 3.2 });
    this.line(seat[0] - s * 0.1, seat[1] - 3, seat[0] + s * 0.08, seat[1] - 3, { strokeWidth: 4 });
    return { seat: [seat[0], seat[1] - 4], bars: [head[0] - s * 0.05, head[1] - s * 0.11], bb };
  }

  cyclist(x, b, s, o = {}) {
    const k = this.bike(x, b, s, o.frame || C.green);
    const hip = k.seat, sh = [hip[0] + s * 0.36, hip[1] - s * 0.3], hd = [sh[0] + s * 0.12, sh[1] - s * 0.1];
    const jacket = o.jacket || C.gray, pants = o.pants || C.black;
    // far leg
    const knee2 = [k.bb[0] + s * 0.16, hip[1] + s * 0.2];
    this.limb(hip[0], hip[1], knee2[0], knee2[1], s * 0.1, pants); this.limb(knee2[0], knee2[1], k.bb[0] + s * 0.1, k.bb[1] + s * 0.08, s * 0.08, pants);
    // torso
    this.limb(hip[0] - s * 0.02, hip[1] + s * 0.02, sh[0], sh[1], s * 0.22, jacket);
    if (o.backpack) this.limb(hip[0] + s * 0.02, hip[1] - s * 0.14, sh[0] - s * 0.06, sh[1] + s * 0.02, s * 0.14, o.backpack);
    // near leg
    const knee = [k.bb[0] + s * 0.02, hip[1] + s * 0.14];
    this.limb(hip[0], hip[1] + 2, knee[0], knee[1], s * 0.11, pants); this.limb(knee[0], knee[1], k.bb[0] - s * 0.08, k.bb[1] + s * 0.1, s * 0.085, pants);
    this.ellipse(k.bb[0] - s * 0.07, k.bb[1] + s * 0.12, s * 0.14, s * 0.06, C.ink, { strokeWidth: 1 });
    // arm
    this.limb(sh[0] - s * 0.02, sh[1] + s * 0.04, k.bars[0], k.bars[1] + 2, s * 0.085, o.sleeve || jacket);
    this.circle(k.bars[0], k.bars[1] + 2, s * 0.07, C.skin, { strokeWidth: 1 });
    this.head(hd[0], hd[1], s * 0.09, { hat: 'helmet', hatColor: o.helmet || C.teal, hairLong: o.hairLong });
  }

  tubeRider(cx, cy, w, o = {}) {
    this.ellipse(cx, cy, w, w * 0.42, o.tube || C.orange, { strokeWidth: 2.2 });
    this.ellipse(cx, cy - w * 0.04, w * 0.56, w * 0.19, o.hole || '#b8622a', { strokeWidth: 1.5 });
    if (o.label) this.text(o.label, cx + w * 0.08, cy + w * 0.12, w * 0.075, undefined, C.paper);
    const hip = [cx - w * 0.04, cy - w * 0.06], sh = [cx - w * 0.2, cy - w * 0.3], hd = [cx - w * 0.26, cy - w * 0.4];
    const knee = [cx + w * 0.16, cy - w * 0.3], foot = [cx + w * 0.3, cy - w * 0.12];
    const jacket = o.jacket || C.black, pants = o.pants || C.yellow;
    this.limb(hip[0], hip[1], knee[0], knee[1], w * 0.11, pants); this.limb(knee[0], knee[1], foot[0], foot[1], w * 0.09, pants);
    this.ellipse(foot[0] + w * 0.03, foot[1] + w * 0.01, w * 0.1, w * 0.05, C.ink, { strokeWidth: 1 });
    this.limb(hip[0], hip[1], sh[0], sh[1], w * 0.17, jacket);
    this.limb(sh[0] + w * 0.04, sh[1] + w * 0.04, hip[0] + w * 0.12, hip[1] - w * 0.04, w * 0.07, jacket);
    if (o.armUp !== false) { const hnd = [sh[0] - w * 0.27, sh[1] - w * 0.12]; this.limb(sh[0], sh[1], hnd[0], hnd[1], w * 0.07, jacket); this.circle(hnd[0], hnd[1], w * 0.06, o.gloves || C.black, { strokeWidth: 1 }); }
    this.head(hd[0], hd[1], w * 0.065, { hat: o.hat || 'beanie', hatColor: o.hatColor || C.gray, hair: o.hair });
  }

  // ---------- text ----------
  text(str, x, y, size, font = TITLE_FONT, fill = C.ink, anchor = 'middle', maxW = 9999, ls = 0) {
    const opt = { letterSpacing: ls };
    let w = font.getAdvanceWidth(str, size, opt) - ls * size; if (w > maxW) { size *= maxW / w; w = maxW; }
    const sx = anchor === 'middle' ? x - w / 2 : x;
    const p = font.getPath(str, sx, y, size, opt); p.fill = fill;
    this.raw(`<path d="${p.toPathData(1)}" fill="${fill}"/>`);
    return size;
  }
}

// Badge: circular vignette + ribbon with title and date. scene(sk) draws inside the circle (center 300,290 r 262).
function badge(id, title, date, seed, scene) {
  const sk = new Sketch(seed * 97 + 11);
  const CX = 300, CY = 290, R = 262;
  sk.raw(`<g clip-path="url(#clip-${id})">`);
  scene(sk, { CX, CY, R });
  sk.raw('</g>');
  // border: two loose ink circles
  sk.circle(CX, CY, R * 2, 'none', { strokeWidth: 3.2, roughness: 0.9 });
  sk.circle(CX, CY, R * 2 + 14, 'none', { strokeWidth: 1.4, roughness: 1.2 });
  // ribbon
  const y0 = 552, y1 = 630, ww = 250;
  sk.poly([[CX - ww - 46, y0 + 16], [CX - ww + 6, y0 + 16], [CX - ww + 6, y1 + 12], [CX - ww - 46, y1 + 12], [CX - ww - 22, (y0 + y1) / 2 + 14]], C.ribbonEnd, { strokeWidth: 2 });
  sk.poly([[CX + ww + 46, y0 + 16], [CX + ww - 6, y0 + 16], [CX + ww - 6, y1 + 12], [CX + ww + 46, y1 + 12], [CX + ww + 22, (y0 + y1) / 2 + 14]], C.ribbonEnd, { strokeWidth: 2 });
  sk.poly([[CX - ww, y0], [CX + ww, y0], [CX + ww, y1], [CX - ww, y1]], C.ribbon, { strokeWidth: 2.4 });
  if (THEME === 'map') {
    sk.text(title.toUpperCase(), CX, y0 + 40, 30, CAPS_FONT, C.paper, 'middle', ww * 2 - 44, 0.14);
    sk.text(date.toUpperCase(), CX, y1 - 12, 15, CAPS_FONT_LIGHT, C.paper, 'middle', ww * 2 - 70, 0.16);
  } else {
    sk.text(title, CX, y0 + 44, 44, TITLE_FONT, C.paper, 'middle', ww * 2 - 34);
    sk.text(date, CX, y1 - 9, 21, SUB_FONT, C.paper, 'middle', ww * 2 - 60);
  }
  return applyTheme(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 660" width="600" height="660">
<title>${title} - ${date}</title>
<defs><clipPath id="clip-${id}"><circle cx="${CX}" cy="${CY}" r="${R}"/></clipPath></defs>
<circle cx="${CX}" cy="${CY}" r="${R}" fill="${C.paper}"/>
${sk.els.join('\n')}
</svg>`);
}

module.exports = { Sketch, badge, C, TITLE_FONT, SUB_FONT, CAPS_FONT, CAPS_FONT_LIGHT };
