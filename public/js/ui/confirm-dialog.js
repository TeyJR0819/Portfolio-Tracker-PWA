// Styled in-app confirmation modal replacing native window.confirm().

import { byId } from './dom.js';
import { createOverlay } from './overlay.js';

let dialog = null;

function ensureDialog() {
  if (dialog) return dialog;

  const title = byId('confirm-title');
  const message = byId('confirm-message');
  const acceptButton = byId('confirm-accept');
  const cancelButton = byId('confirm-cancel');
  let pendingResolve = null;

  const overlay = createOverlay('confirm-dialog', {
    onClose: () => {
      if (pendingResolve) {
        const resolve = pendingResolve;
        pendingResolve = null;
        resolve(false);
      }
    },
  });

  function settle(result) {
    const resolve = pendingResolve;
    pendingResolve = null;
    overlay.close({ force: true });
    resolve?.(result);
  }

  acceptButton.addEventListener('click', () => settle(true));
  cancelButton.addEventListener('click', () => settle(false));

  dialog = {
    ask({ title: heading = 'Confirm', message: body = '', confirmLabel = 'Confirm', cancelLabel = 'Cancel', danger = false } = {}) {
      if (pendingResolve) pendingResolve(false);
      title.textContent = heading;
      message.textContent = body;
      acceptButton.textContent = confirmLabel;
      cancelButton.textContent = cancelLabel;
      acceptButton.classList.toggle('button-danger', danger);
      acceptButton.classList.toggle('button-primary', !danger);

      return new Promise((resolve) => {
        pendingResolve = resolve;
        overlay.open({ focusSelector: '#confirm-cancel' });
      });
    },
  };

  return dialog;
}

export function confirmAction(options) {
  return ensureDialog().ask(options);
}
