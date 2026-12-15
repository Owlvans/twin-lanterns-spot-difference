// main.js — boot Twin Lanterns, honouring ?shot= presets for screenshots and
// ?level=N deep links so any scene can be shared or revisited directly.

import { TwinLanternsGame } from './game.js';

const game = new TwinLanternsGame();
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const levelParam = Number(params.get('level'));

if (shot && game.stageShot(shot)) {
  document.title = `Twin Lanterns — ${game.level.name}`;
} else if (Number.isInteger(levelParam) && levelParam >= 1 && levelParam <= 6) {
  game.startLevel(levelParam - 1, false);
} else {
  game.startLevel(0, false);
}
