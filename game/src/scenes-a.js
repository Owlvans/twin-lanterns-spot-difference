// scenes-a.js — first three paintings: Harbour Dawn, Night Market, Glass Garden.
// Each painter takes v(id): true when this panel is the twin and that difference applies.

import {
  PALETTE as P, skyGradient, disc, ring, ellipse, box, roundedBox, triangle,
  line, starField, glowDisc, paperLantern, bunting, litWindow, roundTree,
  bird, cloud, catSilhouette, flowerPatch, seeded,
} from './art-kit.js';

export function drawHarbourDawn(ctx, v) {
  skyGradient(ctx, 560, 420, [[0, '#155263'], [0.42, '#2e7f8c'], [0.66, '#e8a75c'], [0.72, '#f7c873']]);
  starField(ctx, 560, 120, 26, 11, 'rgba(253,243,221,0.55)');
  glowDisc(ctx, 392, 128, 30, 'rgba(255,217,138,0.85)');            // rising sun
  disc(ctx, 392, 128, 27, '#ffe9b0');
  cloud(ctx, 150, 62, 0.9, 'rgba(253,243,221,0.75)');
  cloud(ctx, 470, 48, 0.7, 'rgba(253,243,221,0.6)');
  bird(ctx, 250, 84, 1); bird(ctx, 292, 66, 0.8); bird(ctx, 212, 104, 0.7);
  if (v('extra-bird')) bird(ctx, 438, 92, 1.05);                      // DIFF: one more gull

  // distant headland + shore houses
  ctx.fillStyle = '#1b4a5a';
  ctx.beginPath(); ctx.moveTo(330, 262); ctx.quadraticCurveTo(450, 208, 560, 238);
  ctx.lineTo(560, 300); ctx.lineTo(330, 300); ctx.closePath(); ctx.fill();
  const houses = [[408, 232, '#fdf3dd'], [452, 222, '#f2d8a7'], [498, 230, '#fdf3dd']];
  houses.forEach(([hx, hy, wall], i) => {
    box(ctx, hx, hy, 40, 34, wall);
    triangle(ctx, hx - 5, hy, hx + 45, hy, hx + 20, hy - 20, P.coralDark);
    litWindow(ctx, hx + 6, hy + 10, 11, 13, i !== 1);
    litWindow(ctx, hx + 23, hy + 10, 11, 13, i === 1 ? !v('house-window') : true);
  });

  // sea
  skyGradient(ctx, 560, 420, [[0.7, 'rgba(0,0,0,0)'], [0.705, '#14606e'], [1, '#0b3542']]);
  const rnd = seeded(7);
  for (let i = 0; i < 46; i++) {
    const y = 302 + rnd() * 104, x = rnd() * 540, len = 14 + rnd() * 42;
    line(ctx, x, y, x + len, y, `rgba(255,217,138,${0.1 + rnd() * 0.3})`, 2.4);
  }
  ellipse(ctx, 392, 330, 46, 7, 'rgba(255,217,138,0.35)');

  // lighthouse on rocks (left)
  ellipse(ctx, 84, 306, 78, 26, '#12333f');
  ellipse(ctx, 60, 292, 44, 20, '#1b4a5a');
  ctx.fillStyle = P.cream;
  ctx.beginPath(); ctx.moveTo(62, 296); ctx.lineTo(72, 128); ctx.lineTo(100, 128); ctx.lineTo(110, 296);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = P.coral;
  ctx.beginPath(); ctx.moveTo(66, 248); ctx.lineTo(69, 206); ctx.lineTo(103, 206); ctx.lineTo(106, 248);
  ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(70, 168); ctx.lineTo(72, 140); ctx.lineTo(100, 140); ctx.lineTo(102, 168);
  ctx.closePath(); ctx.fill();
  box(ctx, 64, 116, 44, 14, P.ink);
  if (!v('lamp-room')) glowDisc(ctx, 86, 100, 13, 'rgba(255,217,138,0.95)');
  roundedBox(ctx, 72, 86, 28, 30, 4, v('lamp-room') ? '#17333f' : P.amberSoft); // DIFF: lamp lit / dark
  triangle(ctx, 66, 88, 106, 88, 86, 62, P.coralDark);
  disc(ctx, 86, 58, 4, P.amber);
  litWindow(ctx, 80, 224, 12, 15, true, P.ink);
  box(ctx, 78, 268, 16, 28, P.woodDark);

  // main fishing boat (centre)
  const bx = 292, by = 292;
  line(ctx, bx, by - 118, bx, by - 6, P.woodDark, 5);                  // mast
  triangle(ctx, bx + 4, by - 112, bx + 4, by - 18, bx + 74, by - 18,
    v('sail-colour') ? P.mint : P.coral);                              // DIFF: sail colour
  triangle(ctx, bx - 4, by - 104, bx - 4, by - 18, bx - 56, by - 18, P.cream);
  if (v('mast-flag')) triangle(ctx, bx, by - 122, bx, by - 106, bx + 30, by - 114, P.tealLight);
  else triangle(ctx, bx, by - 122, bx, by - 106, bx + 30, by - 114, P.amber); // DIFF: flag colour
  ctx.fillStyle = P.wood;
  ctx.beginPath(); ctx.moveTo(bx - 78, by); ctx.lineTo(bx + 86, by);
  ctx.lineTo(bx + 58, by + 34); ctx.lineTo(bx - 48, by + 34); ctx.closePath(); ctx.fill();
  box(ctx, bx - 78, by - 6, 164, 9, P.coralDark);
  roundedBox(ctx, bx - 34, by - 30, 44, 26, 4, P.cream);
  litWindow(ctx, bx - 26, by - 24, 12, 13, true);
  disc(ctx, bx + 34, by - 14, 9, P.amber); ring(ctx, bx + 34, by - 14, 9, P.cream, 3);
  ellipse(ctx, bx + 4, by + 44, 92, 8, 'rgba(253,243,221,0.18)');

  // small boat + buoy
  ctx.fillStyle = P.teal;
  ctx.beginPath(); ctx.moveTo(452, 322); ctx.lineTo(522, 322); ctx.lineTo(504, 342); ctx.lineTo(468, 342);
  ctx.closePath(); ctx.fill();
  line(ctx, 486, 322, 486, 278, P.woodDark, 4);
  triangle(ctx, 490, 282, 490, 318, 518, 318, P.cream);
  disc(ctx, 196, 330, 13, v('buoy-colour') ? P.amber : P.coral);       // DIFF: buoy colour
  box(ctx, 183, 326, 26, 7, P.cream);
  ellipse(ctx, 196, 346, 24, 4.5, 'rgba(253,243,221,0.25)');

  // foreground dock with lantern posts and the harbour cat
  box(ctx, 0, 382, 560, 38, '#3d2c1c');
  for (let x = 8; x < 560; x += 46) line(ctx, x, 382, x - 10, 420, 'rgba(0,0,0,0.35)', 3);
  box(ctx, 0, 378, 560, 8, P.wood);
  for (const px of [150, 520]) {
    box(ctx, px - 4, 316, 8, 66, P.woodDark);
    if (!(px === 150 && v('dock-lantern'))) paperLantern(ctx, px, 300, 17); // DIFF: lantern gone
  }
  if (!v('dock-cat')) catSilhouette(ctx, 448, 368, 1.05);              // DIFF: cat gone
  roundedBox(ctx, 238, 352, 40, 28, 3, P.wood);
  line(ctx, 238, 366, 278, 366, P.woodDark, 3);
  disc(ctx, 308, 368, 13, P.wood); ring(ctx, 308, 368, 8, P.woodDark, 3); ring(ctx, 308, 368, 13, P.woodDark, 2);
}

export function drawNightMarket(ctx, v) {
  skyGradient(ctx, 560, 420, [[0, '#0a2436'], [0.55, '#123c4b'], [1, '#1a4a54']]);
  starField(ctx, 560, 190, 70, 23);
  if (v('moon-shape')) {                                               // DIFF: crescent / full moon
    disc(ctx, 492, 58, 24, P.amberSoft);
    disc(ctx, 503, 50, 21, '#0d2c40');
  } else {
    glowDisc(ctx, 492, 58, 20, 'rgba(255,217,138,0.8)');
    disc(ctx, 492, 58, 23, P.amberSoft);
    disc(ctx, 484, 52, 4.5, 'rgba(200,150,80,0.5)'); disc(ctx, 500, 66, 3.4, 'rgba(200,150,80,0.5)');
  }
  // rooftops behind the stalls
  const roofs = [[-10, 150, 150], [128, 128, 170], [286, 146, 150], [424, 122, 160]];
  roofs.forEach(([rx, ry, rw], i) => {
    box(ctx, rx, ry, rw, 160, i % 2 ? '#14384a' : '#10303f');
    triangle(ctx, rx - 8, ry, rx + rw + 8, ry, rx + rw / 2, ry - 44, '#0a2436');
    for (let wy = 0; wy < 2; wy++) for (let wx = 0; wx < 3; wx++) {
      const lit = (wx + wy + i) % 3 !== 0;
      const isDiff = i === 1 && wx === 2 && wy === 0;
      litWindow(ctx, rx + 22 + wx * 46, ry + 24 + wy * 52, 20, 26, isDiff ? !v('roof-window') : lit, '#0a2436');
    }
  });
  if (!v('roof-cat')) catSilhouette(ctx, 356, 118, 0.95, '#06161f');   // DIFF: cat on the roof

  // strings of lanterns across the lane
  bunting(ctx, 6, 96, 280, 66, 44, 9, [P.coral, P.amber, P.mint, P.cream]);
  bunting(ctx, 280, 66, 554, 100, 44, 9, [P.mint, P.cream, P.coral, P.amber]);
  const lanternRow = [[70, 128], [150, 142], [232, 128], [330, 124], [412, 140], [492, 126]];
  lanternRow.forEach(([lx, ly], i) => {
    line(ctx, lx, ly - 34, lx, ly - 16, 'rgba(253,243,221,0.6)', 2);
    if (!(i === 3 && v('string-lantern'))) paperLantern(ctx, lx, ly, 16, i % 2 ? P.coral : P.amber); // DIFF
  });

  // ground
  box(ctx, 0, 356, 560, 64, '#2a1f18');
  for (let x = 0; x < 560; x += 56) ellipse(ctx, x + 28, 392, 30, 9, 'rgba(253,243,221,0.06)');

  drawStall(ctx, 36, 196, v, 'left');
  drawStall(ctx, 322, 196, v, 'right');

  // centre signpost
  box(ctx, 272, 238, 9, 124, P.woodDark);
  roundedBox(ctx, 238, 224, 78, 34, 8, P.wood);
  ctx.fillStyle = P.cream; ctx.font = 'bold 21px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(v('sign-glyph') ? '★' : '☾', 277, 249);                  // DIFF: sign glyph
  paperLantern(ctx, 277, 196, 15);
}

function drawStall(ctx, x, y, v, side) {
  const awningA = side === 'left' ? (v('awning-colour') ? P.tealLight : P.coral) : P.amber;
  for (let i = 0; i < 6; i++) {                                        // striped awning
    ctx.fillStyle = i % 2 ? P.cream : awningA;
    ctx.beginPath();
    ctx.moveTo(x + i * 34, y); ctx.lineTo(x + i * 34 + 34, y);
    ctx.lineTo(x + i * 34 + 26, y + 38); ctx.lineTo(x + i * 34 - 8, y + 38);
    ctx.closePath(); ctx.fill();
    disc(ctx, x + i * 34 + 9, y + 40, 10, i % 2 ? P.cream : awningA);
  }
  box(ctx, x + 6, y + 38, 8, 128, P.woodDark);
  box(ctx, x + 188, y + 38, 8, 128, P.woodDark);
  box(ctx, x - 2, y + 118, 206, 14, P.wood);                            // counter
  box(ctx, x + 4, y + 132, 194, 34, '#4a3220');

  if (side === 'left') {
    // fruit crates: oranges become plums in the twin
    for (let c = 0; c < 3; c++) {
      const cx = x + 16 + c * 62;
      roundedBox(ctx, cx, y + 92, 54, 28, 3, P.wood);
      const fruit = c === 1 && v('fruit-colour') ? P.plum : [P.amber, P.coral, '#7fb069'][c];
      for (let f = 0; f < 6; f++) disc(ctx, cx + 10 + (f % 3) * 17, y + 90 - Math.floor(f / 3) * 13, 9, fruit);
    }
    paperLantern(ctx, x + 178, y + 72, 13, P.mint);
  } else {
    // jars and bottles; one jar vanishes in the twin
    const jars = [[26, P.mint], [58, P.amber], [90, P.coral], [122, P.tealLight], [154, P.amberSoft]];
    jars.forEach(([jx, colour], i) => {
      if (i === 2 && v('missing-jar')) return;                          // DIFF: jar gone
      roundedBox(ctx, x + jx, y + 78, 24, 40, 7, colour);
      box(ctx, x + jx + 6, y + 70, 12, 9, P.woodDark);
      ellipse(ctx, x + jx + 8, y + 92, 4, 12, 'rgba(255,255,255,0.4)');
    });
    // hanging spice sacks
    for (let s = 0; s < 3; s++) {
      const sx = x + 44 + s * 56;
      line(ctx, sx, y + 40, sx, y + 56, P.woodDark, 2.4);
      ellipse(ctx, sx, y + 66, 15, 12, [P.coralDark, P.amber, P.leaf][s]);
    }
    if (v('extra-sack')) {                                             // DIFF: fourth sack appears
      line(ctx, x + 172, y + 40, x + 172, y + 56, P.woodDark, 2.4);
      ellipse(ctx, x + 172, y + 66, 15, 12, P.plum);
    }
  }
}

export function drawGlassGarden(ctx, v) {
  skyGradient(ctx, 560, 420, [[0, '#bfe3dd'], [0.5, '#e6f2df'], [1, '#fdf3dd']]);
  glowDisc(ctx, 84, 66, 22, 'rgba(255,217,138,0.9)');
  cloud(ctx, 430, 58, 0.85, 'rgba(255,255,255,0.85)');
  cloud(ctx, 250, 40, 0.6, 'rgba(255,255,255,0.7)');
  // glass dome arcs
  ctx.strokeStyle = 'rgba(20,96,110,0.4)'; ctx.lineWidth = 3;
  for (const r of [150, 215, 280]) {
    ctx.beginPath(); ctx.arc(280, 420, r + 60, Math.PI, Math.PI * 2); ctx.stroke();
  }
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI + (i / 6) * Math.PI;
    line(ctx, 280 + Math.cos(a) * 120, 420 + Math.sin(a) * 120,
      280 + Math.cos(a) * 340, 420 + Math.sin(a) * 340, 'rgba(20,96,110,0.28)', 2.4);
  }
  // lawn + path
  box(ctx, 0, 322, 560, 98, '#79b473');
  ellipse(ctx, 280, 420, 330, 66, '#8ac184');
  ctx.fillStyle = P.sand;
  ctx.beginPath(); ctx.moveTo(238, 420); ctx.lineTo(266, 330); ctx.lineTo(294, 330); ctx.lineTo(326, 420);
  ctx.closePath(); ctx.fill();
  for (let i = 0; i < 4; i++) ellipse(ctx, 281, 348 + i * 20, 15 + i * 3, 5.5, '#d9b878');

  roundTree(ctx, 74, 336, 1.25);
  roundTree(ctx, 492, 332, 1.1, '#4da463');
  if (!v('tree-apples')) {                                             // DIFF: apples on the tree
    for (const [ax, ay] of [[52, 262], [88, 248], [104, 282], [66, 292], [92, 306]]) disc(ctx, ax, ay, 6, P.coral);
  }
  // birdhouse on a post
  box(ctx, 448, 252, 7, 74, P.woodDark);
  roundedBox(ctx, 430, 214, 44, 40, 4, v('birdhouse-colour') ? P.tealLight : P.amber); // DIFF
  triangle(ctx, 424, 216, 480, 216, 452, 190, P.coralDark);
  disc(ctx, 452, 232, 8, P.ink);
  line(ctx, 440, 246, 464, 246, P.woodDark, 3.4);
  if (v('birdhouse-bird')) bird(ctx, 452, 206, 0.8, P.coralDark);      // DIFF: bird arrives

  // fountain (centre)
  ellipse(ctx, 280, 330, 74, 17, '#9fd4d9');
  ellipse(ctx, 280, 326, 74, 17, '#c4e8ec');
  box(ctx, 272, 272, 16, 56, '#b8c9c4');
  ellipse(ctx, 280, 272, 34, 10, '#c4e8ec');
  box(ctx, 276, 238, 8, 36, '#b8c9c4');
  disc(ctx, 280, 232, 9, '#c4e8ec');
  ctx.strokeStyle = 'rgba(90,170,190,0.85)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (const dir of [-1, 1]) {
    if (dir === 1 && v('fountain-spray')) continue;                    // DIFF: right spray stops
    ctx.beginPath(); ctx.moveTo(280, 228);
    ctx.quadraticCurveTo(280 + dir * 34, 246, 280 + dir * 44, 320); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(280, 262);
    ctx.quadraticCurveTo(280 + dir * 46, 282, 280 + dir * 58, 324); ctx.stroke();
  }
  if (!v('fountain-duck')) {                                           // DIFF: duck in the fountain
    ellipse(ctx, 238, 322, 15, 9, P.amberSoft);
    disc(ctx, 251, 314, 7.5, P.amberSoft);
    triangle(ctx, 257, 314, 266, 317, 257, 319, P.coral);
    disc(ctx, 253, 312, 1.8, P.ink);
  }

  // bench, watering can, pots
  box(ctx, 96, 356, 96, 9, P.wood); box(ctx, 96, 338, 96, 8, P.wood);
  box(ctx, 102, 365, 8, 22, P.woodDark); box(ctx, 178, 365, 8, 22, P.woodDark);
  box(ctx, 102, 346, 7, 14, P.woodDark); box(ctx, 179, 346, 7, 14, P.woodDark);
  if (!v('bench-book')) {                                              // DIFF: book left on the bench
    roundedBox(ctx, 132, 344, 30, 12, 2, P.coral);
    box(ctx, 145, 344, 3, 12, P.cream);
  }
  const canColour = v('can-colour') ? P.coral : P.tealLight;           // DIFF: watering-can colour
  roundedBox(ctx, 368, 362, 38, 28, 6, canColour);
  triangle(ctx, 368, 374, 340, 356, 368, 362, canColour);
  disc(ctx, 338, 354, 7, canColour);
  ctx.strokeStyle = canColour; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(387, 360, 15, Math.PI, Math.PI * 2); ctx.stroke();

  const pots = [[210, P.coral], [330, P.amber], [500, P.tealLight]];
  pots.forEach(([px, colour], i) => {
    ctx.fillStyle = '#b4633a';
    ctx.beginPath(); ctx.moveTo(px - 17, 392); ctx.lineTo(px + 17, 392);
    ctx.lineTo(px + 12, 418); ctx.lineTo(px - 12, 418); ctx.closePath(); ctx.fill();
    box(ctx, px - 19, 384, 38, 9, '#96502e');
    for (let leafI = 0; leafI < 5; leafI++) {
      const a = -Math.PI / 2 + (leafI - 2) * 0.5;
      ellipse(ctx, px + Math.cos(a) * 15, 376 + Math.sin(a) * 13, 12, 5.5, P.leaf, a);
    }
    if (!(i === 1 && v('pot-flower'))) disc(ctx, px, 358, 7, colour);  // DIFF: centre flower gone
  });

  flowerPatch(ctx, 120, 404, 9, 31, [P.coral, P.amber, '#e58bb1']);
  flowerPatch(ctx, 452, 408, 8, 47, [P.amber, '#e58bb1', P.cream]);
  // butterflies
  drawButterfly(ctx, 176, 150, v('butterfly-colour') ? P.mint : '#e58bb1'); // DIFF: wing colour
  drawButterfly(ctx, 392, 118, P.amber);
  if (v('extra-butterfly')) drawButterfly(ctx, 300, 84, P.coral);      // DIFF: third butterfly
}

function drawButterfly(ctx, x, y, colour) {
  ellipse(ctx, x - 10, y - 5, 11, 7, colour, -0.6);
  ellipse(ctx, x + 10, y - 5, 11, 7, colour, 0.6);
  ellipse(ctx, x - 8, y + 6, 8, 5.5, colour, 0.5);
  ellipse(ctx, x + 8, y + 6, 8, 5.5, colour, -0.5);
  ellipse(ctx, x, y, 3, 10, P.ink);
  line(ctx, x, y - 9, x - 7, y - 17, P.ink, 1.8);
  line(ctx, x, y - 9, x + 7, y - 17, P.ink, 1.8);
}
