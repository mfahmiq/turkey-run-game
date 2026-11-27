// Keyboard and mouse input: WASD / arrows to sneak, Shift to sprint, Space
// to Gobble Dash, M to mute, P / Esc to pause, Enter / Space / click to
// confirm on menus. A mouse click also sets a walk target the turkey
// strolls toward, so the game plays with the mouse alone too.
export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;
export const ACTION_DASH = 4;
export const ACTION_MUTE = 8;

const KEY_ACTIONS = {
  Enter: ACTION_CONFIRM,
  Escape: ACTION_PAUSE,
  KeyP: ACTION_PAUSE,
  Space: ACTION_DASH,
  KeyM: ACTION_MUTE,
};

export function createInput(canvas) {
  const keys = new Set();
  let queuedActions = 0;
  let clickTarget = null;
  let clickQueued = false;

  function onKeyDown(event) {
    if (event.repeat) return;
    keys.add(event.code);
    const action = KEY_ACTIONS[event.code];
    if (action !== undefined) {
      queuedActions |= action;
      // Space is both "dash" in play and "confirm" on menus; main.js decides.
      if (event.code === 'Space') queuedActions |= ACTION_CONFIRM;
      event.preventDefault();
    }
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.code)) {
      event.preventDefault();
    }
  }

  function onKeyUp(event) {
    keys.delete(event.code);
  }

  function onPointerDown(event) {
    const rect = canvas.getBoundingClientRect();
    clickTarget = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    clickQueued = true;
    queuedActions |= ACTION_CONFIRM;
  }

  function onBlur() {
    keys.clear();
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onBlur);
  canvas.addEventListener('pointerdown', onPointerDown);

  function direction() {
    let x = 0;
    let y = 0;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) x -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) x += 1;
    if (keys.has('KeyW') || keys.has('ArrowUp')) y -= 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) y += 1;
    if (x !== 0 && y !== 0) {
      const length = Math.hypot(x, y);
      x /= length;
      y /= length;
    }
    return { x, y, sprint: keys.has('ShiftLeft') || keys.has('ShiftRight') };
  }

  return {
    direction,
    takeActions() {
      const actions = queuedActions;
      queuedActions = 0;
      return actions;
    },
    takeClickTarget() {
      const target = clickQueued ? clickTarget : null;
      clickQueued = false;
      return target;
    },
  };
}
