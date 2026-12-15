// art-kit.js — the shared illustration primitives every scene is painted with.
// One palette carries both panels: deep teal night, warm amber light, cream, coral.

export const PALETTE = {
  ink: '#0b2530', deep: '#0e3442', teal: '#14606e', tealLight: '#1d7a86',
  mint: '#8fd8cf', amber: '#f2b04a', amberSoft: '#ffd98a', cream: '#fdf3dd',
  coral: '#ef6f5c', coralDark: '#c94f3d', plum: '#5b4468', leaf: '#3e8e5a',
  leafDark: '#2c6b42', sand: '#e8c98f', wood: '#8a5a38', woodDark: '#65401f',
};

export function skyGradient(ctx, w, h, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function disc(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

export function ring(ctx, x, y, r, colour, width = 3) {
  ctx.strokeStyle = colour; ctx.lineWidth = width;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, colour, rot = 0) {
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); ctx.fill();
}

export function box(ctx, x, y, w, h, colour) {
  ctx.fillStyle = colour; ctx.fillRect(x, y, w, h);
}

export function roundedBox(ctx, x, y, w, h, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
}

export function triangle(ctx, x1, y1, x2, y2, x3, y3, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3);
  ctx.closePath(); ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, colour, width = 2) {
  ctx.strokeStyle = colour; ctx.lineWidth = width; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}

// Deterministic pseudo-random so both panels scatter stars identically.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function starField(ctx, w, h, count, seed, colour = 'rgba(253,243,221,0.85)') {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * w, y = rnd() * h, r = 0.8 + rnd() * 1.7;
    disc(ctx, x, y, r, colour);
  }
}

export function glowDisc(ctx, x, y, r, colour) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3.2);
  g.addColorStop(0, colour);
  g.addColorStop(1, 'rgba(242,176,74,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r * 3.2, 0, Math.PI * 2); ctx.fill();
  disc(ctx, x, y, r, '#fff3cf');
}

// A paper lantern: ribbed oval with caps, the motif that ties the scenes together.
export function paperLantern(ctx, x, y, r, colour = PALETTE.amber) {
  glowDisc(ctx, x, y, r * 0.55, 'rgba(242,176,74,0.5)');
  ellipse(ctx, x, y, r * 0.82, r, colour);
  ctx.strokeStyle = 'rgba(11,37,48,0.35)'; ctx.lineWidth = 1.6;
  for (const k of [-0.5, 0, 0.5]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(r * 0.82 * (1 - Math.abs(k))) + 1, r, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  box(ctx, x - r * 0.34, y - r - 4, r * 0.68, 6, PALETTE.woodDark);
  box(ctx, x - r * 0.34, y + r - 2, r * 0.68, 6, PALETTE.woodDark);
  line(ctx, x, y + r + 4, x, y + r + 13, PALETTE.coral, 2.4);
  disc(ctx, x, y + r + 16, 3.2, PALETTE.coral);
}

export function bunting(ctx, x1, y1, x2, y2, sag, flags, colours) {
  const cx = (x1 + x2) / 2, cy = Math.max(y1, y2) + sag;
  ctx.strokeStyle = 'rgba(253,243,221,0.75)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(cx, cy, x2, y2); ctx.stroke();
  for (let i = 0; i < flags; i++) {
    const t = (i + 0.5) / flags;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2;
    triangle(ctx, px - 9, py, px + 9, py, px, py + 20, colours[i % colours.length]);
  }
}

export function litWindow(ctx, x, y, w, h, lit, frame = PALETTE.woodDark) {
  box(ctx, x - 2, y - 2, w + 4, h + 4, frame);
  box(ctx, x, y, w, h, lit ? PALETTE.amberSoft : '#17333f');
  if (lit) glowDisc(ctx, x + w / 2, y + h / 2, Math.min(w, h) * 0.32, 'rgba(255,217,138,0.45)');
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 2);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 2);
}

export function pineTree(ctx, x, y, s, colour = PALETTE.leafDark) {
  box(ctx, x - 3 * s, y - 14 * s, 6 * s, 16 * s, PALETTE.woodDark);
  for (let i = 0; i < 3; i++) {
    const wdt = (34 - i * 8) * s, top = y - (30 + i * 22) * s;
    triangle(ctx, x - wdt / 2, top + 26 * s, x + wdt / 2, top + 26 * s, x, top, colour);
  }
}

export function roundTree(ctx, x, y, s, colour = PALETTE.leaf) {
  box(ctx, x - 4 * s, y - 30 * s, 8 * s, 32 * s, PALETTE.wood);
  disc(ctx, x, y - 52 * s, 30 * s, colour);
  disc(ctx, x - 24 * s, y - 38 * s, 20 * s, colour);
  disc(ctx, x + 24 * s, y - 38 * s, 20 * s, colour);
  disc(ctx, x - 10 * s, y - 62 * s, 5 * s, 'rgba(253,243,221,0.25)');
}

export function bird(ctx, x, y, s, colour = PALETTE.ink) {
  ctx.strokeStyle = colour; ctx.lineWidth = 2.6 * s; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 13 * s, y);
  ctx.quadraticCurveTo(x - 5 * s, y - 8 * s, x, y);
  ctx.quadraticCurveTo(x + 5 * s, y - 8 * s, x + 13 * s, y);
  ctx.stroke();
}

export function cloud(ctx, x, y, s, colour = 'rgba(253,243,221,0.9)') {
  ellipse(ctx, x, y, 34 * s, 15 * s, colour);
  ellipse(ctx, x - 24 * s, y + 5 * s, 22 * s, 11 * s, colour);
  ellipse(ctx, x + 25 * s, y + 5 * s, 24 * s, 12 * s, colour);
  ellipse(ctx, x + 2 * s, y - 11 * s, 22 * s, 13 * s, colour);
}

export function catSilhouette(ctx, x, y, s, colour = PALETTE.ink) {
  ellipse(ctx, x, y, 17 * s, 10 * s, colour);                 // body
  disc(ctx, x + 15 * s, y - 9 * s, 8.5 * s, colour);          // head
  triangle(ctx, x + 9 * s, y - 15 * s, x + 12 * s, y - 23 * s, x + 15 * s, y - 15 * s, colour);
  triangle(ctx, x + 16 * s, y - 15 * s, x + 20 * s, y - 23 * s, x + 22 * s, y - 14 * s, colour);
  ctx.strokeStyle = colour; ctx.lineWidth = 4 * s; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 16 * s, y - 2 * s);
  ctx.quadraticCurveTo(x - 27 * s, y - 14 * s, x - 22 * s, y - 24 * s);
  ctx.stroke();
  disc(ctx, x + 18 * s, y - 10 * s, 1.6 * s, PALETTE.amberSoft); // one bright eye
}

export function flowerPatch(ctx, x, y, count, seed, colours) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const fx = x + (rnd() - 0.5) * 90, fy = y + (rnd() - 0.5) * 26;
    line(ctx, fx, fy + 8, fx, fy, PALETTE.leafDark, 2);
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      disc(ctx, fx + Math.cos(a) * 4.4, fy + Math.sin(a) * 4.4, 3.6, colours[i % colours.length]);
    }
    disc(ctx, fx, fy, 2.8, PALETTE.amberSoft);
  }
}
