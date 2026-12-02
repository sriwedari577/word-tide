// The tide: letter tiles that drift in, bob, and sink if nobody catches
// them. One job: own the tiles and the seeded randomness that places them.
// No DOM here — tiles are plain objects; render.js draws them.
import { COMMON_LETTERS, TIDE } from './config.js';

/** Small seeded random generator (mulberry32) so ?shot= scenes are exact. */
export function seededRandom(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let nextId = 1;

/** Make one drifting tile. `x`/`y` are fractions of the tide area (0..1). */
export function makeTile(letter, rand, bornAt) {
  return {
    id: nextId++,
    letter,
    x: 0.02 + rand() * 0.88,
    y: 0.12 + rand() * 0.56,
    vx: (rand() < 0.5 ? -1 : 1) * (0.02 + rand() * 0.03),
    phase: rand() * Math.PI * 2,
    bornAt,
    sinking: false,
  };
}

/**
 * Pick the next letter the tide brings in. Most of the time it is a letter
 * from a theme word the player has not found yet — so theme words are
 * always spellable — otherwise a common letter.
 */
export function pickLetter(rand, themeWords, found) {
  const open = themeWords.filter((w) => !found.includes(w));
  if (open.length > 0 && rand() < TIDE.themeLetterChance) {
    const word = open[Math.floor(rand() * open.length)];
    return word[Math.floor(rand() * word.length)];
  }
  return COMMON_LETTERS[Math.floor(rand() * COMMON_LETTERS.length)];
}

/** Create the tide state for a round. */
export function createTide(seed) {
  return { tiles: [], rand: seededRandom(seed), lastSpawnAt: 0, seed, target: null };
}

/** The first letter of `word` not currently afloat (counting repeats), or null. */
export function missingLetter(tiles, word) {
  const have = {};
  for (const tile of tiles) have[tile.letter] = (have[tile.letter] || 0) + 1;
  for (const letter of word) {
    if (!have[letter]) return letter;
    have[letter] -= 1;
  }
  return null;
}

/** Choose the theme word the tide is currently carrying for the player. */
export function chooseTarget(rand, themeWords, found) {
  const open = themeWords.filter((w) => !found.includes(w));
  if (open.length === 0) return null;
  return open[Math.floor(rand() * open.length)];
}

/** Place exact tiles (used by screenshot staging and tests). */
export function forceTiles(tide, letters, bornAt) {
  tide.tiles = letters.map((letter, i) => ({
    id: nextId++,
    letter,
    x: 0.08 + i * 0.09,
    y: 0.28 + (i % 3) * 0.15,
    vx: 0.02,
    phase: i,
    bornAt,
    sinking: false,
  }));
  return tide.tiles;
}

/**
 * Advance the tide by `dtMs` at time `now`. Spawns tiles, drifts them, and
 * marks tiles older than the sink time as sinking (removed by render once
 * faded). Returns how many tiles sank this step.
 */
export function stepTide(tide, themeWords, found, now, dtMs) {
  const dt = dtMs / 1000;
  let sank = 0;
  if (now - tide.lastSpawnAt >= TIDE.spawnEveryMs && tide.tiles.length < TIDE.maxTiles) {
    // The tide always carries one whole theme word: if the current target
    // is found, or has no missing letter afloat, pick a fresh target, then
    // bring in a letter the target is still missing before random letters.
    if (!tide.target || found.includes(tide.target)) tide.target = chooseTarget(tide.rand, themeWords, found);
    const missing = tide.target ? missingLetter(tide.tiles, tide.target) : null;
    const letter = missing ?? pickLetter(tide.rand, themeWords, found);
    tide.tiles.push(makeTile(letter, tide.rand, now));
    tide.lastSpawnAt = now;
  }
  for (const tile of tide.tiles) {
    tile.x += tile.vx * dt;
    if (tile.x < 0.02 || tile.x > 0.92) tile.vx *= -1;
    tile.x = Math.max(0.02, Math.min(0.92, tile.x));
    if (now - tile.bornAt > TIDE.sinkAfterMs) tile.sinking = true;
  }
  const before = tide.tiles.length;
  tide.tiles = tide.tiles.filter((t) => !(t.sinking && now - t.bornAt > TIDE.sinkAfterMs + 900));
  sank = before - tide.tiles.length;
  return sank;
}

/** Remove and return the leftmost tile carrying `letter`, or null. */
export function catchTile(tide, letter) {
  let best = null;
  for (const tile of tide.tiles) {
    if (tile.letter === letter && (best === null || tile.x < best.x)) best = tile;
  }
  if (!best) return null;
  tide.tiles = tide.tiles.filter((t) => t !== best);
  return best;
}
