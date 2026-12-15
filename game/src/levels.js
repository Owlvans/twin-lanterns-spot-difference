// levels.js — the six scenes in play order, with every difference's place and name.
// Coordinates live in the 560×420 panel space both canvases share.

import { drawHarbourDawn, drawNightMarket, drawGlassGarden } from './scenes-a.js';
import { drawMountainCabin, drawClocktowerSquare, drawCoralReef } from './scenes-b.js';

const diff = (id, x, y, r, label) => ({ id, x, y, r, label });

export const LEVELS = [
  {
    name: 'Harbour Dawn', mood: 'Gentle', seconds: 180, paint: drawHarbourDawn,
    intro: 'Dawn over the harbour. Eight things changed while the boats slept.',
    diffs: [
      diff('lamp-room', 86, 100, 34, 'the lighthouse lamp went dark'),
      diff('sail-colour', 330, 232, 44, 'the big sail changed colour'),
      diff('mast-flag', 306, 178, 30, 'the mast flag changed colour'),
      diff('extra-bird', 438, 92, 30, 'one more gull joined the sky'),
      diff('house-window', 492, 242, 28, 'a shore-house window went dark'),
      diff('dock-lantern', 150, 300, 32, 'a dock lantern vanished'),
      diff('dock-cat', 448, 362, 36, 'the harbour cat slipped away'),
      diff('buoy-colour', 196, 330, 30, 'the buoy changed colour'),
    ],
  },
  {
    name: 'Night Market', mood: 'Easy', seconds: 200, paint: drawNightMarket,
    intro: 'Lanterns, fruit and spice. Nine swaps hide in the market glow.',
    diffs: [
      diff('moon-shape', 492, 58, 36, 'the moon thinned to a crescent'),
      diff('roof-window', 240, 164, 30, 'a rooftop window changed'),
      diff('roof-cat', 356, 112, 34, 'the roof cat left its perch'),
      diff('string-lantern', 330, 124, 32, 'a string lantern is missing'),
      diff('awning-colour', 136, 218, 46, 'the fruit-stall awning changed colour'),
      diff('fruit-colour', 124, 282, 38, 'the oranges became plums'),
      diff('sign-glyph', 277, 241, 34, 'the signpost glyph changed'),
      diff('missing-jar', 428, 292, 32, 'a jar vanished from the shelf'),
      diff('extra-sack', 494, 262, 30, 'a fourth spice sack appeared'),
    ],
  },
  {
    name: 'Glass Garden', mood: 'Steady', seconds: 210, paint: drawGlassGarden,
    intro: 'Under the glass dome everything grows — including the differences.',
    diffs: [
      diff('tree-apples', 78, 276, 44, 'the apples left the tree'),
      diff('birdhouse-colour', 452, 234, 36, 'the birdhouse changed colour'),
      diff('birdhouse-bird', 452, 204, 28, 'a bird arrived at the birdhouse'),
      diff('fountain-duck', 244, 318, 34, 'the fountain duck paddled off'),
      diff('bench-book', 147, 350, 32, 'the book left the bench'),
      diff('can-colour', 382, 374, 38, 'the watering can changed colour'),
      diff('pot-flower', 330, 358, 30, 'the centre pot lost its flower'),
      diff('butterfly-colour', 176, 150, 32, 'a butterfly changed its wings'),
      diff('extra-butterfly', 300, 84, 30, 'a third butterfly fluttered in'),
      diff('fountain-spray', 280, 232, 26, 'the fountain spray stopped on one side'),
    ],
  },
  {
    name: 'Mountain Cabin', mood: 'Tricky', seconds: 230, paint: drawMountainCabin,
    intro: 'Snow, smoke and a very patient snowman. Eleven quiet changes.',
    diffs: [
      diff('tree-star', 44, 240, 30, 'the pine lost its star'),
      diff('bauble-colour', 44, 306, 26, 'one bauble changed colour'),
      diff('smoke-puffs', 356, 150, 42, 'the chimney smoke thinned'),
      diff('cabin-window', 249, 295, 32, 'a cabin window went dark'),
      diff('door-colour', 291, 318, 34, 'the cabin door changed colour'),
      diff('wreath-bow', 291, 282, 28, 'the wreath lost its bow'),
      diff('sled', 162, 376, 42, 'the sled vanished into the snow'),
      diff('snowman-hat', 478, 304, 32, 'the snowman lost his hat'),
      diff('scarf-colour', 486, 350, 30, 'the snowman scarf changed colour'),
      diff('extra-prints', 340, 398, 40, 'fresh footprints appeared'),
      diff('owl', 512, 270, 30, 'the owl left the pine'),
    ],
  },
  {
    name: 'Clocktower Square', mood: 'Sharp-eyed', seconds: 240, paint: drawClocktowerSquare,
    intro: 'Dusk in the square. The clock itself cannot be trusted.',
    diffs: [
      diff('extra-bird', 428, 64, 30, 'a third bird crossed the dusk'),
      diff('tower-flag', 297, 48, 32, 'the tower flag changed colour'),
      diff('clock-hands', 280, 196, 42, 'the clock tells a different time'),
      diff('house-window', 492, 270, 30, 'a house window changed'),
      diff('tower-lanterns', 280, 322, 46, 'the door lanterns vanished'),
      diff('lamp-post', 508, 254, 32, 'the right lamp went unlit'),
      diff('cart-bloom', 158, 316, 32, 'a bouquet left the flower cart'),
      diff('bicycle-colour', 453, 352, 44, 'the bicycle changed colour'),
      diff('bike-basket', 509, 344, 32, 'the bread basket vanished'),
      diff('square-cat', 300, 384, 36, 'the square cat slipped away'),
      diff('extra-pigeon', 130, 400, 30, 'a fourth pigeon joined the square'),
      diff('bunting-swap', 120, 150, 40, 'the bunting colours shuffled'),
    ],
  },
  {
    name: 'Coral Reef', mood: 'Master', seconds: 260, paint: drawCoralReef,
    intro: 'The reef finale: fourteen changes drift with the current.',
    diffs: [
      diff('school-fish', 112, 80, 30, 'one school fish swam off'),
      diff('fish-stripes', 150, 120, 44, 'the big fish lost its stripes'),
      diff('extra-fish', 398, 238, 38, 'an extra fish drifted in'),
      diff('jellyfish', 236, 96, 38, 'a jellyfish drifted away'),
      diff('turtle-shell', 392, 298, 48, 'the turtle shell changed colour'),
      diff('turtle-rider', 388, 260, 32, 'the crab rider hopped off'),
      diff('coral-branch', 404, 388, 36, 'a small coral vanished'),
      diff('chest-coins', 188, 402, 34, 'coins spilled from the chest'),
      diff('starfish-colour', 300, 398, 30, 'the starfish changed colour'),
      diff('anchor-rope', 486, 274, 36, 'a rope appeared on the anchor'),
      diff('anemone', 262, 398, 34, 'the anemone changed colour'),
      diff('seaweed', 370, 340, 36, 'a seaweed strand vanished'),
      diff('shell', 64, 356, 28, 'a shell vanished from the sand'),
      diff('bubbles', 492, 96, 36, 'the big jellyfish changed colour'),
    ],
  },
];
