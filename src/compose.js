// Builds the draft poster: the base map + pins, leader lines and sketch badges.
const fs = require('fs');
const { CAPS_FONT, CAPS_FONT_LIGHT, C } = require('./lib');
const META = require('./meta.json');
const R = 6378137, W = 2576, H = 1932, FRAME = [96, 96, 2479, 1578];
const fwd = (lat, lon) => [R * lon * Math.PI / 180, R * Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360))];
// control points: peak triangles on the base map (lat, lon, px, py)
const CP = [[38.5416, -105.987, 1213.9, 778.0], [38.56666, -105.93529, 1941.6, 342.0], [38.55861, -105.91029, 2289.4, 488.5]];
function fit(xs, ys) { const n = xs.length, mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n;
  let num = 0, den = 0; xs.forEach((x, i) => { num += (x - mx) * (ys[i] - my); den += (x - mx) ** 2; }); const a = num / den; return [a, my - a * mx]; }
const M = CP.map(c => fwd(c[0], c[1]));
const [ax, bx] = fit(M.map(m => m[0]), CP.map(c => c[2])), [ay, by] = fit(M.map(m => m[1]), CP.map(c => c[3]));
const px = (lat, lon) => { const m = fwd(lat, lon); return [ax * m[0] + bx, ay * m[1] + by]; };
const ll = (x, y) => { const mx = (x - bx) / ax, my = (y - by) / ay; return [(2 * Math.atan(Math.exp(my / R)) - Math.PI / 2) * 180 / Math.PI, mx / R * 180 / Math.PI]; };
const PTS = JSON.parse(fs.readFileSync(__dirname + '/places.json', 'utf8')).reduce((o, p) => (o[p.n] = [p.lat, p.lon], o), {});
const SALIDA = [38.5347, -105.9989];
const ON = { '05': [300, 640], '07': [1290, 430], '09': [1545, 700], '02': [960, 1370] }; // badge circle centres on the map
const OFF = { '06': 205, '03': 435, '01': 665, '08': 895, '04': 1700, '11': 1990, '12': 2290 }; // x centres in the bottom margin
const S_ON = 0.40, S_OFF = 0.33;
const compass = (b) => ['north', 'north-northeast', 'northeast', 'east-northeast', 'east', 'east-southeast', 'southeast', 'south-southeast', 'south', 'south-southwest', 'southwest', 'west-southwest', 'west', 'west-northwest', 'northwest', 'north-northwest'][Math.round(b / 22.5) % 16];
function txt(str, x, y, size, font, fill, ls = 0.12) { const o = { letterSpacing: ls }; const w = font.getAdvanceWidth(str, size, o) - ls * size;
  return `<path d="${font.getPath(str, x - w / 2, y, size, o).toPathData(1)}" fill="${fill}"/>`; }
const inner = (file) => fs.readFileSync(`${__dirname}/${process.env.SKDIR || 'out/svg'}/${file}.svg`, 'utf8').replace(/^<svg[^>]*>\s*<title>[^<]*<\/title>/, '').replace(/<\/svg>\s*$/, '');
const base64 = fs.readFileSync(process.argv[2]).toString('base64');
const layers = { lines: [], pins: [], badges: [], notes: [] }, rows = [];
for (const m of META) {
  const n = m.file.slice(0, 2), p = PTS[n];
  let pin = null, inside = false, miles = '', dir = '';
  if (p) { pin = px(p[0], p[1]); inside = pin[0] >= FRAME[0] && pin[0] <= FRAME[2] && pin[1] >= FRAME[1] && pin[1] <= FRAME[3];
    const dx = (p[1] - SALIDA[1]) * 111320 * Math.cos(38.53 * Math.PI / 180), dy = (p[0] - SALIDA[0]) * 110950;
    miles = Math.hypot(dx, dy) / 1609.34; dir = compass((Math.atan2(dx, dy) * 180 / Math.PI + 360) % 360); }
  let cx, cy, s;
  if (inside) { [cx, cy] = ON[n]; s = S_ON;
    const d = Math.hypot(pin[0] - cx, pin[1] - cy), r = 262 * s;
    layers.lines.push(`<line x1="${pin[0].toFixed(1)}" y1="${pin[1].toFixed(1)}" x2="${(cx + (pin[0] - cx) * r / d).toFixed(1)}" y2="${(cy + (pin[1] - cy) * r / d).toFixed(1)}" stroke="${C.ink}" stroke-width="2.2" stroke-linecap="round"/>`);
    layers.pins.push(`<g id="pin-${n}"><circle cx="${pin[0].toFixed(1)}" cy="${pin[1].toFixed(1)}" r="9" fill="${C.ink}" stroke="${C.paper}" stroke-width="3"/></g>`);
  } else { cx = OFF[n]; cy = 1622 + 290 * S_OFF; s = S_OFF;
    const ab = dir.split('-').map(w => w.replace('north', 'N').replace('south', 'S').replace('east', 'E').replace('west', 'W')).join('');
    const note = p ? `OFF MAP · ${Math.round(miles)} MI ${ab}` : 'LOCATION NEEDED';
    layers.notes.push(txt(note, cx, 1622 + 660 * S_OFF + 28, 14, CAPS_FONT_LIGHT, C.ink, 0.14)); }
  layers.badges.push(`<g id="badge-${n}" transform="translate(${(cx - 300 * s).toFixed(1)},${(cy - 290 * s).toFixed(1)}) scale(${s})">${inner(m.file)}</g>`);
  rows.push([n, m.title, p ? p[0].toFixed(5) : '', p ? p[1].toFixed(5) : '', p ? (inside ? 'on map' : 'off map') : 'location needed',
    pin && inside ? pin[0].toFixed(0) : '', pin && inside ? pin[1].toFixed(0) : '', pin && inside ? (100 * (pin[0] - FRAME[0]) / (FRAME[2] - FRAME[0])).toFixed(1) : '', pin && inside ? (100 * (pin[1] - FRAME[1]) / (FRAME[3] - FRAME[1])).toFixed(1) : '',
    p ? miles.toFixed(1) : '', dir, cx.toFixed(0), cy.toFixed(0), (524 * s).toFixed(0)]);
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<title>Salida wall map - draft with sketches</title>
<g id="base-map"><image x="0" y="0" width="${W}" height="${H}" xlink:href="data:image/jpeg;base64,${base64}"/></g>
<g id="leader-lines">${layers.lines.join('\n')}</g>
<g id="pins">${layers.pins.join('\n')}</g>
<g id="badges">${layers.badges.join('\n')}</g>
<g id="off-map-notes">${layers.notes.join('\n')}</g>
</svg>`;
fs.writeFileSync(process.argv[3], svg);
const csv = [['number', 'title', 'latitude', 'longitude', 'status', 'pin_x_px', 'pin_y_px', 'pin_x_pct_of_map_frame', 'pin_y_pct_of_map_frame', 'miles_from_salida', 'direction_from_salida', 'draft_badge_centre_x_px', 'draft_badge_centre_y_px', 'draft_badge_diameter_px'], ...rows]
  .map(r => r.map(v => /[",]/.test(v) ? `"${String(v).replace(/"/g, '""')}"` : v).join(',')).join('\n') + '\n';
fs.writeFileSync(process.argv[4], csv);
const nw = ll(FRAME[0], FRAME[1]), se = ll(FRAME[2], FRAME[3]);
console.log(JSON.stringify({ north: nw[0], west: nw[1], south: se[0], east: se[1], mPerPx: Math.cos(38.53 * Math.PI / 180) / ax }));
console.log(csv);
