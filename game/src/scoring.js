// Points, theme doubling and combos. One job: turn a submitted word into a
// score result. Pure functions, no DOM, no state of their own.
import { TIDE } from './config.js';
import { isThemeWord, isWord } from './words.js';

/** Base points by word length. Longer words pay much more, so hunting the
 *  tide for a long word beats spamming short ones. */
export function basePoints(length) {
  if (length <= 2) return 0;
  if (length === 3) return 30;
  if (length === 4) return 50;
  if (length === 5) return 80;
  if (length === 6) return 120;
  if (length === 7) return 180;
  return 250;
}

/**
 * Score one guess. `combo` is how many valid words in a row came before it
 * in this round (0 for the first). Returns { ok, points, kind, message }:
 * kind is 'theme' | 'word' | 'short' | 'unknown' | 'duplicate' | 'empty'.
 */
export function scoreGuess(word, { themeWords, found, combo }) {
  const clean = word.trim().toUpperCase();
  if (clean.length === 0) return { ok: false, points: 0, kind: 'empty', message: 'Catch some letters first!' };
  if (clean.length < TIDE.minWord) return { ok: false, points: 0, kind: 'short', message: `"${clean}" is too short — 3 letters or more.` };
  if (found.includes(clean)) return { ok: false, points: 0, kind: 'duplicate', message: `"${clean}" was already found this round.` };
  if (!isWord(clean)) return { ok: false, points: 0, kind: 'unknown', message: `"${clean}" is NOT A WORD.` };
  const theme = isThemeWord(clean, themeWords);
  const comboBonus = combo > 0 ? combo * 10 : 0;
  const points = basePoints(clean.length) * (theme ? 2 : 1) + comboBonus;
  // Name the combo part separately: the +N total is base (doubled for a
  // theme word) plus the streak bonus, not a multiplier on the word.
  const comboPart = comboBonus > 0 ? ` · combo +${comboBonus}` : '';
  const message = theme
    ? `"${clean}" — THEME WORD ×2! +${points}${comboPart}`
    : `"${clean}" — VALID! +${points}${comboPart}`;
  return { ok: true, points, kind: theme ? 'theme' : 'word', message, theme, comboBonus };
}
