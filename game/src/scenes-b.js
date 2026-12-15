// scenes-b.js — last three paintings: Mountain Cabin, Clocktower Square, Coral Reef.
// Same contract as scenes-a: v(id) is true only on the twin panel for that difference.

import {
  PALETTE as P, skyGradient, disc, ring, ellipse, box, roundedBox, triangle,
  line, starField, glowDisc, paperLantern, bunting, litWindow, pineTree,
  bird, catSilhouette, seeded,
} from './art-kit.js';

export function drawMountainCabin(ctx, v) {
  skyGradient(ctx, 560, 420, [[0, '#10283e'], [0.6, '#1d4a5e'], [1, '#2e6b74']]);
  starField(ctx, 560, 210, 90, 53);
  glowDisc(ctx, 76, 62, 17, 'rgba(255,217,138,0.8)');
  disc(ctx, 76, 62, 20, P.amberSoft);
  disc(ctx, 68, 56, 4, 'rgba(200,150,80,0.5)');
  // aurora ribbons
  for (const [off, colour] of [[0, 'rgba(143,216,207,0.20)'], [26, 'rgba(127,176,105,0.16)']]) {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.moveTo(180, 40 + off);
    ctx.quadraticCurveTo(340, 6 + off, 560, 66 + off);
    ctx.lineTo(560, 104 + off);
    ctx.quadraticCurveTo(340, 44 + off, 180, 82 + off);
    ctx.closePath(); ctx.fill();
  }
  // peaks
  const peaks = [[-30, 300, 150, 120], [120, 300, 290, 84], [300, 300, 430, 130], [420, 300, 580, 96]];
  peaks.forEach(([x1, y1, x2, peakY], i) => {
    triangle(ctx, x1, y1, x2, y1, (x1 + x2) / 2, peakY, i % 2 ? '#274b63' : '#1d3d54');
    const px = (x1 + x2) / 2;
    const capW = 13 + (300 - peakY) * 0.06;
    triangle(ctx, px - capW, peakY + 34, px + capW, peakY + 34, px, peakY, '#eef6f4');
    triangle(ctx, px - capW * 0.5, peakY + 46, px + 3, peakY + 32, px + capW * 0.62, peakY + 46, '#dbe9e6');
  });
  // snowfield
  box(ctx, 0, 296, 560, 124, '#e8f1ee');
  ellipse(ctx, 140, 330, 220, 42, '#f4faf7');
  ellipse(ctx, 450, 356, 200, 46, '#eef6f2');
  const rnd = seeded(61);
  for (let i = 0; i < 60; i++) disc(ctx, rnd() * 560, 300 + rnd() * 116, 1.6, 'rgba(255,255,255,0.9)');

  pineTree(ctx, 44, 330, 1.5); pineTree(ctx, 96, 344, 1.15); pineTree(ctx, 512, 338, 1.4);
  pineTree(ctx, 466, 352, 1.0); pineTree(ctx, 150, 322, 0.9, '#35704c');
  if (!v('tree-star')) {                                               // DIFF: star atop the pine
    glowDisc(ctx, 44, 238, 7, 'rgba(255,217,138,0.9)');
    ctx.fillStyle = P.amber; ctx.font = '22px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('★', 44, 246);
  }
  // baubles on the big pine
  const baubles = [[34, 282, P.coral], [56, 292, P.amber], [44, 306, P.mint], [30, 312, P.amber], [58, 318, P.coral]];
  baubles.forEach(([bx, by, colour], i) => {
    if (i === 2 && v('bauble-colour')) disc(ctx, bx, by, 5.5, P.plum); // DIFF: one bauble recolours
    else disc(ctx, bx, by, 5.5, colour);
  });

  // cabin
  const cx = 216, cy = 252;
  box(ctx, cx, cy, 150, 96, '#6e4525');
  for (let i = 0; i < 5; i++) line(ctx, cx, cy + 16 + i * 18, cx + 150, cy + 16 + i * 18, 'rgba(0,0,0,0.28)', 3);
  triangle(ctx, cx - 22, cy + 4, cx + 172, cy + 4, cx + 75, cy - 66, '#4a3220');
  triangle(ctx, cx - 22, cy + 4, cx + 172, cy + 4, cx + 75, cy - 66, 'rgba(238,246,244,0.0)');
  ctx.strokeStyle = '#eef6f4'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx - 16, cy); ctx.lineTo(cx + 75, cy - 62); ctx.lineTo(cx + 166, cy); ctx.stroke();
  // chimney + smoke
  box(ctx, cx + 112, cy - 58, 20, 38, '#7a4a3a');
  box(ctx, cx + 108, cy - 64, 28, 9, '#eef6f4');
  const puffs = v('smoke-puffs') ? 2 : 4;                              // DIFF: smoke thins out
  for (let i = 0; i < puffs; i++) {
    ellipse(ctx, cx + 124 + i * 13, cy - 78 - i * 17, 11 + i * 4, 8 + i * 3, 'rgba(238,246,244,0.75)');
  }
  litWindow(ctx, cx + 18, cy + 26, 30, 34, !v('cabin-window'));        // DIFF: window goes dark
  litWindow(ctx, cx + 104, cy + 26, 30, 34, true);
  roundedBox(ctx, cx + 62, cy + 34, 30, 62, 4, v('door-colour') ? P.teal : P.coralDark); // DIFF: door
  disc(ctx, cx + 86, cy + 66, 3.4, P.amber);
  ring(ctx, cx + 77, cy + 22, 11, P.leafDark, 6);                      // wreath
  disc(ctx, cx + 77, cy + 12, 4, P.coral); disc(ctx, cx + 68, cy + 28, 4, P.coral);
  if (!v('wreath-bow')) triangle(ctx, cx + 70, cy + 33, cx + 84, cy + 33, cx + 77, cy + 43, P.coral); // DIFF
  paperLantern(ctx, cx + 46, cy + 16, 12);
  paperLantern(ctx, cx + 108, cy + 16, 12, P.coral);

  // woodpile, sled, snowman, footprints
  for (let r = 0; r < 3; r++) for (let cix = 0; cix < 4 - r; cix++) {
    disc(ctx, 402 + cix * 19 + r * 9, 338 - r * 16, 9, '#a9764a');
    ring(ctx, 402 + cix * 19 + r * 9, 338 - r * 16, 5, P.woodDark, 2);
  }
  if (!v('sled')) {                                                    // DIFF: sled vanishes
    line(ctx, 128, 386, 196, 386, P.coralDark, 5);
    line(ctx, 140, 386, 146, 372, P.woodDark, 4); line(ctx, 182, 386, 188, 372, P.woodDark, 4);
    box(ctx, 136, 364, 58, 9, P.coral);
    line(ctx, 194, 368, 222, 356, P.woodDark, 2.6);
  }
  disc(ctx, 478, 392, 24, '#ffffff'); ring(ctx, 478, 392, 24, 'rgba(120,160,175,0.55)', 2.4); disc(ctx, 478, 356, 17, '#ffffff'); ring(ctx, 478, 356, 17, 'rgba(120,160,175,0.55)', 2.2); disc(ctx, 478, 328, 12.5, '#ffffff'); ring(ctx, 478, 328, 12.5, 'rgba(120,160,175,0.55)', 2);
  disc(ctx, 474, 326, 2, P.ink); disc(ctx, 483, 326, 2, P.ink);
  triangle(ctx, 478, 330, 494, 334, 478, 336, '#e07b39');
  if (!v('snowman-hat')) {                                             // DIFF: hat gone
    box(ctx, 460, 314, 36, 6, P.ink); box(ctx, 467, 292, 22, 24, P.ink);
    box(ctx, 467, 308, 22, 6, P.coral);
  }
  const scarf = v('scarf-colour') ? P.tealLight : P.coral;             // DIFF: scarf colour
  box(ctx, 464, 338, 29, 8, scarf); box(ctx, 486, 344, 9, 24, scarf);
  line(ctx, 462, 360, 438, 344, P.woodDark, 4); line(ctx, 494, 360, 518, 342, P.woodDark, 4);
  disc(ctx, 478, 356, 2.6, P.ink); disc(ctx, 478, 368, 2.6, P.ink);
  if (v('extra-prints')) {                                             // DIFF: extra footprints
    for (let i = 0; i < 4; i++) ellipse(ctx, 300 + i * 26, 402 - (i % 2) * 9, 8, 4.5, 'rgba(160,190,200,0.65)', 0.4);
  }
  if (!v('owl')) {                                                     // DIFF: owl in the pine
    ellipse(ctx, 512, 272, 11, 14, '#8a5a38');
    disc(ctx, 507, 266, 4.6, P.cream); disc(ctx, 517, 266, 4.6, P.cream);
    disc(ctx, 507, 266, 2, P.ink); disc(ctx, 517, 266, 2, P.ink);
    triangle(ctx, 509, 272, 515, 272, 512, 277, P.amber);
  }
}

export function drawClocktowerSquare(ctx, v) {
  skyGradient(ctx, 560, 420, [[0, '#2a4a6b'], [0.55, '#7d86a8'], [0.8, '#e8a75c'], [1, '#f2c184']]);
  starField(ctx, 560, 110, 30, 71, 'rgba(253,243,221,0.6)');
  glowDisc(ctx, 96, 300, 26, 'rgba(255,217,138,0.7)');
  bird(ctx, 150, 70, 0.9, '#22384f'); bird(ctx, 196, 52, 0.75, '#22384f');
  if (v('extra-bird')) bird(ctx, 428, 64, 0.95, '#22384f');            // DIFF: third bird

  // row houses
  const row = [[0, 196, 104, '#e8c98f'], [104, 214, 92, '#d98e6a'], [364, 208, 96, '#c9d4c5'], [460, 192, 100, '#e5b8a2']];
  row.forEach(([hx, hy, hw, wall], i) => {
    box(ctx, hx, hy, hw, 150, wall);
    triangle(ctx, hx - 6, hy, hx + hw + 6, hy, hx + hw / 2, hy - 40, '#5b4468');
    for (let wy = 0; wy < 2; wy++) for (let wx = 0; wx < 2; wx++) {
      const isDiff = i === 3 && wx === 0 && wy === 1;
      litWindow(ctx, hx + 16 + wx * (hw - 52), hy + 22 + wy * 56, 20, 28,
        isDiff ? !v('house-window') : (wx + wy + i) % 2 === 0, '#4a3220');
    }
  });

  // clocktower (centre)
  const tx = 232;
  box(ctx, tx, 150, 96, 214, '#cbb59a');
  box(ctx, tx, 150, 96, 14, '#b39a7c');
  for (let i = 0; i < 6; i++) line(ctx, tx, 190 + i * 30, tx + 96, 190 + i * 30, 'rgba(90,70,50,0.25)', 2.4);
  triangle(ctx, tx - 14, 152, tx + 110, 152, tx + 48, 66, P.teal);
  line(ctx, tx + 48, 66, tx + 48, 40, P.ink, 3.4);
  if (v('tower-flag')) triangle(ctx, tx + 48, 40, tx + 48, 56, tx + 82, 48, P.mint);
  else triangle(ctx, tx + 48, 40, tx + 48, 56, tx + 82, 48, P.coral);  // DIFF: flag colour
  disc(ctx, tx + 48, 36, 4.5, P.amber);
  // clock face — hands move in the twin
  glowDisc(ctx, tx + 48, 196, 30, 'rgba(255,217,138,0.55)');
  disc(ctx, tx + 48, 196, 34, P.cream);
  ring(ctx, tx + 48, 196, 34, P.woodDark, 5);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(ctx, tx + 48 + Math.sin(a) * 27, 196 - Math.cos(a) * 27, i % 3 === 0 ? 3 : 1.8, P.ink);
  }
  const hourA = (v('clock-hands') ? 9.2 : 6.05) / 12 * Math.PI * 2;    // DIFF: time changes
  const minA = (v('clock-hands') ? 47 : 3) / 60 * Math.PI * 2;
  line(ctx, tx + 48, 196, tx + 48 + Math.sin(hourA) * 17, 196 - Math.cos(hourA) * 17, P.ink, 5);
  line(ctx, tx + 48, 196, tx + 48 + Math.sin(minA) * 25, 196 - Math.cos(minA) * 25, P.ink, 3.6);
  disc(ctx, tx + 48, 196, 4, P.coralDark);
  litWindow(ctx, tx + 34, 252, 28, 38, true, '#4a3220');
  roundedBox(ctx, tx + 30, 314, 36, 50, 16, P.woodDark);
  if (!v('tower-lanterns')) {                                          // DIFF: lanterns by the door
    paperLantern(ctx, tx + 12, 322, 12); paperLantern(ctx, tx + 84, 322, 12, P.coral);
  }

  // square: cobbles, fountain, stalls of flowers, lamp posts
  box(ctx, 0, 362, 560, 58, '#8d7d6b');
  const rnd = seeded(83);
  for (let i = 0; i < 70; i++) ellipse(ctx, rnd() * 560, 366 + rnd() * 50, 13, 4.6, 'rgba(60,45,35,0.22)');
  bunting(ctx, 8, 168, 232, 128, 40, 8, v('bunting-swap') ? [P.mint, P.cream, P.coral, P.amber] : [P.coral, P.amber, P.mint, P.cream]); // DIFF
  bunting(ctx, 328, 128, 552, 164, 40, 8, [P.cream, P.mint, P.amber, P.coral]);

  for (const lx of [52, 508]) {
    box(ctx, lx - 3, 268, 6, 100, P.ink);
    if (!(lx === 508 && v('lamp-post'))) {                             // DIFF: lamp unlit
      glowDisc(ctx, lx, 254, 13, 'rgba(255,217,138,0.9)');
      disc(ctx, lx, 254, 11, P.amberSoft);
    } else disc(ctx, lx, 254, 11, '#5b6b72');
    triangle(ctx, lx - 15, 246, lx + 15, 246, lx, 230, P.ink);
  }
  // flower cart (left)
  box(ctx, 84, 330, 104, 12, P.wood);
  disc(ctx, 104, 356, 15, P.woodDark); disc(ctx, 168, 356, 15, P.woodDark);
  ring(ctx, 104, 356, 15, P.wood, 3); ring(ctx, 168, 356, 15, P.wood, 3);
  const blooms = [P.coral, P.amber, '#e58bb1', P.cream, P.plum];
  blooms.forEach((colour, i) => {
    const bx = 98 + i * 20;
    if (i === 3 && v('cart-bloom')) return;                            // DIFF: one bouquet gone
    for (let f = 0; f < 5; f++) disc(ctx, bx + (f % 3 - 1) * 7, 318 - Math.floor(f / 3) * 10, 6.5, colour);
    triangle(ctx, bx - 8, 330, bx + 8, 330, bx, 344, '#d9c9a8');
  });
  // bicycle (right)
  const bike = v('bicycle-colour') ? P.coral : P.teal;                 // DIFF: bicycle colour
  ring(ctx, 420, 368, 21, P.ink, 4); ring(ctx, 486, 368, 21, P.ink, 4);
  line(ctx, 420, 368, 452, 336, bike, 5); line(ctx, 452, 336, 486, 368, bike, 5);
  line(ctx, 452, 336, 446, 368, bike, 5); line(ctx, 446, 368, 420, 368, bike, 5);
  line(ctx, 446, 368, 486, 368, bike, 4);
  line(ctx, 486, 368, 492, 332, P.ink, 4); line(ctx, 480, 330, 502, 330, P.ink, 4.4);
  box(ctx, 440, 328, 22, 7, P.woodDark);
  if (!v('bike-basket')) {                                             // DIFF: basket of bread
    roundedBox(ctx, 494, 338, 30, 22, 4, '#b4633a');
    ellipse(ctx, 503, 336, 9, 6, P.sand, -0.4); ellipse(ctx, 516, 336, 9, 6, P.sand, 0.4);
  }
  if (!v('square-cat')) catSilhouette(ctx, 300, 388, 0.95, '#33261c'); // DIFF: cat crosses
  // pigeons
  for (const [px, py] of [[214, 392], [240, 402], [352, 398]]) {
    ellipse(ctx, px, py, 11, 7.5, '#7d86a8');
    disc(ctx, px + 10, py - 6, 5, '#5b6b8c');
    triangle(ctx, px - 10, py - 2, px - 20, py - 8, px - 11, py + 3, '#5b6b8c');
  }
  if (v('extra-pigeon')) {                                             // DIFF: fourth pigeon
    ellipse(ctx, 130, 404, 11, 7.5, '#7d86a8');
    disc(ctx, 140, 398, 5, '#5b6b8c');
    triangle(ctx, 120, 402, 110, 396, 119, 407, '#5b6b8c');
  }
}

export function drawCoralReef(ctx, v) {
  skyGradient(ctx, 560, 420, [[0, '#1d7a86'], [0.55, '#14606e'], [1, '#0b3542']]);
  // sun rays through the water
  ctx.fillStyle = 'rgba(255,243,207,0.13)';
  for (const [rx, rw] of [[60, 54], [190, 38], [330, 64], [470, 40]]) {
    ctx.beginPath(); ctx.moveTo(rx, 0); ctx.lineTo(rx + rw, 0);
    ctx.lineTo(rx + rw + 90, 420); ctx.lineTo(rx + 60, 420); ctx.closePath(); ctx.fill();
  }
  const rnd = seeded(97);
  for (let i = 0; i < 42; i++) {
    const bx = rnd() * 560, by = rnd() * 400;
    ring(ctx, bx, by, 2 + rnd() * 4.5, 'rgba(253,243,221,0.5)', 1.6);
  }
  // sandy floor + rocks
  ellipse(ctx, 280, 446, 360, 74, P.sand);
  ellipse(ctx, 90, 404, 110, 34, '#7d7468');
  ellipse(ctx, 478, 398, 120, 40, '#6b6257');
  ellipse(ctx, 280, 416, 90, 26, '#8d8272');

  drawCoralBranch(ctx, 66, 396, 1.15, P.coral);
  drawCoralBranch(ctx, 508, 388, 1.3, '#e58bb1');
  drawCoralBranch(ctx, 150, 410, 0.8, P.amber);
  if (!v('coral-branch')) drawCoralBranch(ctx, 404, 414, 0.72, P.coral); // DIFF: small coral gone
  // seaweed
  for (const wx of [196, 222, 356, 382]) {
    if (wx === 382 && v('seaweed')) continue;                          // DIFF: seaweed strand gone
    ctx.strokeStyle = P.leaf; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(wx, 420);
    ctx.quadraticCurveTo(wx - 14, 356, wx + 4, 300); ctx.stroke();
    ctx.strokeStyle = '#57a773'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(wx + 8, 420);
    ctx.quadraticCurveTo(wx + 20, 368, wx + 10, 322); ctx.stroke();
  }
  // anemone + clownfish home
  for (let i = 0; i < 9; i++) {
    const a = Math.PI + (i / 8) * Math.PI;
    line(ctx, 262 + Math.cos(a) * 16, 402 + Math.sin(a) * 8,
      262 + Math.cos(a) * 30, 392 + Math.sin(a) * 22, v('anemone') ? P.mint : '#e58bb1', 5); // DIFF
  }
  ellipse(ctx, 262, 404, 26, 11, v('anemone') ? '#3e8e7a' : '#c96b96');

  drawFish(ctx, 150, 120, 1.15, P.amber, v('fish-stripes') ? 1 : 3);   // DIFF: stripes vanish
  drawFish(ctx, 330, 84, 0.9, P.coral, 2);
  drawFish(ctx, 452, 150, 1.0, P.mint, 2, true);
  drawFish(ctx, 96, 224, 0.8, '#7fb6d9', 2);
  drawFish(ctx, 268, 196, 0.72, P.amberSoft, 2, true);
  if (v('extra-fish')) drawFish(ctx, 398, 238, 0.78, '#e58bb1', 2);    // DIFF: extra fish
  // school of tiny fish
  for (let i = 0; i < 7; i++) {
    const sx = 60 + (i % 4) * 26, sy = 52 + Math.floor(i / 4) * 22 + (i % 2) * 6;
    if (i === 5 && v('school-fish')) continue;                         // DIFF: one school fish gone
    drawFish(ctx, sx, sy, 0.34, '#cfe8e2', 0);
  }

  // sea turtle
  const turtleShell = v('turtle-shell') ? P.teal : P.leaf;             // DIFF: shell colour
  ellipse(ctx, 392, 300, 46, 30, turtleShell);
  ellipse(ctx, 392, 296, 34, 21, '#57a773');
  for (const [px, py] of [[374, 290], [394, 284], [410, 296], [386, 306]]) {
    ctx.strokeStyle = 'rgba(11,37,48,0.35)'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(px, py, 9, 0, Math.PI * 2); ctx.stroke();
  }
  disc(ctx, 444, 292, 13, '#7fb069');
  disc(ctx, 449, 289, 2.6, P.ink);
  ellipse(ctx, 362, 326, 17, 8, '#7fb069', 0.6);
  ellipse(ctx, 424, 326, 17, 8, '#7fb069', -0.6);
  if (!v('turtle-rider')) {                                            // DIFF: tiny crab rider
    disc(ctx, 388, 262, 9, P.coral);
    disc(ctx, 384, 254, 2.4, P.ink); disc(ctx, 392, 254, 2.4, P.ink);
    disc(ctx, 374, 258, 6, P.coralDark); disc(ctx, 402, 258, 6, P.coralDark);
  }

  // treasure chest + starfish + shells
  roundedBox(ctx, 96, 356, 72, 44, 6, P.wood);
  ctx.fillStyle = P.woodDark;
  ctx.beginPath(); ctx.arc(132, 358, 36, Math.PI, Math.PI * 2); ctx.fill();
  box(ctx, 126, 330, 12, 70, '#5b6b72');
  roundedBox(ctx, 122, 362, 20, 22, 4, P.amber);
  disc(ctx, 132, 372, 4.4, P.ink);
  if (v('chest-coins')) {                                              // DIFF: coins spill out
    for (const [cx2, cy2] of [[176, 402], [192, 408], [184, 394], [204, 404]]) {
      disc(ctx, cx2, cy2, 7, P.amber); ring(ctx, cx2, cy2, 7, '#c98f2e', 2);
    }
  }
  drawStarfish(ctx, 300, 398, 17, v('starfish-colour') ? P.mint : '#e58bb1'); // DIFF
  drawStarfish(ctx, 468, 352, 12, P.amber);
  for (const [sx, sy] of [[226, 412], [342, 414], [64, 362]]) {
    if (sx === 64 && v('shell')) continue;                             // DIFF: shell gone
    ctx.fillStyle = P.cream;
    ctx.beginPath(); ctx.arc(sx, sy, 11, Math.PI, Math.PI * 2); ctx.closePath(); ctx.fill();
    for (let i = -2; i <= 2; i++) line(ctx, sx, sy, sx + i * 5, sy - 10, 'rgba(160,120,80,0.6)', 1.8);
  }
  // jellyfish
  drawJellyfish(ctx, 492, 84, 1.0, v('bubbles') ? 'rgba(242,176,74,0.92)' : 'rgba(229,139,177,0.9)'); // DIFF: jelly colour
  if (!v('jellyfish')) drawJellyfish(ctx, 236, 96, 0.72, 'rgba(143,216,207,0.9)'); // DIFF: jelly gone
  // anchor half-buried
  ctx.strokeStyle = '#4a5a63'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(516, 300); ctx.lineTo(516, 356); ctx.stroke();
  ctx.beginPath(); ctx.arc(516, 344, 26, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke();
  ring(ctx, 516, 292, 9, '#4a5a63', 5);
  if (v('anchor-rope')) {                                              // DIFF: rope appears
    ctx.strokeStyle = P.sand; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(516, 292);
    ctx.quadraticCurveTo(478, 262, 452, 282); ctx.stroke();
  }
}

function drawCoralBranch(ctx, x, y, s, colour) {
  ctx.strokeStyle = colour; ctx.lineCap = 'round';
  const branch = (bx, by, len, angle, width, depth) => {
    if (depth === 0 || len < 7) { disc(ctx, bx, by, width * 0.75, colour); return; }
    const ex = bx + Math.cos(angle) * len, ey = by + Math.sin(angle) * len;
    ctx.lineWidth = width;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ex, ey); ctx.stroke();
    branch(ex, ey, len * 0.72, angle - 0.45, width * 0.72, depth - 1);
    branch(ex, ey, len * 0.72, angle + 0.42, width * 0.72, depth - 1);
  };
  branch(x, y, 44 * s, -Math.PI / 2, 11 * s, 4);
}

function drawFish(ctx, x, y, s, colour, stripes, flip = false) {
  const dir = flip ? -1 : 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s);
  triangle(ctx, -26, 0, -46, -17, -46, 17, colour);
  ellipse(ctx, 0, 0, 32, 19, colour);
  ellipse(ctx, 4, 6, 24, 11, 'rgba(253,243,221,0.45)');
  triangle(ctx, -4, -16, 12, -16, 4, -27, colour);
  ctx.fillStyle = 'rgba(11,37,48,0.55)';
  for (let i = 0; i < stripes; i++) {
    const sx = -14 + i * 13;
    ctx.beginPath(); ctx.ellipse(sx, 0, 4.6, 17 - Math.abs(i - 1) * 3, 0.18, 0, Math.PI * 2); ctx.fill();
  }
  disc(ctx, 19, -5, 4.6, P.cream);
  disc(ctx, 20.5, -5, 2.6, P.ink);
  ctx.strokeStyle = 'rgba(11,37,48,0.6)'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(27, 3, 5, -0.7, 0.9); ctx.stroke();
  ellipse(ctx, -2, 8, 10, 5.5, 'rgba(11,37,48,0.3)', 0.7);
  ctx.restore();
}

function drawStarfish(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
    const rad = i % 2 ? r * 0.48 : r;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
  disc(ctx, x, y, r * 0.2, 'rgba(253,243,221,0.7)');
}

function drawJellyfish(ctx, x, y, s, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.arc(x, y, 24 * s, Math.PI, Math.PI * 2);
  ctx.quadraticCurveTo(x + 12 * s, y + 10 * s, x, y + 6 * s);
  ctx.quadraticCurveTo(x - 12 * s, y + 10 * s, x - 24 * s, y);
  ctx.closePath(); ctx.fill();
  ellipse(ctx, x - 8 * s, y - 12 * s, 8 * s, 5 * s, 'rgba(255,255,255,0.55)', -0.5);
  ctx.strokeStyle = colour; ctx.lineWidth = 3.4 * s; ctx.lineCap = 'round';
  for (const off of [-15, -5, 5, 15]) {
    ctx.beginPath(); ctx.moveTo(x + off * s, y + 6 * s);
    ctx.quadraticCurveTo(x + (off - 7) * s, y + 30 * s, x + off * s, y + 52 * s);
    ctx.stroke();
  }
}
