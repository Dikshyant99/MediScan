import type { Medicine } from '@/data/mock-cabinet';

/** A medicine is "expiring soon" within this many days. */
export const SOON_DAYS = 30;

export type ExpiryStatus = 'expired' | 'soon' | 'ok';

const DAY_MS = 24 * 60 * 60 * 1000;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function parseDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** Whole days from today until the expiry date (negative once expired). */
export function daysUntil(iso: string, today = new Date()) {
  return Math.round((parseDate(iso).getTime() - startOfDay(today).getTime()) / DAY_MS);
}

export function expiryStatus(iso: string, today = new Date()): ExpiryStatus {
  const days = daysUntil(iso, today);
  if (days < 0) return 'expired';
  if (days <= SOON_DAYS) return 'soon';
  return 'ok';
}

/** "2 Dec 2026" for dates near now, "Aug 2027" for ones far away. */
export function formatExpiry(iso: string, today = new Date()) {
  const date = parseDate(iso);
  const month = MONTHS[date.getMonth()];
  return expiryStatus(iso, today) === 'ok'
    ? `${month} ${date.getFullYear()}`
    : `${date.getDate()} ${month} ${date.getFullYear()}`;
}

/** Short label for the status pill. */
export function statusLabel(iso: string, today = new Date()) {
  const days = daysUntil(iso, today);
  if (days < 0) return 'Expired';
  if (days === 0) return 'Today';
  if (days <= SOON_DAYS) return `${days} ${days === 1 ? 'day' : 'days'}`;
  return 'In date';
}

/** One line under the name, e.g. "Expires 22 Dec 2026" or "Expired 2 Dec 2026". */
export function expiryLine(iso: string, today = new Date()) {
  const verb = expiryStatus(iso, today) === 'expired' ? 'Expired' : 'Expires';
  return `${verb} ${formatExpiry(iso, today)}`;
}

const ORDER: Record<ExpiryStatus, number> = { expired: 0, soon: 1, ok: 2 };

/** Expired first, then expiring soon, then the rest, soonest first. */
export function sortByUrgency(list: Medicine[], today = new Date()) {
  return [...list].sort((a, b) => {
    const byStatus = ORDER[expiryStatus(a.expiresOn, today)] - ORDER[expiryStatus(b.expiresOn, today)];
    return byStatus !== 0 ? byStatus : a.expiresOn.localeCompare(b.expiresOn);
  });
}
