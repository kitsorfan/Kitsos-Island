/**
 * What day it is, for everything on the island that dresses for one.
 *
 * It is the visitor's own clock, so a day begins at their midnight wherever
 * they are, unless the address asks for another: `?date=2027-05-02` is the
 * island as it will be that Easter. Nobody should have to wait for one to
 * see whether the eggs are the right red. The calendar in features/cheats
 * writes that address for them.
 *
 * It is in the address rather than put away in the browser so that it can be
 * seen, sent to somebody, and got rid of, and so that nobody comes back in a
 * month to an island that is still in the middle of October.
 */
export function today(): Date {
  return askedDate() ?? new Date()
}

/** The day the address asks for, or null when it leaves it to the clock. */
export function askedDate(
  search = typeof location === 'undefined' ? '' : location.search,
): Date | null {
  return readDate(new URLSearchParams(search).get('date') ?? '')
}

/** This page on another day, or on whatever today is when there is none. */
export function addressOn(date: Date | null, href = location.href): string {
  const url = new URL(href)
  // Going to the same page with only a # after it would not load it again.
  url.hash = ''
  if (date) url.searchParams.set('date', writeDate(date))
  else url.searchParams.delete('date')
  return url.href
}

/** Noon on a date written 2027-05-02, or null for anything that is not one. */
export function readDate(text: string): Date | null {
  const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text)
  if (!parts) return null
  const [year, month, day] = parts.slice(1).map(Number)
  const date = new Date(year, month - 1, day, 12)
  // The thirtieth of February rolls over into March, and is not a date.
  return date.getMonth() === month - 1 && date.getDate() === day ? date : null
}

function writeDate(date: Date): string {
  const two = (n: number) => String(n).padStart(2, '0')
  const year = String(date.getFullYear()).padStart(4, '0')
  return `${year}-${two(date.getMonth() + 1)}-${two(date.getDate())}`
}
