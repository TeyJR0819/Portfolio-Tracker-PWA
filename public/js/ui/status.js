// Connection status: the chip in the header (including live USD/MYR rate),
// the warning banner with inline retry actions, and the loading indicators.

import { listPriceFallbacks } from '../logic/calculations.js';
import { formatTime } from '../logic/format.js';
import { byId, createElement } from './dom.js';

function buildChip(state, usdRate) {
  const { priceInfo, dataInfo } = state;
  const rateSuffix = usdRate ? ` · USD/MYR ${usdRate.toFixed(4)}` : '';

  if (!priceInfo) return { tone: 'busy', text: 'Loading prices' };
  if (dataInfo?.isOffline) return { tone: 'warning', text: `Saved copy from ${formatTime(dataInfo.savedAt)}${rateSuffix}` };
  if (priceInfo.status === 'partial') return { tone: 'warning', text: `Some prices are old${rateSuffix}` };
  if (priceInfo.status === 'failed') {
    const text = priceInfo.updatedAt ? `Old prices from ${formatTime(priceInfo.updatedAt)}` : 'Prices unavailable';
    return { tone: 'warning', text: `${text}${rateSuffix}` };
  }
  return { tone: 'ok', text: `Prices updated ${formatTime(priceInfo.updatedAt)}${rateSuffix}` };
}

function buildNotices(state, holdings) {
  const notices = [];
  const { priceInfo, dataInfo } = state;

  if (dataInfo?.isOffline) {
    notices.push({
      text: `Cannot reach Supabase (${dataInfo.errorMessage}). Showing the copy saved at ${formatTime(dataInfo.savedAt)}; adding entries is paused.`,
      retry: true,
    });
  }
  if (dataInfo && !dataInfo.isOffline && state.positions.length === 0) {
    notices.push({
      text: 'No holdings returned from Supabase yet. Choose Add entry to record your first holding, wait for the next broker sync, or verify your owner-only Row Level Security policy if holdings already exist.',
      retry: false,
    });
  }
  if (priceInfo?.status === 'failed') {
    notices.push({
      text: `Live prices are unavailable (${priceInfo.errorMessage}). Last saved prices are shown.`,
      retry: true,
    });
  }

  if (priceInfo?.status === 'partial') {
    notices.push({
      text: `Some prices could not be updated (${priceInfo.errorMessage}). Last saved prices are used for those assets.`,
      retry: true,
    });
  }

  const fallbacks = listPriceFallbacks(holdings);
  if (fallbacks.length > 0) {
    notices.push({
      text: `No market price for ${fallbacks.join(', ')}. These assets are valued at their average cost.`,
      retry: false,
    });
  }
  return notices;
}

export function renderStatus(state, holdings, usdRate = null) {
  const chip = byId('sync-status');
  const { tone, text } = buildChip(state, usdRate);
  chip.dataset.tone = tone;
  byId('sync-status-text').textContent = text;

  const banner = byId('notice-banner');
  const notices = buildNotices(state, holdings);
  const items = notices.map(({ text: noticeText, retry }) => {
    const row = createElement('div', { className: 'notice-banner-item' });
    row.append(createElement('p', { text: noticeText }));
    if (retry) {
      row.append(
        createElement('button', {
          className: 'button-table',
          text: 'Retry',
          attributes: { type: 'button', 'data-action': 'retry' },
        }),
      );
    }
    return row;
  });
  banner.replaceChildren(...items);
  banner.hidden = items.length === 0;
}

export function setFetching(isFetching) {
  byId('loading-bar').hidden = !isFetching;
  document.querySelectorAll('[data-action="refresh"]').forEach((button) => {
    button.disabled = isFetching;
  });
}

export function finishInitialLoad() {
  document.body.classList.remove('is-initial-load');
}

export function showDataError(message) {
  byId('data-error-message').textContent = message;
  byId('data-error').hidden = false;
}

export function hideDataError() {
  byId('data-error').hidden = true;
}

export function showFatalError(message) {
  const box = byId('fatal-error');
  box.textContent = message;
  box.hidden = false;
  document.body.classList.remove('is-initial-load');
}
