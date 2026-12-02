// Input: keyboard and mouse, and nothing else. One job: turn key presses
// and tile clicks into the game's three actions (catch, submit, undo).
// It never decides whether an action is legal — main.js does.
export function attachInput({ tideEl, isPlaying, onCatch, onSubmit, onBackspace, onClear, onStart }) {
  tideEl.addEventListener('catch-tile', (event) => {
    if (isPlaying()) onCatch(event.detail.letter);
  });
  document.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key;
    if (key === 'Enter') {
      if (isPlaying()) { event.preventDefault(); onSubmit(); }
      else onStart();
      return;
    }
    if (key === 'Backspace') {
      if (isPlaying()) { event.preventDefault(); onBackspace(); }
      return;
    }
    if (key === 'Escape') {
      if (isPlaying()) onClear();
      return;
    }
    if (/^[a-zA-Z]$/.test(key) && isPlaying()) {
      event.preventDefault();
      onCatch(key.toUpperCase());
    }
  });
}
