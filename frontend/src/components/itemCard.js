// Compact post summary for lists (UC-001, UC-011). Shows public fields only.
import { escapeHtml } from '../utils/escapeHtml.js';

const TYPE_LABELS = {
  lost: 'Lost',
  found: 'Found',
};

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

// dateFoundLost is a plain YYYY-MM-DD date (no time zone), so it is formatted by hand
function formatWhen(item) {
  const [y, m, d] = item.dateFoundLost.split('-').map(Number);
  let text = `${d} ${MONTHS[m - 1]} ${y}`;

  if (item.timeFrom) {
    text += `, ${item.timeFrom}${item.timeTo ? `–${item.timeTo}` : ''}`;
  }

  return text;
}

export function itemCard(item) {
  return `
    <a class="item" href="#/items/${Number(item.id)}">
      <div>
        <h3>${TYPE_LABELS[item.type] ?? escapeHtml(item.type)}</h3>
        <h3>${escapeHtml(item.title)}</h3>
        <p>Category: ${escapeHtml(item.category?.name)}</p>
        <p>Location: ${escapeHtml(item.location?.name || 'not specified')}</p>
        <p>When: ${formatWhen(item)}</p>
      </div>
    </a>
  `;
}