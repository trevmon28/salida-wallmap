// node render.js [ids...] -> writes out/svg/<file>.svg
const fs = require('fs');
const { badge } = require('./lib');
const S = require('./scenes');
const META = require('./meta.json');
const OUT = process.env.OUT || 'out';
fs.mkdirSync(`${__dirname}/${OUT}/svg`, { recursive: true });
const want = process.argv.slice(2);
for (const m of META) {
  if (want.length && !want.includes(m.id)) continue;
  if (!S[m.id]) continue;
  const svg = badge(m.id, m.title, m.date, parseInt(m.id.slice(1)), S[m.id]);
  fs.writeFileSync(`${__dirname}/${OUT}/svg/${m.file}.svg`, svg);
  console.log(m.file, (svg.length / 1024).toFixed(0) + ' KB');
}
