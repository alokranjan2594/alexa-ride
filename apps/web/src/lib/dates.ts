const DAY_MS = 86_400_000;
const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

/** Today in India, as 2026-12-19, whatever the visitor's own time zone. */
export const todayInIndia = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());

const parseDay = (day: string | null) => {
  if (!day || !ISO_DAY.test(day)) return null;
  const date = new Date(`${day}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? null : date;
};

const formatDay = (date: Date) =>
  new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);

/** Describes a trip. Both days count, so a same-day rental is one day. */
export function describeTrip(pickup: string | null, dropoff: string | null) {
  const from = parseDay(pickup);
  const to = parseDay(dropoff);
  if (!from || !to || to < from) return null;
  const days = (to.getTime() - from.getTime()) / DAY_MS + 1;
  return {
    from: formatDay(from),
    to: formatDay(to),
    days: days === 1 ? '1 day' : `${days} days`,
  };
}
