const { C } = require('./lib');

const S = {};

S.s01 = (s) => { // Christmas tree hunt, snow, aspens, spruce, 4 people, truck
  s.rect(0, 0, 600, 600, C.sky);
  s.cloud(400, 110, 120, 30);
  s.mountains(360, [[250, 360], [330, 318], [400, 300], [470, 312], [530, 290], [610, 300]], C.farMtn, 0.28);
  s.mountains(372, [[300, 372], [380, 345], [460, 352], [540, 336], [610, 345]], C.midMtn);
  s.poly([[-10, 378], [610, 360], [610, 610], [-10, 610]], C.snow, { strokeWidth: 1.6 });
  // background trees
  s.spruce(330, 372, 120, 50, C.forestDark); s.spruce(470, 360, 90, 38, C.forestDark); s.spruce(505, 362, 110, 44, C.forest);
  for (const [x, h, l] of [[45, 300, -6], [85, 270, 8], [118, 320, -10], [190, 290, 6], [228, 250, -4]]) s.aspen(x, 382, h, 10, l);
  s.spruce(150, 384, 210, 80, C.forestDark);
  // ski/tire tracks in snow
  s.curve([[0, 440], [200, 430], [420, 416], [610, 404]], { stroke: C.snowShade, strokeWidth: 3 });
  s.curve([[0, 455], [210, 446], [430, 432], [610, 420]], { stroke: C.snowShade, strokeWidth: 3 });
  // truck tailgate at right
  s.poly([[520, 382], [610, 378], [610, 455], [528, 452]], C.gray, { strokeWidth: 1.8 });
  s.poly([[528, 452], [610, 455], [610, 470], [532, 468]], C.black, { strokeWidth: 1.4 });
  for (const y of [398, 414, 430]) s.line(532, y, 606, y - 2, { strokeWidth: 1 });
  // snow shadows
  s.shade([[90, 512], [470, 500], [520, 530], [120, 545]], '#9fb7cc', { hachureGap: 6 });
  // the tree
  s.spruce(262, 518, 300, 175, C.forest, 8);
  s.shade([[262, 230], [345, 505], [262, 505]], C.forestDark, { hachureGap: 5, hachureAngle: 60 });
  // people
  s.person(168, 512, 158, { jacket: C.navy, pants: C.black, hat: 'antlers', armR: [205, 455], puffy: true });
  s.person(372, 515, 205, { jacket: C.black, pants: C.navy, hat: 'beanie', hatColor: C.olive, armL: [310, 395], armR: [412, 440], shades: true });
  s.person(416, 505, 222, { jacket: C.black, pants: C.black, hat: 'cap', hatColor: C.black, armL: [395, 430], shades: true, armsBehind: true });
  s.person(456, 518, 182, { jacket: C.maroon, pants: C.black, hat: 'elf', armL: [428, 420], armR: [480, 455], shades: true });
};

S.s02 = (s) => { // Salida Mountain Trails map sign, kid with helmet pointing
  s.rect(0, 0, 600, 600, '#d9e6ea');
  s.mountains(330, [[-10, 300], [90, 268], [180, 290], [300, 255], [420, 285], [520, 260], [610, 280]], C.farMtn2);
  s.poly([[-10, 330], [610, 320], [610, 610], [-10, 610]], C.dryGrass, { strokeWidth: 1.4 });
  for (const [x, y, w] of [[60, 350, 36], [140, 345, 30], [480, 342, 34], [560, 350, 40], [40, 520, 60], [120, 560, 50], [560, 520, 60]]) s.bush(x, y, w, C.sage);
  // posts
  s.poly([[92, 140], [112, 140], [114, 560], [90, 560]], C.wood, { strokeWidth: 1.8 });
  s.poly([[488, 140], [508, 140], [510, 560], [486, 560]], C.wood, { strokeWidth: 1.8 });
  // frame
  s.poly([[80, 120], [520, 120], [522, 440], [78, 440]], C.wood, { strokeWidth: 2.2 });
  s.poly([[100, 140], [500, 140], [500, 420], [100, 420]], '#eef3f2', { strokeWidth: 1.8 });
  for (const [y, a] of [[200, 10], [236, 14], [330, 12], [362, 16], [392, 10]]) s.curve([[100, y], [180, y - a], [260, y + a], [340, y - a], [420, y + a], [500, y]], { stroke: '#c9d8dc', strokeWidth: 1.2 });
  s.poly([[352, 336], [440, 340], [438, 354], [350, 350]], C.red, { strokeWidth: 1, stroke: C.paper });
  // logo
  s.poly([[118, 168], [160, 150], [202, 168], [160, 186]], C.red, { strokeWidth: 1.2 });
  s.text('SALIDA', 160, 166, 13, undefined, C.paper); s.text('TRAILS', 160, 179, 11, undefined, C.paper);
  s.text('Salida', 330, 168, 22, undefined, C.ink);
  // river + trails
  s.curve([[420, 140], [440, 200], [470, 240], [500, 260]], { stroke: '#4f9fcf', strokeWidth: 4 });
  s.curve([[130, 280], [170, 262], [210, 286], [250, 270], [300, 300], [340, 286], [380, 318], [410, 300]], { stroke: C.red, strokeWidth: 3 });
  s.curve([[230, 262], [262, 240], [300, 262], [330, 248], [360, 280]], { stroke: C.blue, strokeWidth: 3 });
  s.curve([[390, 300], [420, 250], [448, 220], [462, 250], [440, 330]], { stroke: C.navy, strokeWidth: 3 });
  s.curve([[350, 320], [330, 360], [300, 400]], { stroke: C.orange, strokeWidth: 3 });
  s.curve([[150, 300], [130, 330], [160, 352]], { stroke: C.teal, strokeWidth: 3 });
  s.curve([[100, 392], [200, 380], [310, 398], [420, 372], [500, 390]], { stroke: C.purple, strokeWidth: 2, strokeLineDash: [6, 6] });
  // you are here
  s.text('YOU ARE HERE', 150, 245, 15, undefined, C.red);
  s.line(162, 252, 182, 272, { stroke: C.red, strokeWidth: 2.4 }); s.poly([[182, 272], [172, 270], [180, 262]], C.red, { strokeWidth: 1 });
  s.circle(186, 276, 9, C.red, { strokeWidth: 1.2 });
  // kid in helmet, pointing at the arrow
  s.person(395, 650, 310, { jacket: C.navy, pants: C.black, hat: 'helmet', hatColor: '#6f8fb8', armL: [300, 330], armElbows: [[318, 412]], wide: 0.27 });
  s.line(296, 326, 280, 306, { strokeWidth: 3.2 });
};

S.s03 = (s) => { // Monarch Crest: alpine ridge singletrack, two riders, big clouds
  s.rect(0, 0, 600, 600, '#b9d4e3');
  s.cloud(30, 190, 250, 90); s.cloud(250, 150, 300, 110); s.cloud(420, 250, 200, 70); s.cloud(60, 270, 160, 50);
  s.mountains(360, [[-10, 330], [70, 300], [150, 322], [230, 296], [300, 318], [380, 290], [450, 312], [530, 286], [610, 305]], C.farMtn, 0.25);
  s.mountains(375, [[-10, 352], [100, 338], [200, 356], [330, 334], [440, 352], [610, 340]], C.midMtn);
  s.poly([[-10, 372], [150, 380], [350, 400], [610, 426], [610, 610], [-10, 610]], '#a9b979', { strokeWidth: 1.6 });
  for (const [x, y] of [[60, 420], [130, 470], [500, 520], [560, 470], [90, 540], [420, 560], [260, 440]]) s.line(x, y, x + 8, y - 10, { stroke: C.forest, strokeWidth: 1.3 });
  // singletrack winding up to the right
  s.poly([[-10, 552], [200, 545], [340, 540], [420, 515], [480, 480], [540, 455], [610, 440], [610, 452], [548, 470], [490, 498], [430, 535], [350, 568], [200, 574], [-10, 582]], C.dirt, { strokeWidth: 1.5 });
  s.spruce(480, 440, 150, 52, C.forestDark); s.spruce(530, 446, 120, 44, C.forest); s.spruce(80, 400, 90, 34, C.forestDark);
  s.bush(40, 470, 60, C.forest); s.bush(470, 600, 90, C.forest);
  s.cyclist(395, 522, 80, { jacket: C.gray, pants: C.black, helmet: C.teal, frame: '#4f6b52', backpack: C.black });
  s.cyclist(150, 562, 165, { jacket: '#c6ccd0', pants: C.black, helmet: C.black, frame: C.red, sleeve: '#c6ccd0', hairLong: C.hair });
};

S.s04 = (s) => { // golden aspens, kid in blue puffy, woman in black, grandma in orange vest
  s.rect(0, 0, 600, 600, '#b8d6e8');
  let rs = 7; const rnd = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 190; i++) { const x = rnd() * 600, y = 20 + rnd() * 330 * (0.4 + 0.6 * rnd()), w = 26 + rnd() * 40;
    if (rnd() < 0.18) continue; s.ellipse(x, y, w, w * 0.7, [C.goldLight, C.gold, '#d9a62e', C.goldLight][i % 4], { strokeWidth: 0.9, roughness: 0.8 }); }
  s.poly([[-10, 430], [200, 420], [400, 425], [610, 432], [610, 610], [-10, 610]], '#d9b866', { strokeWidth: 1.5 });
  s.poly([[240, 610], [280, 470], [330, 430], [360, 430], [400, 470], [470, 610]], '#c9a361', { strokeWidth: 1.2 });
  for (const [x, h, w, l] of [[40, 440, 16, -4], [110, 400, 12, 6], [180, 430, 10, -3], [330, 380, 9, 4], [420, 420, 13, -5], [470, 430, 18, 4], [555, 450, 20, -6], [280, 360, 8, 2]]) s.aspen(x, 440 + (x % 3) * 4, h, w, l);
  let k = 0; for (let y = 450; y < 600; y += 22) for (let x = 20 + (k++ % 2) * 18; x < 590; x += 38) s.ellipse(x + (y % 7), y, 12, 6, (x + y) % 3 ? C.gold : C.goldLight, { strokeWidth: 0.8 });
  s.person(300, 452, 120, { jacket: C.olive, vest: C.orange, pants: C.khaki, hat: 'cap', hatColor: C.pink, shades: true });
  s.person(225, 540, 175, { jacket: C.blue, pants: C.black, hat: 'hair', hair: C.hair, puffy: true, wide: 0.3 });
  s.person(380, 560, 235, { jacket: C.black, pants: C.black, hat: 'hood', hatColor: C.black, lean: -22, armL: [345, 470], armR: [415, 470], feetL: [352, 560], feetR: [430, 558] });
};

S.s05 = (s) => { // Christmas Day group at the house on Falling Springs Rd
  s.rect(0, 0, 600, 600, '#9cc3e2');
  s.cloud(20, 300, 120, 34); s.cloud(470, 140, 110, 30);
  s.cloud(140, 210, 170, 50); s.cloud(380, 250, 130, 36);
  s.mountains(352, [[-10, 300], [40, 262], [90, 285], [140, 248], [190, 276], [240, 262], [290, 300], [340, 330], [400, 342], [610, 348]], C.farMtn, 0.42);
  s.mountains(354, [[-10, 330], [80, 318], [170, 334], [260, 326], [330, 346], [610, 352]], C.midMtn);
  for (const x of [40, 70, 520, 560]) s.bush(x, 360, 40, C.woodDark);
  s.poly([[-10, 356], [610, 352], [610, 460], [-10, 470]], C.dryGrass, { strokeWidth: 1.4 });
  for (let x = 10; x < 600; x += 26) s.line(x, 380 + (x % 5) * 3, x + 4, 368 + (x % 5) * 3, { stroke: '#b59f6a', strokeWidth: 1.2 });
  s.poly([[-10, 470], [610, 458], [610, 610], [-10, 610]], C.gravel, { strokeWidth: 1.4 });
  for (let i = 0; i < 70; i++) { const x = (i * 97) % 600, y = 480 + (i * 53) % 120; s.ellipse(x, y, 6, 3, C.rock, { strokeWidth: 0.6 }); }
  // back row
  const back0 = [[110, C.navy, C.denim, 'cap', C.gray, { stripes: C.red }], [160, '#efe6d2', C.black, 'hair', C.hairLight, {}], [205, C.black, C.black, 'cap', C.gray, {}],
    [250, C.black, C.navy, 'hair', C.hair, {}], [292, C.navy, C.black, 'beanie', C.gray, {}], [332, C.black, C.black, 'beanie', C.black, {}], [372, C.maroon, C.navy, 'hair', C.hair, {}],
    [418, C.black, C.gray, 'cap', C.gray, { puffy: true }], [468, C.navy, C.denim, 'hair', C.gray, { vest: C.maroon }]];
  const back = back0.map(([x, ...r]) => [210 + (x - 110) * 0.78, ...r]);
  back.forEach(([x, j, p, hat, hc, extra], i) => s.person(x, 480 - (i % 2) * 4, 150 + (i % 3) * 7, Object.assign({ jacket: j, pants: p, hat, hatColor: hc, hair: hc, shades: i % 2 === 0 }, extra)));
  s.boulder(370, 500, 270, 40, C.rock);
  // front row, sitting/crouching
  s.crouch(260, 506, 80, { jacket: C.black, pants: C.black, hat: 'hair', hair: C.hair });
  s.crouch(318, 506, 76, { jacket: C.black, pants: C.black, hat: 'beanie', hatColor: C.gray });
  s.crouch(380, 507, 80, { jacket: '#9a6a3a', pants: C.denim, hat: 'hair', hair: C.hair });
  s.line(398, 522, 392, 456, { stroke: C.blue, strokeWidth: 7, roughness: 0.5 });
  s.crouch(452, 506, 82, { jacket: C.red, pants: C.black, hat: 'hood', hatColor: C.red, shades: true });
  s.line(478, 522, 472, 456, { stroke: C.yellow, strokeWidth: 7, roughness: 0.5 });
  s.dog(510, 510, 40, C.black);
};

S.s06 = (s) => { // tubing at Monarch Mountain
  s.rect(0, 0, 600, 600, C.snow);
  for (let x = 20; x < 600; x += 34) s.spruce(x, 140 + (x % 4) * 6, 110 + (x % 5) * 10, 40, x % 3 ? C.forestDark : C.forest);
  s.poly([[-10, 150], [610, 120], [610, 610], [-10, 610]], C.snow, { strokeWidth: 1.4 });
  // fence + hut
  s.poly([[60, 170], [150, 160], [150, 250], [60, 256]], C.wood, { strokeWidth: 1.8 });
  s.poly([[52, 172], [96, 140], [158, 162]], C.woodDark, { strokeWidth: 1.6 });
  s.poly([[74, 266], [124, 262], [124, 292], [74, 296]], C.red, { strokeWidth: 1.4 });
  s.text('STAY SEATED', 99, 283, 12, undefined, C.paper);
  s.poly([[380, 150], [560, 130], [560, 160], [380, 178]], '#5f86b8', { strokeWidth: 1.4, fillStyle: 'hachure', hachureGap: 6 });
  // tow rope
  s.line(170, 600, 520, 150, { strokeWidth: 1.6 });
  for (const [x, y] of [[300, 433], [420, 278]]) s.line(x, y, x, y + 70, { strokeWidth: 3 });
  // queue of people with tubes
  for (const [x, c] of [[330, C.navy], [360, C.black], [392, C.red], [420, C.black], [455, C.blue]]) s.person(x, 300 - (x - 330) * 0.35, 78, { jacket: c, pants: C.black, hat: 'beanie', hatColor: C.gray });
  s.ellipse(440, 300, 46, 16, C.red, { strokeWidth: 1.2 }); s.ellipse(330, 318, 46, 16, C.orange, { strokeWidth: 1.2 });
  // shadows
  s.shade([[60, 560], [380, 540], [420, 580], [80, 600]], '#9fb7cc');
  // blue tube behind, orange tube in front
  s.tubeRider(420, 405, 170, { tube: C.blue, hole: C.navy, jacket: C.navy, pants: C.black, hat: 'beanie', hatColor: C.gray });
  s.tubeRider(235, 468, 270, { tube: C.orange, label: 'MONARCH', jacket: C.black, pants: C.yellow, hat: 'hair', hair: C.hair });
};

S.s07 = (s) => { // hilltop view over Salida, stormy sky, three people from behind
  s.rect(0, 0, 600, 600, '#c3ccd3');
  s.cloud(-20, 160, 300, 110, undefined, '#e4e7ea'); s.cloud(220, 120, 280, 90, undefined, '#d3d8dd'); s.cloud(380, 210, 260, 80, undefined, '#e9ebed');
  s.mountains(300, [[-10, 282], [60, 262], [120, 276], [200, 240], [260, 262], [330, 232], [400, 258], [470, 238], [540, 262], [610, 250]], C.farMtn, 0.3);
  s.poly([[-10, 300], [610, 296], [610, 372], [-10, 380]], C.field, { strokeWidth: 1.4 });
  for (let y = 306; y < 372; y += 14) s.line(-10, y, 610, y - 3, { stroke: '#93a45e', strokeWidth: 1 });
  // town grid
  for (let i = 0; i < 36; i++) { const x = 60 + (i % 12) * 40 + (i * 7) % 13, y = 330 + Math.floor(i / 12) * 14;
    s.poly([[x, y], [x + 16, y], [x + 16, y + 8], [x, y + 8]], i % 3 ? C.town : C.roof, { strokeWidth: 0.8 }); }
  s.poly([[-10, 380], [610, 372], [610, 610], [-10, 610]], '#d9c79e', { strokeWidth: 1.4 });
  for (const [x, y, w] of [[50, 410, 70], [140, 400, 46], [480, 404, 60], [560, 420, 80], [30, 520, 100], [570, 540, 100], [420, 430, 40]]) s.bush(x, y, w, C.forestDark);
  s.boulder(500, 600, 120, 50, C.rock);
  // three from behind: man blue hoodie + cap, woman pink cap, woman long brown hair
  s.person(205, 600, 250, { jacket: '#6f8fb0', pants: C.black, hat: 'cap', hatColor: C.black, back: true });
  s.person(305, 610, 205, { jacket: '#3f9ad0', pants: C.navy, hat: 'cap', hatColor: C.pink, back: true });
  s.person(395, 600, 235, { jacket: C.black, pants: C.denim, hat: 'hair', hair: C.hair, hairLong: C.hair, back: true });
};

S.s08 = (s) => { // O'Haver Lake: kid paddling in green inflatable kayak, pines on shore
  s.rect(0, 0, 600, 600, '#8fc0e6');
  s.cloud(40, 170, 180, 40); s.cloud(380, 150, 160, 36);
  s.poly([[-10, 330], [610, 326], [610, 346], [-10, 350]], C.dryGrass, { strokeWidth: 1.2 });
  for (let x = 10; x < 600; x += 30) s.pine(x + (x % 7), 336, 80 + (x % 4) * 14, x % 2 ? C.forestDark : C.forest);
  s.poly([[-10, 344], [610, 340], [610, 610], [-10, 610]], C.water, { strokeWidth: 1.4 });
  for (let i = 0; i < 26; i++) { const x = (i * 83) % 560 + 20, y = 360 + (i * 37) % 150; s.line(x, y, x + 30, y, { stroke: '#e8f2f6', strokeWidth: 1.6 }); }
  // kayak (green inflatable), seen from the back seat
  s.poly([[20, 610], [200, 470], [300, 430], [400, 470], [580, 610]], '#3f7f62', { strokeWidth: 2.2 });
  s.poly([[110, 610], [240, 490], [300, 465], [360, 490], [490, 610]], '#d7d9cf', { strokeWidth: 1.6 });
  // paddle across
  s.line(40, 470, 560, 455, { strokeWidth: 6, roughness: 0.5 });
  s.poly([[20, 450], [70, 452], [72, 490], [24, 494]], C.blue, { strokeWidth: 1.6 });
  s.poly([[530, 436], [580, 434], [584, 472], [532, 474]], C.blue, { strokeWidth: 1.6 });
  // kid from behind in blue life vest, cap backward
  s.person(300, 640, 250, { jacket: '#2f7bd0', pants: C.black, hat: 'cap', hatColor: C.gray, back: true, armL: [200, 468], armR: [400, 464], wide: 0.34, noLegs: true, torsoBottom: 620 });
  s.line(260, 548, 340, 548, { stroke: '#b9bcc0', strokeWidth: 6, roughness: 0.4 }); s.line(262, 585, 338, 585, { stroke: '#b9bcc0', strokeWidth: 6, roughness: 0.4 });
  s.line(300, 520, 300, 610, { stroke: '#b9bcc0', strokeWidth: 6, roughness: 0.4 });
};

S.s09 = (s) => { // New Year's Eve on Tenderfoot "S" Mountain at dusk
  s.raw('<defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fa4c2"/><stop offset="0.45" stop-color="#c9c3cf"/><stop offset="0.75" stop-color="#f1cfb5"/></linearGradient></defs>');
  s.raw('<rect x="0" y="0" width="600" height="300" fill="url(#dusk)"/>');
  s.mountains(300, [[-10, 250], [50, 220], [110, 236], [170, 206], [230, 226], [300, 198], [370, 220], [440, 204], [510, 228], [610, 214]], '#7f97b6', 0.45);
  s.poly([[-10, 300], [610, 296], [610, 420], [-10, 430]], '#b7aca0', { strokeWidth: 1.3 });
  for (let i = 0; i < 70; i++) { const x = 15 + (i * 61) % 580, y = 316 + (i * 37) % 96;
    s.circle(x, y, 5, '#f5d35a', { stroke: 'none' }); if (i % 3 === 0) s.poly([[x - 9, y + 4], [x + 9, y + 4], [x + 9, y + 11], [x - 9, y + 11]], '#d9d0c2', { strokeWidth: 0.7 }); }
  s.curve([[-10, 420], [200, 404], [380, 390], [610, 372]], { stroke: C.waterDeep, strokeWidth: 5 });
  // deck + railing
  s.poly([[-10, 470], [610, 440], [610, 610], [-10, 610]], C.wood, { strokeWidth: 1.6 });
  for (let y = 490; y < 610; y += 18) s.line(-10, y, 610, y - 30, { strokeWidth: 1, stroke: C.woodDark });
  s.line(-10, 430, 610, 400, { strokeWidth: 5, stroke: C.woodDark });
  for (const x of [40, 180, 320, 460, 590]) s.line(x, 428 - x * 0.05, x, 470 - x * 0.05, { strokeWidth: 4, stroke: C.woodDark });
  // group
  s.person(300, 560, 230, { jacket: C.black, pants: '#8a8f96', hat: 'hair', hair: C.hair });
  s.person(240, 540, 230, { jacket: C.black, pants: C.black, hat: 'hair', hair: C.hair });
  s.person(395, 520, 175, { jacket: '#8ec3e6', pants: C.black, hat: 'hair', hair: C.goldLight, armR: [470, 450], vest: C.purple });
  s.person(150, 600, 260, { jacket: C.black, pants: C.black, hat: 'hair', hair: C.hair });
  s.person(195, 590, 220, { jacket: '#f0d6dc', pants: C.black, hat: 'cap', hatColor: C.white, hairLong: C.hair });
  s.person(345, 610, 170, { jacket: C.navy, pants: C.black, hat: 'hair', hair: C.hair });
  s.person(110, 660, 250, { jacket: C.teal, pants: C.black, hat: 'beanie', hatColor: C.woodDark, puffy: true, noLegs: true, torsoBottom: 620 });
  s.person(470, 660, 250, { jacket: C.black, pants: C.black, hat: 'cap', hatColor: '#c9b8e0', hairLong: C.hairLight, noLegs: true, torsoBottom: 620 });
};

S.s10 = (s) => { // hike above Buena Vista: man and boy from behind, Mt. Princeton
  s.rect(0, 0, 600, 600, '#8ec1ea');
  s.cloud(60, 160, 230, 60); s.cloud(300, 130, 250, 70); s.cloud(-20, 240, 150, 40);
  s.mountains(300, [[-10, 296], [60, 286], [120, 268], [180, 252], [230, 226], [272, 204], [300, 186], [328, 202], [356, 194], [400, 220], [450, 240], [500, 258], [560, 266], [610, 276]], '#8a9fb4', 0.5);
  s.shade([[300, 190], [356, 196], [470, 300], [330, 300]], '#5f7590', { hachureGap: 6, hachureAngle: 70 });
  s.poly([[-10, 298], [610, 290], [610, 380], [-10, 390]], '#c8c39a', { strokeWidth: 1.3 });
  for (const [x, y] of [[90, 330], [150, 340], [400, 320], [460, 334], [520, 326]]) s.poly([[x, y], [x + 14, y], [x + 14, y + 8], [x, y + 8]], C.town, { strokeWidth: 0.8 });
  s.poly([[300, 330], [350, 328], [350, 350], [300, 352]], '#e9e6dc', { strokeWidth: 1.2 });
  for (const x of [306, 316, 326, 336]) s.line(x, 334, x, 348, { strokeWidth: 0.8 });
  s.poly([[-10, 390], [610, 380], [610, 610], [-10, 610]], '#dccaa6', { strokeWidth: 1.4 });
  s.poly([[120, 610], [230, 470], [300, 430], [360, 440], [330, 520], [380, 610]], '#e8dcc2', { strokeWidth: 1.1 });
  for (const [x, y, w] of [[60, 420, 70], [470, 420, 110], [540, 470, 120], [30, 500, 110], [430, 520, 80]]) s.bush(x, y, w, x > 400 ? C.forest : C.forestDark);
  s.pine(520, 430, 170, C.forestDark);
  s.boulder(90, 470, 100, 60, '#c9b9a2'); s.boulder(450, 590, 90, 40, '#c9b9a2'); s.boulder(170, 600, 70, 30, '#c9b9a2');
  // man (green shirt, khaki pants, gray cap) and boy (straw hat, gray hoodie), from behind
  s.person(225, 600, 290, { jacket: '#5f7a4f', pants: C.khaki, hat: 'cap', hatColor: C.black, back: true, armR: [282, 470] });
  s.person(300, 612, 175, { jacket: '#5b6670', pants: C.black, hat: 'straw', back: true });
};


S.s02 = (s) => { // Methodist Mountain ride: three riders on a ridge trail
  s.rect(0, 0, 600, 600, '#dfe5e6');
  s.cloud(40, 150, 240, 60); s.cloud(300, 120, 260, 70);
  s.mountains(330, [[-10, 300], [80, 290], [170, 270], [260, 282], [340, 250], [420, 236], [500, 222], [560, 240], [610, 250]], C.farMtn);
  s.mountains(345, [[-10, 330], [120, 318], [240, 326], [360, 300], [470, 310], [610, 300]], C.midMtn);
  s.poly([[-10, 345], [610, 335], [610, 610], [-10, 610]], C.dryGrass, { strokeWidth: 1.5 });
  for (const [x, y, w] of [[430, 372, 70], [520, 380, 90], [585, 400, 80], [330, 366, 44]]) s.bush(x, y, w, C.forestDark);
  for (const [x, y, w] of [[560, 520, 90], [470, 470, 50], [60, 400, 50]]) s.bush(x, y, w, C.sage);
  s.poly([[150, 610], [250, 500], [330, 440], [420, 400], [450, 404], [380, 452], [330, 520], [300, 610]], C.dirt, { strokeWidth: 1.5 });
  s.cyclist(400, 452, 70, { jacket: C.black, pants: C.black, helmet: C.gray, frame: C.forestDark });
  s.cyclist(215, 560, 150, { jacket: C.blue, pants: C.woodDark, helmet: C.white, frame: C.olive, backpack: C.gray });
  s.person(120, 690, 400, { jacket: C.blue, pants: C.black, hat: 'helmet', hatColor: C.navy, wide: 0.3, noLegs: true, torsoBottom: 640 });
};

S.s11 = (s) => { // Mt. Shavano hike: family at the trailhead by the truck
  s.rect(0, 0, 600, 600, '#cfe0ea');
  s.cloud(60, 110, 200, 50); s.cloud(330, 90, 220, 60);
  s.mountains(300, [[-10, 290], [120, 250], [230, 190], [300, 150], [360, 185], [450, 240], [610, 280]], C.farMtn, 0.3);
  for (const [x, h, w] of [[40, 230, 80], [520, 250, 90], [580, 200, 70], [330, 170, 60]]) s.spruce(x, 360, h, w, C.forestDark);
  for (const [x, h, l] of [[110, 250, -4], [170, 280, 5], [240, 240, -3], [420, 270, 4], [470, 230, -5]]) s.aspen(x, 362, h, 9, l, C.green);
  s.poly([[-10, 356], [610, 350], [610, 610], [-10, 610]], C.gravel, { strokeWidth: 1.5 });
  for (let i = 0; i < 60; i++) { const x = (i * 97) % 600, y = 380 + (i * 53) % 220; s.ellipse(x, y, 6, 3, C.rock, { strokeWidth: 0.6 }); }
  // pickup truck, rear view
  s.poly([[170, 300], [400, 296], [410, 440], [160, 444]], C.gray, { strokeWidth: 2 });
  s.poly([[200, 250], [372, 248], [392, 300], [180, 302]], C.black, { strokeWidth: 1.8 });
  s.poly([[214, 262], [360, 260], [372, 294], [202, 296]], C.navy, { strokeWidth: 1.2 });
  s.poly([[160, 360], [182, 360], [182, 410], [160, 412]], C.red, { strokeWidth: 1.2 }); s.poly([[388, 358], [410, 358], [410, 408], [388, 410]], C.red, { strokeWidth: 1.2 });
  s.line(170, 350, 400, 346, { strokeWidth: 1.4 });
  s.ellipse(190, 448, 44, 22, C.black); s.ellipse(382, 446, 44, 22, C.black);
  // family
  s.person(150, 560, 235, { jacket: C.gray, pants: C.olive, hat: 'bucket', hatColor: C.olive, hairLong: C.hairLight, armL: 'hip' });
  s.person(292, 500, 215, { jacket: C.red, pants: C.navy, hat: 'cap', hatColor: C.navy, armL: [238, 360], armR: [352, 356], stripes: C.white });
  s.person(402, 548, 200, { jacket: C.black, pants: C.black, hat: 'hair', hair: C.hair });
  s.person(476, 556, 240, { jacket: '#a9d6d0', pants: C.gray, hat: 'cap', hatColor: C.gray });
  s.person(300, 790, 330, { jacket: C.olive, pants: C.black, hat: 'cap', hatColor: C.khaki, back: false, wide: 0.34, noLegs: true, torsoBottom: 660 });
};
delete S.s10;
S.s12 = (s) => { // Upper Badger Creek hike: creek in a pinon-juniper valley, four hikers on the trail
  s.rect(0, 0, 600, 600, '#d6e4ea');
  s.cloud(30, 140, 200, 50); s.cloud(330, 110, 230, 60);
  s.mountains(290, [[-10, 270], [90, 240], [180, 262], [280, 226], [380, 250], [470, 230], [610, 256]], C.farMtn, 0.2);
  s.poly([[-10, 286], [610, 284], [610, 360], [-10, 360]], C.sage, { strokeWidth: 1.2 });
  s.poly([[-10, 300], [90, 262], [200, 300], [260, 330], [-10, 380]], C.midMtn, { strokeWidth: 1.5 });
  s.poly([[610, 290], [500, 258], [400, 300], [340, 336], [610, 390]], C.midMtn, { strokeWidth: 1.5 });
  s.poly([[-10, 340], [140, 320], [300, 350], [460, 326], [610, 340], [610, 610], [-10, 610]], C.dryGrass, { strokeWidth: 1.5 });
  // creek winding toward the viewer
  s.poly([[290, 352], [312, 352], [340, 400], [300, 450], [380, 520], [420, 610], [300, 610], [282, 530], [228, 456], [270, 402]], C.water, { strokeWidth: 1.5 });
  for (const [x, y] of [[300, 380], [278, 440], [320, 500], [350, 570]]) s.line(x, y, x + 22, y, { stroke: '#e8f2f6', strokeWidth: 1.4 });
  // pinon and juniper on the hillsides
  for (const [x, y, w] of [[60, 350, 44], [130, 340, 36], [200, 372, 30], [430, 352, 40], [520, 346, 48], [570, 372, 34], [40, 470, 70], [560, 470, 80]]) s.bush(x, y, w, x % 3 ? C.forestDark : C.forest);
  for (const [x, b, h] of [[95, 360, 70], [480, 352, 80]]) s.pine(x, b, h, C.forestDark);
  // bighorn sheep on the far ridge
  s.ellipse(470, 238, 22, 11, C.wood, { strokeWidth: 1 }); s.circle(482, 230, 8, C.wood, { strokeWidth: 1 });
  s.curve([[480, 226], [488, 220], [488, 230]], { strokeWidth: 1.6 });
  // trail along the creek
  s.curve([[90, 640], [150, 560], [195, 480], [230, 420], [255, 380]], { stroke: C.dirt, strokeWidth: 20, roughness: 0.6 });
  s.curve([[90, 640], [150, 560], [195, 480], [230, 420], [255, 380]], { stroke: C.ink, strokeWidth: 1, roughness: 0.8 });
  // four hikers walking up the trail, seen from behind
  s.person(238, 416, 58, { jacket: C.red, pants: C.black, hat: 'cap', hatColor: C.gray, back: true, backpack: C.olive });
  s.person(216, 458, 78, { jacket: C.teal, pants: C.khaki, hat: 'hair', hair: C.hair, back: true, hairLong: C.hair });
  s.person(186, 520, 110, { jacket: C.navy, pants: C.black, hat: 'cap', hatColor: C.olive, back: true, backpack: C.woodDark });
  s.person(146, 618, 160, { jacket: C.olive, pants: C.gray, hat: 'bucket', hatColor: C.khaki, back: true, backpack: C.gray });
};
module.exports = S;
