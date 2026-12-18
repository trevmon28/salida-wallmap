// Draft 2: wider map (Monarch Pass to Salida) with pins, leader lines, labels and sketch badges.
const fs = require('fs');
const { CAPS_FONT, CAPS_FONT_LIGHT, C } = require('./lib');
const META = require('./meta.json');
const R = 6378137, W = 2576, H = 1932, FRAME = [96, 96, 2479, 1578];
const BB = [-11845507.0, 4636878.0, -11793186.9, 4669416.2];
const fwd = (lat, lon) => [R * lon * Math.PI / 180, R * Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360))];
const px = (lat, lon) => { const m = fwd(lat, lon); return [FRAME[0] + (m[0] - BB[0]) / (BB[2] - BB[0]) * (FRAME[2] - FRAME[0]), FRAME[1] + (BB[3] - m[1]) / (BB[3] - BB[1]) * (FRAME[3] - FRAME[1])]; };
const PTS = { '01': [38.42770, -106.17070], '02': [38.50200, -106.02700], '03': [38.45420, -106.27700], '04': [38.59720, -106.19690], '05': [38.56005, -106.03755],
  '06': [38.51191, -106.33315], '07': [38.54727, -105.99366], '08': [38.42722, -106.14585], '09': [38.54161, -105.98709], '11': [38.61920, -106.23930] };
const ON = { '11': [740, 330], '04': [1400, 270], '06': [270, 740], '03': [520, 1330], '01': [1080, 1240], '08': [1660, 1300], '02': [1840, 1120], '05': [1750, 400], '07': [2170, 300], '09': [2340, 990] };
const S_ON = 0.36;
function txt(str, x, y, size, font, fill, ls = 0.12, rot = 0) { const o = { letterSpacing: ls }; const w = font.getAdvanceWidth(str, size, o) - ls * size;
  return `<path d="${font.getPath(str, x - w / 2, y, size, o).toPathData(1)}" fill="${fill}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''}/>`; }
const halo = (s) => s.replace('<path ', `<path stroke="${C.paper}" stroke-width="6" stroke-linejoin="round" opacity="0.85" `).replace(/fill="[^"]*"/, `fill="${C.paper}"`) + s;
const inner = (file) => fs.readFileSync(`${__dirname}/v2/svg/${file}.svg`, 'utf8').replace(/^<svg[^>]*>\s*<title>[^<]*<\/title>/, '').replace(/<\/svg>\s*$/, '');
const L = { lines: [], pins: [], badges: [], labels: [] }, rows = [];
// labels
const peak = (name, sub, lat, lon, dx = 0, dy = 0) => { const [x, y] = px(lat, lon);
  L.labels.push(`<path d="M${x - 8},${y + 6} L${x},${y - 8} L${x + 8},${y + 6} Z" fill="${C.ink}"/>`, halo(txt(name, x + dx, y + 32 + dy, 19, CAPS_FONT, C.ink, 0.16)), sub ? halo(txt(sub, x + dx, y + 52 + dy, 13, CAPS_FONT_LIGHT, C.ink, 0.16)) : ''); };
peak('MOUNT SHAVANO', '14,231 FT', 38.6192, -106.2393, 150, -22);
peak('MOUNT OURAY', '13,971 FT', 38.4228, -106.2248);
peak('MONARCH PASS', '11,312 FT', 38.4967, -106.3256, 0, 6);
const town = (name, lat, lon, dx, dy, size = 20) => { const [x, y] = px(lat, lon); L.labels.push(halo(txt(name, x + dx, y + dy, size, CAPS_FONT, C.ink, 0.2))); };
town('SALIDA', 38.5347, -105.9989, -105, 112, 26); town('PONCHA SPRINGS', 38.5128, -106.0772, 0, 66, 17);
// continental divide (approximate, traced along the crest)
const DIV = [[38.634, -106.392], [38.607, -106.376], [38.585, -106.384], [38.565, -106.372], [38.548, -106.36], [38.527, -106.352], [38.505, -106.345], [38.4967, -106.3256], [38.4745, -106.306], [38.4619, -106.2889], [38.455, -106.2735], [38.44, -106.271], [38.422, -106.262], [38.4056, -106.252]].map(p => px(p[0], p[1]));
L.labels.push(`<polyline points="${DIV.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${C.ink}" stroke-width="2.4" stroke-dasharray="3 9" stroke-linecap="round" opacity="0.8"/>`);
{ const [x, y] = px(38.572, -106.392); L.labels.push(halo(txt('CONTINENTAL DIVIDE', x, y + 60, 15, CAPS_FONT_LIGHT, C.ink, 0.3, 80))); }
for (const m of META) {
  const n = m.file.slice(0, 2), p = PTS[n], pin = px(p[0], p[1]), [cx, cy] = ON[n], s = S_ON, r = 262 * s, d = Math.hypot(pin[0] - cx, pin[1] - cy);
  L.lines.push(`<line x1="${pin[0].toFixed(1)}" y1="${pin[1].toFixed(1)}" x2="${(cx + (pin[0] - cx) * r / d).toFixed(1)}" y2="${(cy + (pin[1] - cy) * r / d).toFixed(1)}" stroke="${C.ink}" stroke-width="2.2" stroke-linecap="round"/>`);
  L.pins.push(`<circle id="pin-${n}" cx="${pin[0].toFixed(1)}" cy="${pin[1].toFixed(1)}" r="8" fill="${C.ink}" stroke="${C.paper}" stroke-width="3"/>`);
  L.badges.push(`<g id="badge-${n}" transform="translate(${(cx - 300 * s).toFixed(1)},${(cy - 290 * s).toFixed(1)}) scale(${s})">${inner(m.file)}</g>`);
  rows.push([n, m.title, p[0].toFixed(5), p[1].toFixed(5), pin[0].toFixed(0), pin[1].toFixed(0), (100 * (pin[0] - FRAME[0]) / (FRAME[2] - FRAME[0])).toFixed(1), (100 * (pin[1] - FRAME[1]) / (FRAME[3] - FRAME[1])).toFixed(1), cx, cy, (524 * s).toFixed(0)]);
}
const title = [txt('SALIDA', W / 2, 1765, 120, CAPS_FONT, C.ink, 0.32), txt('COLORADO', W / 2, 1822, 30, CAPS_FONT_LIGHT, C.ink, 0.42), txt('38.5347° N · 105.9989° W', W / 2, 1872, 22, CAPS_FONT_LIGHT, C.ink, 0.3),
  txt('DRAFT BASE: TERRAIN ESRI WORLD HILLSHADE · ROADS AND STREAMS U.S. CENSUS TIGER', 560, 1566, 11, CAPS_FONT_LIGHT, C.ink, 0.1)];
const base64 = fs.readFileSync(process.argv[2]).toString('base64');
fs.writeFileSync(process.argv[3], `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<title>Salida wall map - draft 2 (wider area) with sketches</title>
<g id="base-map"><image x="0" y="0" width="${W}" height="${H}" xlink:href="data:image/jpeg;base64,${base64}"/></g>
<g id="map-labels">${L.labels.join('\n')}</g>
<g id="title">${title.join('\n')}</g>
<g id="leader-lines">${L.lines.join('\n')}</g>
<g id="pins">${L.pins.join('\n')}</g>
<g id="badges">${L.badges.join('\n')}</g>
</svg>`);
fs.writeFileSync(process.argv[4], [['number', 'title', 'latitude', 'longitude', 'pin_x_px', 'pin_y_px', 'pin_x_pct_of_map_frame', 'pin_y_pct_of_map_frame', 'draft_badge_centre_x_px', 'draft_badge_centre_y_px', 'draft_badge_diameter_px'], ...rows]
  .map(r => r.map(v => /[",]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : v).join(',')).join('\n') + '\n');
