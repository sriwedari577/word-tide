// Deterministic screenshot scenes behind ?shot=howto|play|feedback|end.
// One job: stage a real game state through the same actions a player uses
// (start, catch, submit, end round) with a fixed seed, then freeze the
// tide so the frame is identical every time it is taken. Unknown names
// stage the how-to screen. No fake state: every shot is a state the real
// rules can produce.
import { forceTiles } from './tide.js';

/** Stage `name` on `game` (the object main.js builds) and freeze it. */
export function stageShot(name, game) {
  if (name === 'play') {
    game.startGame(7);
    game.submitSeededWord('SAND');
    forceTiles(game.tide, ['W', 'A', 'V', 'E', 'S', 'R', 'T', 'O', 'L', 'N'], 0);
    for (const letter of ['W', 'A', 'V', 'E']) game.catchLetter(letter);
    game.state.timeLeftMs = 36000;
    game.freeze();
    return;
  }
  if (name === 'feedback') {
    game.startGame(7);
    game.submitSeededWord('SAND');
    forceTiles(game.tide, ['C', 'O', 'R', 'A', 'L', 'W', 'V', 'E', 'S', 'T'], 0);
    for (const letter of ['C', 'O', 'R', 'A', 'L']) game.catchLetter(letter);
    game.submitWord();
    game.state.timeLeftMs = 31000;
    game.freeze();
    return;
  }
  if (name === 'end') {
    game.startGame(7);
    game.submitSeededWord('SAND');
    game.submitSeededWord('CORAL');
    game.submitSeededWord('WAVE');
    game.endRound();
    game.freeze();
    return;
  }
  game.showStart();
  game.freeze();
}
