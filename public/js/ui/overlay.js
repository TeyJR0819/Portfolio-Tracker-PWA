// Overlays: the setup wizard, the lock screen, dialogs and the transaction drawer.
// Maintains a stack so only the topmost overlay handles Escape and focus trapping.

import { byId } from './dom.js';

// Must match --duration-overlay in css/base.css.
const CLOSE_DELAY_MS = 280;
const FOCUSABLE = 'button:not([disabled]), input:not([disabled]), select:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

const overlayStack = [];

export function hasOpenOverlay() {
  return overlayStack.length > 0;
}

export function createOverlay(id, { dismissible = true, beforeClose = null, onClose = null } = {}) {
  const root = byId(id);
  let returnFocusTo = null;
  let closeTimer = null;
  let isCheckingClose = false;

  const isTopOverlay = () => overlayStack[overlayStack.length - 1] === root;

  function getFocusable() {
    return [...root.querySelectorAll(FOCUSABLE)].filter((element) => !element.closest('[hidden]'));
  }

  function handleKeydown(event) {
    if (!isTopOverlay()) return;
    if (event.key === 'Escape' && dismissible) {
      event.preventDefault();
      requestClose();
      return;
    }
    if (event.key !== 'Tab') return;

    const items = getFocusable();
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];

    // Focus can fall to the page itself, for example when the Save button is disabled while saving.
    if (!root.contains(document.activeElement)) {
      event.preventDefault();
      first.focus();
    } else if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function open({ focusSelector = null } = {}) {
    clearTimeout(closeTimer);
    closeTimer = null;
    if (!overlayStack.includes(root)) {
      overlayStack.push(root);
      returnFocusTo = document.activeElement;
    }
    root.hidden = false;
    document.body.classList.add('is-scroll-locked');
    document.removeEventListener('keydown', handleKeydown);
    document.addEventListener('keydown', handleKeydown);

    requestAnimationFrame(() => {
      root.classList.add('is-open');
      const target = (focusSelector && root.querySelector(focusSelector)) || getFocusable()[0];
      target?.focus();
    });
  }

  async function requestClose() {
    if (root.hidden || closeTimer !== null || isCheckingClose) return;
    if (beforeClose) {
      isCheckingClose = true;
      let allowed = true;
      try {
        allowed = await beforeClose();
      } finally {
        isCheckingClose = false;
      }
      if (!allowed) return;
    }
    close({ force: true });
  }

  function close({ force = false } = {}) {
    if (!force && beforeClose) {
      requestClose();
      return;
    }
    if (root.hidden || closeTimer !== null) return;
    root.classList.remove('is-open');
    document.removeEventListener('keydown', handleKeydown);

    closeTimer = setTimeout(() => {
      closeTimer = null;
      const index = overlayStack.lastIndexOf(root);
      if (index !== -1) overlayStack.splice(index, 1);
      root.hidden = true;
      if (overlayStack.length === 0) document.body.classList.remove('is-scroll-locked');
      returnFocusTo?.focus?.();
      onClose?.();
    }, CLOSE_DELAY_MS);
  }

  if (dismissible) {
    root.addEventListener('click', (event) => {
      if (event.target === root) requestClose();
    });
    root.querySelectorAll('[data-overlay-close]').forEach((button) => button.addEventListener('click', requestClose));
  }

  return { open, close, root };
}
