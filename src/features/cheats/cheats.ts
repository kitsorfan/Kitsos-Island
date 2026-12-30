import { SEASON_FROM, inSeason } from '../christmas/season'
import { DAYS, daysOn } from '../days/days'
import type { SpecialDay } from '../../types'

/**
 * The words that do something when they are typed into the settings.
 *
 * There is one so far. `calendar` brings out a calendar, and the island can
 * be opened on any day of it: Easter in July, or the snow in August. The one
 * on the basement wall is a different calendar, and knows nothing about this.
 */

/** The same word in both languages, without its capitals or its accents. */
const CALENDAR = ['calendar', 'ημερολογιο']

export function opensCalendar(typed: string): boolean {
  const word = typed
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
  return CALENDAR.includes(word)
}

const CHRISTMAS = { name: 'Christmas on the island', icon: '🎄' }

/** What the island does with a date. Nothing at all, for most of the year. */
export function celebrationsOn(date: Date): string[] {
  return [
    ...(inSeason(date) ? [CHRISTMAS.name] : []),
    ...daysOn(date).map((day) => DAYS[day].name),
  ]
}

export interface Celebration {
  name: string
  icon: string
  /** The first day of it. */
  date: Date
}

/**
 * Everything there is to see in a year, in the order it comes round. Found by
 * asking about each day in turn rather than from a list of its own, so a day
 * added to the island turns up here by itself, and Easter is wherever it is.
 */
export function celebrationsIn(year: number): Celebration[] {
  const found = new Map<SpecialDay, Celebration>()
  for (const date of daysOf(year)) {
    for (const day of daysOn(date)) {
      const { name, icon } = DAYS[day]
      if (!found.has(day)) found.set(day, { name, icon, date })
    }
  }
  const { day, month } = SEASON_FROM
  const christmas = { ...CHRISTMAS, date: noon(year, month - 1, day) }
  return [...found.values(), christmas]
}

function daysOf(year: number): Date[] {
  return Array.from({ length: 12 }, (_, month) =>
    Array.from({ length: monthLength(year, month) }, (_, i) =>
      noon(year, month, i + 1),
    ),
  ).flat()
}

/** Months are counted from nought here, the way Date counts them. */
export const noon = (year: number, month: number, day: number) =>
  new Date(year, month, day, 12)

export const monthLength = (year: number, month: number) =>
  new Date(year, month + 1, 0).getDate()

/** How many squares are empty before the first, in a week that starts Monday. */
export const blanksBefore = (year: number, month: number) =>
  (new Date(year, month, 1).getDay() + 6) % 7

/** The same day in another month or year, or the last one it has. */
export const turnedTo = (year: number, month: number, day: number) =>
  noon(year, month, Math.min(day, monthLength(year, month)))
