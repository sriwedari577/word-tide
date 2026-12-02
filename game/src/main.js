// Boot and game loop for WORD TIDE. One job: own the game state and the
// rules' flow (start → rounds → end → restart), and drive render.js.
// Scoring lives in scoring.js, tiles in tide.js, words in words.js.
import { ROUNDS, TIDE } from './config.js';
import { attachInput } from './input.js';
import { buildShell, renderFeedback, renderHud, renderOverlay, renderTiles, SCREEN_FINAL, SCREEN_PLAY, SCREEN_ROUND_END, SCREEN_START } from './render.js';
import { scoreGuess } from './scoring.js';
import { stageShot } from './shots.js';
import { catchTile, createTide, stepTide } from './tide.js';

export const game = {
  state: freshState(),
  tide: createTide(1),
  frozen: false,
  lastFrameAt: 0,
  shell: null,
};

function freshState() {
  return {
    screen: SCREEN_START,
    roundIndex: 0,
    round: null,
    tray: [],
    history: [],
    roundScore: 0,
    totalScore: 0,
    combo: 0,
    bestWord: null,
    timeLeftMs: 0,
    feedbackKind: '',
    feedbackMessage: '',
    nextRoundName: '',
  };
}

function startRound(index, seed) {
  const state = game.state;
  state.roundIndex = index;
  state.round = ROUNDS[index];
  state.tray = [];
  state.history = [];
  state.roundScore = 0;
  state.combo = 0;
  state.timeLeftMs = ROUNDS[index].seconds * 1000;
  state.screen = SCREEN_PLAY;
  state.feedbackKind = '';
  state.feedbackMessage = '';
  game.tide = createTide(seed);
  renderOverlay(state, actions);
  renderHud(state);
  renderTiles(game.shell.tide, game.tide.tiles, 0, true);
  showFeedback('', 'Catch a letter — the tide is coming in!');
}

/** Start all 3 rounds from the beginning. `seed` is fixed for shots. */
game.startGame = function startGame(seed = Date.now()) {
  game.state.totalScore = 0;
  game.state.bestWord = null;
  game.frozen = false;
  startRound(0, seed);
};

game.showStart = function showStart() {
  game.state = freshState();
  game.tide = createTide(1);
  renderOverlay(game.state, actions);
  renderHud(game.state);
  renderTiles(game.shell.tide, game.tide.tiles, 0, true);
};

/** Catch one letter: take its tile off the tide into the tray. */
game.catchLetter = function catchLetter(letter) {
  const state = game.state;
  if (state.screen !== SCREEN_PLAY) return false;
  if (state.tray.length >= TIDE.trayMax) {
    showFeedback('bad', 'Your tray is full — submit or clear it first.');
    return false;
  }
  const tile = catchTile(game.tide, letter);
  if (!tile) {
    showFeedback('bad', `No ${letter} on the tide right now — wait for the next wave.`);
    return false;
  }
  state.tray.push(letter);
  renderHud(state);
  renderTiles(game.shell.tide, game.tide.tiles, performance.now(), game.frozen);
  return true;
};

/** Submit the tray as a word, through scoring.js, and show the verdict. */
game.submitWord = function submitWord() {
  const state = game.state;
  if (state.screen !== SCREEN_PLAY) return;
  const word = state.tray.join('');
  const result = scoreGuess(word, { themeWords: state.round.themeWords, found: state.history.map((h) => h.word), combo: state.combo });
  if (!result.ok) {
    // An empty tray is no guess at all: it must not break the combo streak.
    if (result.kind !== 'empty') state.combo = 0;
    showFeedback('bad', result.message);
    if (result.kind !== 'empty') state.tray = [];
    renderHud(state);
    return result;
  }
  state.combo += 1;
  state.roundScore += result.points;
  state.totalScore += result.points;
  const entry = { word, points: result.points, theme: result.theme };
  state.history.push(entry);
  if (!state.bestWord || result.points > state.bestWord.points) state.bestWord = entry;
  if (result.theme) state.timeLeftMs += TIDE.surgeSeconds * 1000;
  state.tray = [];
  showFeedback(result.theme ? 'theme' : 'good', result.message + (result.theme ? `  +${TIDE.surgeSeconds}s tide!` : ''));
  renderHud(state);
  return result;
};

/**
 * Stage a word for screenshots: put its letters in the tray and submit
 * through the real submit path. Only shots.js calls this.
 */
game.submitSeededWord = function submitSeededWord(word) {
  game.state.tray = word.split('');
  return game.submitWord();
};

/** End the current round: round-end screen, or the final screen. */
game.endRound = function endRound() {
  const state = game.state;
  state.tray = [];
  state.timeLeftMs = 0;
  state.nextRoundName = state.roundIndex + 1 < ROUNDS.length ? ROUNDS[state.roundIndex + 1].name : '';
  state.screen = state.roundIndex + 1 < ROUNDS.length ? SCREEN_ROUND_END : SCREEN_FINAL;
  showFeedback('', '');
  renderOverlay(state, actions);
  renderHud(state);
};

game.freeze = function freeze() {
  game.frozen = true;
  renderHud(game.state);
  renderOverlay(game.state, actions);
  renderTiles(game.shell.tide, game.tide.tiles, 0, true);
};

function showFeedback(kind, message) {
  const state = game.state;
  state.feedbackKind = kind;
  state.feedbackMessage = message;
  const fb = document.getElementById('feedback');
  if (fb && message) renderFeedback(kind, message);
  else if (fb) { fb.className = 'feedback'; fb.textContent = ''; }
}

const actions = {
  start: () => game.startGame(),
  next: () => startRound(game.state.roundIndex + 1, Date.now()),
  restart: () => game.startGame(),
  submit: () => game.submitWord(),
  clear: () => {
    game.state.tray = [];
    showFeedback('', 'Tray cleared.');
    renderHud(game.state);
  },
};

function frame(now) {
  if (game.frozen) return;
  const state = game.state;
  if (game.lastFrameAt === 0) game.lastFrameAt = now;
  const dt = Math.min(100, now - game.lastFrameAt);
  game.lastFrameAt = now;
  if (state.screen === SCREEN_PLAY) {
    state.timeLeftMs -= dt;
    stepTide(game.tide, state.round.themeWords, state.history.map((h) => h.word), now, dt);
    if (state.timeLeftMs <= 0) {
      state.timeLeftMs = 0;
      game.endRound();
    } else {
      renderHud(state);
      renderTiles(game.shell.tide, game.tide.tiles, now, false);
    }
  }
  requestAnimationFrame(frame);
}

function boot() {
  game.shell = buildShell(actions);
  attachInput({
    tideEl: game.shell.tide,
    isPlaying: () => game.state.screen === SCREEN_PLAY,
    onCatch: (letter) => game.catchLetter(letter),
    onSubmit: () => game.submitWord(),
    onBackspace: () => {
      game.state.tray.pop();
      renderHud(game.state);
    },
    onClear: actions.clear,
    // Enter off the play screen: advance from a round-end card, otherwise
    // (start / final) start a fresh game. Restarting from round-end would
    // throw away the rounds already played.
    onStart: () => {
      if (game.state.screen === SCREEN_ROUND_END) startRound(game.state.roundIndex + 1, Date.now());
      else if (game.state.screen !== SCREEN_PLAY) game.startGame();
    },
  });
  const shot = new URLSearchParams(window.location.search).get('shot');
  if (shot) {
    stageShot(shot, game);
  } else {
    game.showStart();
  }
  document.getElementById('status').textContent = 'Word Tide loaded. Press Start to play.';
  requestAnimationFrame(frame);
}

boot();
