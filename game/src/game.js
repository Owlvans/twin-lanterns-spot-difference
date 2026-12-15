// game.js — the hunt itself: state, timer, markers, hints, scoring and input.
// Both panels repaint from the level painter; markers and effects draw on top.

import { LEVELS } from './levels.js';
import { playFind, playMiss, playHint, playWin, playLose } from './audio.js';

const W = 560, H = 420;
const $ = (id) => document.getElementById(id);

export class TwinLanternsGame {
  constructor() {
    this.canvasA = $('panel-a');
    this.canvasB = $('panel-b');
    this.ctxA = this.canvasA.getContext('2d');
    this.ctxB = this.canvasB.getContext('2d');
    this.levelIndex = 0;
    this.completed = new Set();
    this.score = 0;
    this.aim = { x: W / 2, y: H / 2, panel: 1, visible: false };
    this.bindInput();
    this.buildLevelDots();
  }

  get level() { return LEVELS[this.levelIndex]; }
  get remaining() { return this.level.diffs.filter((d) => !this.found.has(d.id)); }

  startLevel(index, keepScore = true) {
    this.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
    this.found = new Set();
    this.mistakes = 0;
    this.streak = 0;
    this.hintsLeft = 3;
    this.timeLeft = this.level.seconds;
    this.running = true;
    this.paused = false;
    this.finished = false;
    this.marks = [];        // {x,y,born} satisfying rings on finds
    this.misses = [];       // {x,y,panel,born} red crosses
    this.sparks = [];       // particle bursts
    this.hintMark = null;   // {x,y,until}
    this.lastTick = performance.now();
    if (!keepScore) this.score = 0;
    $('overlay').hidden = true;
    $('pause-btn').textContent = 'Pause';
    this.say(this.level.intro);
    this.syncHud();
    this.buildLevelDots();
    this.frame();
  }

  // ---- main loop -----------------------------------------------------------
  frame = () => {
    const now = performance.now();
    const dt = Math.min(0.1, (now - this.lastTick) / 1000);
    this.lastTick = now;
    if (this.running && !this.paused && !this.finished) {
      this.timeLeft -= dt;
      if (this.timeLeft <= 0) { this.timeLeft = 0; this.lose(); }
      this.syncClock();
    }
    this.paint(now);
    if (this.running || this.marks.length || this.sparks.length) {
      requestAnimationFrame(this.frame);
    }
  };

  paint(now) {
    for (const [ctx, twin] of [[this.ctxA, false], [this.ctxB, true]]) {
      ctx.clearRect(0, 0, W, H);
      this.level.paint(ctx, (id) => twin && this.level.diffs.some((d) => d.id === id));
      this.paintFoundMarkers(ctx, now);
      this.paintEffects(ctx, twin ? 1 : 0, now);
      if (this.aim.visible && this.aim.panel === (twin ? 1 : 0)) this.paintAim(ctx, now);
      if (this.paused) {
        ctx.fillStyle = 'rgba(8,28,37,0.72)';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#ffd98a';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('Paused', W / 2, H / 2);
      }
    }
  }

  paintFoundMarkers(ctx, now) {
    for (const d of this.level.diffs) {
      if (!this.found.has(d.id)) continue;
      const mark = this.marks.find((m) => m.id === d.id);
      const age = mark ? (now - mark.born) / 1000 : 9;
      const pop = age < 0.45 ? 1 + Math.sin((age / 0.45) * Math.PI) * 0.35 : 1;
      const r = Math.max(21, d.r * 0.78) * pop;
      ctx.save();
      ctx.strokeStyle = '#f2b04a'; ctx.lineWidth = 4.5;
      ctx.shadowColor = 'rgba(242,176,74,0.9)'; ctx.shadowBlur = 13;
      ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(253,243,221,0.95)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(d.x, d.y, r + 4, 0, Math.PI * 2); ctx.stroke();
      ctx.shadowBlur = 0;
      // tick badge at the ring's shoulder
      const bx = d.x + r * 0.72, by = d.y - r * 0.72;
      ctx.fillStyle = '#f2b04a';
      ctx.beginPath(); ctx.arc(bx, by, 11, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#0b2530'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(bx - 5, by); ctx.lineTo(bx - 1.5, by + 4.5); ctx.lineTo(bx + 5.5, by - 4.5);
      ctx.stroke();
      ctx.restore();
    }
  }

  paintEffects(ctx, panel, now) {
    // hint ring pulses around one unfound difference on both panels
    if (this.hintMark && now < this.hintMark.until) {
      const t = (this.hintMark.until - now) / 1000;
      const r = 34 + Math.sin(now / 130) * 7;
      ctx.save();
      ctx.strokeStyle = `rgba(143,216,207,${Math.min(1, t)})`;
      ctx.lineWidth = 4; ctx.setLineDash([10, 8]);
      ctx.lineDashOffset = -now / 40;
      ctx.beginPath(); ctx.arc(this.hintMark.x, this.hintMark.y, r, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    for (const miss of this.misses) {
      if (miss.panel !== panel) continue;
      const age = (now - miss.born) / 1000;
      if (age > 0.8) continue;
      ctx.save();
      ctx.strokeStyle = `rgba(239,111,92,${1 - age / 0.8})`;
      ctx.lineWidth = 5; ctx.lineCap = 'round';
      const s = 13;
      ctx.beginPath();
      ctx.moveTo(miss.x - s, miss.y - s); ctx.lineTo(miss.x + s, miss.y + s);
      ctx.moveTo(miss.x + s, miss.y - s); ctx.lineTo(miss.x - s, miss.y + s);
      ctx.stroke();
      ctx.restore();
    }
    for (const spark of this.sparks) {
      const age = (now - spark.born) / 1000;
      if (age > 0.75) continue;
      const x = spark.x + spark.vx * age;
      const y = spark.y + spark.vy * age + 130 * age * age;
      ctx.fillStyle = `rgba(255,217,138,${1 - age / 0.75})`;
      ctx.beginPath(); ctx.arc(x, y, spark.r, 0, Math.PI * 2); ctx.fill();
    }
    this.sparks = this.sparks.filter((s) => now - s.born < 800);
    this.misses = this.misses.filter((m) => now - m.born < 850);
  }

  paintAim(ctx, now) {
    const { x, y } = this.aim;
    ctx.save();
    ctx.strokeStyle = '#8fd8cf'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(x, y, 17 + Math.sin(now / 200) * 2, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 26, y); ctx.lineTo(x - 9, y);
    ctx.moveTo(x + 9, y); ctx.lineTo(x + 26, y);
    ctx.moveTo(x, y - 26); ctx.lineTo(x, y - 9);
    ctx.moveTo(x, y + 9); ctx.lineTo(x, y + 26);
    ctx.stroke();
    ctx.restore();
  }

  // ---- play ----------------------------------------------------------------
  guess(x, y, panel) {
    if (!this.running || this.paused || this.finished) return;
    const hit = this.remaining.find((d) => Math.hypot(d.x - x, d.y - y) <= d.r + 6);
    if (hit) {
      this.found.add(hit.id);
      this.streak += 1;
      const gained = 100 + (this.streak - 1) * 25;
      this.score += gained;
      this.marks.push({ id: hit.id, x: hit.x, y: hit.y, born: performance.now() });
      this.burst(hit.x, hit.y);
      playFind(this.streak);
      const left = this.remaining.length;
      this.say(left
        ? `Found — ${hit.label}. +${gained} · ${left} still hiding.`
        : `Found — ${hit.label}. That was the last one!`);
      this.syncHud();
      if (!left) this.win();
    } else {
      this.mistakes += 1;
      this.streak = 0;
      this.timeLeft = Math.max(0, this.timeLeft - 5);
      this.misses.push({ x, y, panel, born: performance.now() });
      playMiss();
      const wrap = (panel ? this.canvasB : this.canvasA).closest('.panel-wrap');
      wrap.classList.remove('shake'); void wrap.offsetWidth; wrap.classList.add('shake');
      this.say('Nothing changed there — five seconds melt away.');
      this.syncHud();
      if (this.timeLeft <= 0) this.lose();
    }
  }

  burst(x, y) {
    for (let i = 0; i < 22; i++) {
      const a = Math.random() * Math.PI * 2;
      const speed = 55 + Math.random() * 130;
      this.sparks.push({
        x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 60,
        r: 2 + Math.random() * 3.2, born: performance.now(),
      });
    }
  }

  useHint() {
    if (!this.running || this.paused || this.finished || this.hintsLeft <= 0) return;
    const left = this.remaining;
    if (!left.length) return;
    const target = left[Math.floor(Math.random() * left.length)];
    this.hintsLeft -= 1;
    this.score = Math.max(0, this.score - 40);
    this.hintMark = { x: target.x, y: target.y, until: performance.now() + 2600 };
    playHint();
    this.say('A lantern glow gathers where something changed… (−40)');
    this.syncHud();
  }

  win() {
    this.finished = true;
    this.completed.add(this.levelIndex);
    const timeBonus = Math.round(this.timeLeft) * 2;
    this.score += timeBonus;
    playWin();
    const stars = this.mistakes === 0 && this.hintsLeft === 3 ? 3
      : this.mistakes <= 3 ? 2 : 1;
    const last = this.levelIndex === LEVELS.length - 1;
    this.showOverlay(
      last ? 'The whole reef, solved' : 'Scene complete',
      last ? 'Every lantern lit' : `${this.level.name} — solved!`,
      `All ${this.level.diffs.length} differences found with ${this.formatTime(this.timeLeft)} to spare. `
      + `Time bonus +${timeBonus} · mistakes ${this.mistakes} · score ${this.score}.`,
      '★'.repeat(stars) + '☆'.repeat(3 - stars),
      last ? 'Play again from the harbour' : 'Next scene',
      () => this.startLevel(last ? 0 : this.levelIndex + 1, !last),
    );
    this.syncHud();
    this.buildLevelDots();
  }

  lose() {
    if (this.finished) return;
    this.finished = true;
    playLose();
    // reveal what was hiding so the loss teaches the eye
    const foundBefore = this.found.size;
    for (const d of this.remaining) {
      this.marks.push({ id: d.id, x: d.x, y: d.y, born: performance.now() - 900 });
      this.found.add(d.id);
    }
    this.showOverlay(
      'The lanterns dimmed',
      'Out of time',
      `The rings now show what was still hiding in ${this.level.name}. `
      + `You found ${foundBefore} of ${this.level.diffs.length} before the light faded — try again with fresh eyes.`,
      '☆☆☆',
      'Retry this scene',
      () => this.startLevel(this.levelIndex),
    );
    this.syncHud();
  }

  showOverlay(kicker, title, body, stars, button, action) {
    $('overlay-kicker').textContent = kicker;
    $('overlay-title').textContent = title;
    $('overlay-body').textContent = body;
    $('overlay-stars').textContent = stars;
    const btn = $('overlay-btn');
    btn.textContent = button;
    btn.onclick = action;
    $('overlay').hidden = false;
  }

  // ---- HUD -----------------------------------------------------------------
  formatTime(seconds) {
    const s = Math.max(0, Math.ceil(seconds));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  syncClock() {
    $('clock').textContent = this.formatTime(this.timeLeft);
    $('clock').classList.toggle('low', this.timeLeft <= 30 && !this.finished);
    $('time-note').textContent = this.timeLeft <= 30 && !this.finished
      ? 'hurry, light fading' : 'before lanterns dim';
    $('timer-fill').style.width = `${(this.timeLeft / this.level.seconds) * 100}%`;
  }

  syncHud() {
    const total = this.level.diffs.length;
    const foundCount = this.found.size;
    $('counter').textContent = `${foundCount} / ${total} found`;
    $('remain').textContent = foundCount === total
      ? 'none left — scene solved!'
      : `${total - foundCount} still hiding`;
    $('score').textContent = this.score;
    $('streak').textContent = this.streak > 1 ? `streak ×${this.streak} glowing` : 'streak ×1';
    $('scene-name').textContent = this.level.name;
    $('scene-sub').textContent = `Level ${this.levelIndex + 1} of ${LEVELS.length} · ${this.level.mood}`;
    $('hint-count').textContent = this.hintsLeft;
    $('hint-btn').disabled = this.hintsLeft <= 0;
    $('found-pips').innerHTML = this.level.diffs
      .map((d) => `<span class="pip${this.found.has(d.id) ? ' lit' : ''}"></span>`).join('');
    this.syncClock();
  }

  say(text) { $('message').textContent = text; }

  buildLevelDots() {
    $('level-dots').innerHTML = LEVELS.map((level, i) =>
      `<button type="button" class="level-dot${i === this.levelIndex ? ' current' : ''}`
      + `${this.completed.has(i) ? ' done' : ''}" data-level="${i}" `
      + `title="${level.name}">${this.completed.has(i) ? '✓' : i + 1}</button>`).join('');
    for (const dot of $('level-dots').querySelectorAll('.level-dot')) {
      dot.addEventListener('click', () => this.startLevel(Number(dot.dataset.level)));
    }
  }

  // ---- input ---------------------------------------------------------------
  bindInput() {
    const toPanel = (canvas, event) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((event.clientX - rect.left) / rect.width) * W,
        y: ((event.clientY - rect.top) / rect.height) * H,
      };
    };
    [[this.canvasA, 0], [this.canvasB, 1]].forEach(([canvas, panel]) => {
      canvas.addEventListener('pointerdown', (event) => {
        const { x, y } = toPanel(canvas, event);
        this.aim = { x, y, panel, visible: false };
        this.guess(x, y, panel);
      });
    });
    $('hint-btn').addEventListener('click', () => this.useHint());
    $('restart-btn').addEventListener('click', () => this.startLevel(this.levelIndex));
    $('pause-btn').addEventListener('click', () => this.togglePause());
    window.addEventListener('keydown', (event) => this.onKey(event));
  }

  togglePause() {
    if (this.finished) return;
    this.paused = !this.paused;
    $('pause-btn').textContent = this.paused ? 'Resume' : 'Pause';
    this.lastTick = performance.now();
    if (!this.paused) this.frame();
    else this.paint(performance.now());
  }

  onKey(event) {
    const step = event.shiftKey ? 34 : 14;
    const moves = {
      ArrowLeft: [-step, 0], ArrowRight: [step, 0],
      ArrowUp: [0, -step], ArrowDown: [0, step],
    };
    if (moves[event.key]) {
      event.preventDefault();
      this.aim.visible = true;
      this.aim.x = Math.max(8, Math.min(W - 8, this.aim.x + moves[event.key][0]));
      this.aim.y = Math.max(8, Math.min(H - 8, this.aim.y + moves[event.key][1]));
      this.paint(performance.now());
    } else if (event.key === 'Enter' || event.key === ' ') {
      if (this.aim.visible) { event.preventDefault(); this.guess(this.aim.x, this.aim.y, this.aim.panel); }
    } else if (event.key === 'Tab') {
      this.aim.panel = this.aim.panel ? 0 : 1;
      this.aim.visible = true;
    } else if (event.key.toLowerCase() === 'h') this.useHint();
    else if (event.key.toLowerCase() === 'p') this.togglePause();
    else if (event.key.toLowerCase() === 'r') this.startLevel(this.levelIndex);
  }

  // Screenshot / demo presets: ?shot=cover|garden|reef|win stages a real mid-game
  // state through the same guess() path a player uses, then freezes the clock.
  stageShot(name) {
    const presets = {
      cover: { level: 1, finds: [0, 4, 5, 7], time: 141, score: 650, hint: false },
      garden: { level: 2, finds: [0, 1, 3, 4, 7], time: 118, score: 1240, hint: true },
      reef: { level: 5, finds: [1, 3, 4, 7, 8, 11, 13], time: 96, score: 2380, hint: false },
      cabin: { level: 3, finds: [0, 3, 4, 6, 7, 10], time: 164, score: 1710, hint: false },
    };
    const preset = presets[name];
    if (!preset) return false;
    this.startLevel(preset.level, false);
    this.score = preset.score;
    for (const i of preset.finds) { const d = this.level.diffs[i];
      this.guess(d.x, d.y, 1);
    }
    this.timeLeft = preset.time;
    if (preset.hint) {
      const target = this.remaining.find((d) => d.id === 'can-colour') ?? this.remaining[0];
      this.hintsLeft = 2;
      this.hintMark = { x: target.x, y: target.y, until: performance.now() + 60000 };
    }
    this.running = false;
    this.say(this.level.intro);
    this.syncHud();
    this.paint(performance.now());
    return true;
  }
}
