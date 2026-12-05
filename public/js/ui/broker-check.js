// The "Broker check" card on the Summary tab. It lists where the quantities the brokers report
// differ from the quantities in the ledger and lets the user reconcile mismatches in one tap.

import { QUANTITY_DECIMALS } from '../config.js';
import { findAccount } from '../logic/catalog.js';
import { formatNumber } from '../logic/format.js';
import { MATCH_STATES, reconcileBalances } from '../logic/reconcile.js';
import { byId, createElement } from './dom.js';
import { renderTable } from './table.js';

let reconcileHandler = null;

export function setBrokerReconcileHandler(handler) {
  reconcileHandler = handler;
}

const STATE_BADGES = Object.freeze({
  [MATCH_STATES.match]: { text: 'Matches', tone: 'positive' },
  [MATCH_STATES.differs]: { text: 'Differs', tone: 'warning' },
  [MATCH_STATES.missingInLedger]: { text: 'Not in ledger', tone: 'warning' },
  [MATCH_STATES.missingAtBroker]: { text: 'Not at broker', tone: 'negative' },
});

function buildColumns() {
  return [
    { label: 'Broker', render: (row) => row.broker },
    { label: 'Asset', render: (row) => row.asset },
    { label: 'Ledger', numeric: true, render: (row) => formatNumber(row.ledgerQty, QUANTITY_DECIMALS) },
    { label: 'Broker says', numeric: true, render: (row) => formatNumber(row.brokerQty, QUANTITY_DECIMALS) },
    {
      label: 'Difference',
      numeric: true,
      render: (row) => formatNumber(row.difference, QUANTITY_DECIMALS),
      tone: (row) => (row.state === MATCH_STATES.match ? 0 : row.difference),
    },
    { label: 'Result', render: (row) => STATE_BADGES[row.state].text, badge: (row) => STATE_BADGES[row.state] },
    {
      label: 'Action',
      render: () => '',
      action: (row) => {
        if (row.state === MATCH_STATES.match || !reconcileHandler) return null;
        return {
          label: 'Reconcile',
          ariaLabel: `Reconcile ${row.broker} ${row.asset}`,
          onClick: () => reconcileHandler(buildReconcilePrefill(row)),
        };
      },
    },
  ];
}

function buildReconcilePrefill(row) {
  if (findAccount(row.asset)) {
    return {
      kind: 'adjust',
      account: row.asset,
      amount: row.brokerQty,
      note: `Reconciled to ${row.broker} balance`,
    };
  }
  return {
    kind: row.difference > 0 ? 'buy' : 'sell',
    broker: row.broker,
    asset: row.asset,
    quantity: Math.abs(row.difference),
    useCash: false,
    note: `Reconciled to ${row.broker} balance`,
  };
}

function renderStatusPills(statuses) {
  const container = byId('broker-check-status');
  if (statuses.length === 0) {
    container.replaceChildren(
      createElement('p', {
        className: 'card-note',
        text: 'Broker sync is not configured yet. Automatic balance checks appear here once Cloudflare Worker sync keys are set.',
      }),
    );
    return;
  }

  const pills = statuses.map((status) => {
    const time = new Date(status.syncedAt).toLocaleString();
    const action = status.broker === 'Ledger' ? 'updated' : 'read';
    const summary = !status.ok
      ? `${status.broker}: failed at ${time} (${status.message})`
      : status.message
        ? `${status.broker}: ${action} ${time} (${status.message})`
        : `${status.broker}: ${action} ${time}`;

    const pill = createElement('span', {
      className: 'broker-status-pill',
      attributes: { 'data-tone': status.ok ? 'ok' : 'error' },
    });
    pill.append(createElement('span', { className: 'broker-status-dot', attributes: { 'aria-hidden': 'true' } }), document.createTextNode(summary));
    return pill;
  });

  container.replaceChildren(...pills);
}

export function renderBrokerCheck({ positions, brokerSync }) {
  const { balances, statuses } = brokerSync;
  renderStatusPills(statuses);

  // A broker whose last read failed is left out, so old numbers never look current.
  const syncedBrokers = statuses.filter((status) => status.ok).map((status) => status.broker);
  const rows = reconcileBalances({ brokerBalances: balances, positions, syncedBrokers });

  renderTable('table-broker-check', {
    columns: buildColumns(),
    rows,
    emptyMessage: syncedBrokers.length > 0 ? 'Nothing to compare.' : 'No broker has been read yet.',
  });
}
