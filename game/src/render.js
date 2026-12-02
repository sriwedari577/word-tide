// Drawing: everything the player sees, as DOM. One job: turn the game
// state into HTML elements and keep them in sync. No rules live here —
// main.js owns state, render.js only shows it.
const $ = (id) => document.getElementById(id);

export const SCREEN_START = 'start';
export const SCREEN_PLAY = 'play';
export const SCREEN_ROUND_END = 'round-end';
export const SCREEN_FINAL = 'final';

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}

/** Build the static shell once: header, tide area, tray, history, screens. */
export function buildShell(on) {
  const app = $('app');
  const header = el('header', 'topbar');
  header.append(
    el('div', 'logo', '🌊 WORD TIDE'),
    el('div', 'round-badge', ''),
    el('div', 'theme-badge', ''),
    el('div', 'score-box', ''),
  );
  header.lastChild.id = 'scoreBox';
  header.children[1].id = 'roundBadge';
  header.children[2].id = 'themeBadge';
  app.append(header);

  const tideBar = el('div', 'tidebar');
  tideBar.append(el('div', 'tidebar-fill'));
  tideBar.firstChild.id = 'tideFill';
  const tideLabel = el('div', 'tidebar-label', 'TIDE');
  tideLabel.id = 'tideLabel';
  app.append(tideBar, tideLabel);

  const tide = el('div', 'tide');
  tide.id = 'tideArea';
  tide.setAttribute('aria-label', 'The tide: drifting letter tiles. Click one to catch it.');
  app.append(tide);

  const trayWrap = el('div', 'tray-wrap');
  const trayLabel = el('div', 'tray-label', 'YOUR WORD — click tiles or type letters');
  const tray = el('div', 'tray');
  tray.id = 'tray';
  const trayActions = el('div', 'tray-actions');
  const submit = el('button', 'btn primary', 'SUBMIT WORD ⏎');
  submit.id = 'submitBtn';
  const clear = el('button', 'btn', 'CLEAR ⌫');
  clear.id = 'clearBtn';
  submit.addEventListener('click', on.submit);
  clear.addEventListener('click', on.clear);
  trayActions.append(submit, clear);
  trayWrap.append(trayLabel, tray, trayActions);
  app.append(trayWrap);

  const feedback = el('div', 'feedback');
  feedback.id = 'feedback';
  feedback.setAttribute('role', 'status');
  app.append(feedback);

  const history = el('div', 'history');
  history.id = 'history';
  app.append(el('h2', 'history-title', 'WORDS FOUND THIS ROUND'), history);

  const hint = el('div', 'hint', 'Type a letter to catch its tile · Click a tile to catch it · Enter submits · Backspace removes the last letter');
  app.append(hint);

  const overlay = el('div', 'overlay');
  overlay.id = 'overlay';
  app.append(overlay);
  return { tide, tray, feedback, history, overlay };
}

/** Draw the drifting tiles. Reuses tile elements by id. */
export function renderTiles(tideEl, tiles, now, frozen) {
  const seen = new Set();
  for (const tile of tiles) {
    seen.add(tile.id);
    let node = tideEl.querySelector(`[data-tile="${tile.id}"]`);
    if (!node) {
      node = el('button', 'tile', tile.letter);
      node.dataset.tile = String(tile.id);
      node.setAttribute('aria-label', `Catch letter ${tile.letter}`);
      node.addEventListener('click', () => node.dispatchEvent(new CustomEvent('catch-tile', { bubbles: true, detail: tile })));
      tideEl.append(node);
    }
    const bob = frozen ? 0 : Math.sin(now / 450 + tile.phase) * 8;
    node.style.left = `${tile.x * 100}%`;
    node.style.top = `calc(${tile.y * 100}% + ${bob}px)`;
    node.classList.toggle('sinking', tile.sinking);
    node.textContent = tile.letter;
  }
  for (const node of [...tideEl.children]) {
    if (!seen.has(Number(node.dataset.tile))) node.remove();
  }
}

/** Header, tide bar, tray and history from the current state. */
export function renderHud(state) {
  const round = state.round;
  $('roundBadge').textContent = round ? round.label : 'WORD TIDE';
  $('themeBadge').textContent = round ? `★ THEME: ${round.name} — theme words ×2` : '3 rounds · 3 themes';
  $('scoreBox').innerHTML = '';
  $('scoreBox').append(el('span', 'score-num', String(state.totalScore)), el('span', 'score-label', 'SCORE'));
  // The number is the streak length (words in a row), not a multiplier:
  // say so, so "×2" is never read as "double points" (theme words do that).
  if (state.combo > 1) $('scoreBox').append(el('span', 'combo', `🔥 COMBO — ${state.combo} IN A ROW`));
  const frac = round ? Math.max(0, state.timeLeftMs / (round.seconds * 1000)) : 1;
  $('tideFill').style.width = `${frac * 100}%`;
  $('tideFill').classList.toggle('low', frac < 0.25);
  $('tideLabel').textContent = round ? `TIDE  ${Math.ceil(state.timeLeftMs / 1000)}s left` : 'TIDE';
  const tray = $('tray');
  tray.innerHTML = '';
  for (const letter of state.tray) tray.append(el('span', 'tray-letter', letter));
  for (let i = state.tray.length; i < 3; i += 1) tray.append(el('span', 'tray-letter empty', '·'));
  const history = $('history');
  history.innerHTML = '';
  if (state.history.length === 0) {
    history.append(el('div', 'history-empty', 'No words yet — catch letters and spell one!'));
  }
  for (const entry of state.history) {
    const row = el('div', 'history-row');
    row.append(el('span', 'history-word', entry.word), el('span', 'history-kind', entry.theme ? 'THEME ×2' : 'WORD'), el('span', 'history-points', `+${entry.points}`));
    history.append(row);
  }
}

/** Feedback banner: kind drives the colour, message is the words. */
export function renderFeedback(kind, message) {
  const fb = $('feedback');
  fb.className = `feedback show ${kind}`;
  fb.textContent = message;
}

/** The start / round-end / final overlay screens. */
export function renderOverlay(state, on) {
  const overlay = $('overlay');
  overlay.innerHTML = '';
  if (state.screen === SCREEN_PLAY) {
    overlay.classList.remove('visible');
    return;
  }
  overlay.classList.add('visible');
  if (state.screen === SCREEN_START) {
    const card = el('div', 'card start-card');
    card.append(
      el('div', 'card-kicker', 'A WORD GAME ON THE TIDE'),
      el('h1', 'card-title', '🌊 WORD TIDE'),
      el('p', 'card-sub', 'Catch letters before they sink. Spell words. Beat the tide.'),
    );
    const howto = el('ol', 'howto');
    const steps = [
      ['1 · CATCH', 'Letters drift in on the tide and SINK if you ignore them. Click a tile — or type its letter — to catch it into your tray.'],
      ['2 · SPELL', 'Catch 3–8 letters, then press ENTER (or SUBMIT) to score the word. Every guess gets instant feedback.'],
      ['3 · RIDE THE THEME', 'Each round has a THEME. Theme words score DOUBLE and add +5 seconds to the tide. Chain valid words for a combo bonus.'],
    ];
    for (const [head, body] of steps) {
      const li = el('li', 'howto-step');
      li.append(el('strong', '', head), el('span', '', ` ${body}`));
      howto.append(li);
    }
    card.append(howto);
    const twist = el('div', 'twist');
    twist.append(el('strong', '', 'THE TWIST: '), el('span', '', 'the letters come to YOU — on a moving, sinking tide. A word is only spellable while its letters are still afloat.'));
    card.append(twist);
    const rounds = el('p', 'rounds-line', '3 ROUNDS: ① SEA (60s)  ·  ② KITCHEN (55s)  ·  ③ SKY (50s)');
    card.append(rounds);
    const controls = el('p', 'controls-line', 'CONTROLS — Mouse: click tiles & buttons · Keyboard: type letters, ENTER submits, BACKSPACE undoes, ESC clears');
    card.append(controls);
    const start = el('button', 'btn primary big', '▶  START ROUND 1 — SEA');
    start.id = 'startBtn';
    start.addEventListener('click', on.start);
    card.append(start);
    overlay.append(card);
    return;
  }
  const isFinal = state.screen === SCREEN_FINAL;
  const card = el('div', 'card end-card');
  card.append(
    el('div', 'card-kicker', isFinal ? 'THE TIDE IS OUT — GAME OVER' : `${state.round.label} — ROUND OVER`),
    el('h1', 'card-title', isFinal ? 'FINAL SCORE' : 'ROUND SCORE'),
  );
  const big = el('div', 'big-score', String(isFinal ? state.totalScore : state.roundScore));
  card.append(big);
  const stats = el('div', 'end-stats');
  // Best word of THIS round, from this round's history: the running best
  // (state.bestWord) may belong to an earlier round. The final card keeps
  // the all-game best, which is what its "FINAL SCORE" means.
  const roundBest = [...state.history].sort((a, b) => b.points - a.points)[0] ?? null;
  const bestEntry = isFinal ? state.bestWord : roundBest;
  const best = bestEntry ? `${bestEntry.word} (+${bestEntry.points})` : '—';
  stats.append(
    el('div', 'end-stat', `Words found: ${state.history.length}`),
    el('div', 'end-stat', `Best word: ${best}`),
    el('div', 'end-stat', `Theme words: ${state.history.filter((h) => h.theme).length}`),
  );
  card.append(stats);
  if (!isFinal) {
    const next = el('button', 'btn primary big', `▶  NEXT ROUND — ${state.nextRoundName}`);
    next.id = 'nextBtn';
    next.addEventListener('click', on.next);
    card.append(next);
  }
  const again = el('button', 'btn big', '↻  PLAY AGAIN (restart all 3 rounds)');
  again.id = 'againBtn';
  again.addEventListener('click', on.restart);
  card.append(again);
  overlay.append(card);
}
