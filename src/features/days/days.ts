import type { Keepsake, Npc, SpecialDay } from '../../types'
import { BIRTHDAY } from '../calendar/calendar'
import type { CalendarDate } from '../calendar/calendar'
import { SEASON } from '../christmas/season'
import type { Mood } from '../radio/music'
import { TRAILER } from '../trailer/rig'
import { today } from './today'

/**
 * The days of the year the island makes something of.
 *
 * Christmas is a season and has a folder to itself. These are single days,
 * and most of them stay where they are put. Easter moves, and takes Clean
 * Monday with it, and because it moves it can land on his birthday, as it
 * does in 2029, or on May Day. So everything here is a list of days rather
 * than the one day it is, and nothing Easter puts up may stand where any of
 * the others do.
 */

/** Saint Basil's, and the middle of the Christmas season. */
export const NEW_YEAR: CalendarDate = { day: 1, month: 1 }

/** 25 March 1821, and the Annunciation with it. */
export const INDEPENDENCE: CalendarDate = { day: 25, month: 3 }

/** 28 October 1940. */
export const OCHI: CalendarDate = { day: 28, month: 10 }

export const MAY_DAY: CalendarDate = { day: 1, month: 5 }

/** The Dormition, and a feast in the square of every village there is. */
export const PANIGIRI: CalendarDate = { day: 15, month: 8 }

/** The day the first version of the island went up, and the year. */
export const OPENED: CalendarDate & { year: number } = {
  day: 25,
  month: 9,
  year: 2026,
}

/** How old the island turns in a year, or was, or will be. */
export const islandAge = (date: Date) => date.getFullYear() - OPENED.year

/**
 * Easter Sunday in the Orthodox church, which is the Greek one.
 *
 * The arithmetic is Meeus's for the Julian calendar, which is the one the
 * church still reckons Easter by; the date is then moved on by however many
 * days that calendar has fallen behind the ordinary one. That is thirteen
 * until 2100, and worked out here rather than written down.
 */
export function orthodoxEaster(year: number): Date {
  const moon = (19 * (year % 19) + 15) % 30
  const weekday = (2 * (year % 4) + 4 * (year % 7) - moon + 34) % 7
  const days = moon + weekday + 114
  const behind = Math.floor(year / 100) - Math.floor(year / 400) - 2
  return new Date(year, Math.floor(days / 31) - 1, (days % 31) + 1 + behind)
}

const isOn = (date: Date, { day, month }: CalendarDate) =>
  date.getDate() === day && date.getMonth() === month - 1

/** Whole days from Easter Sunday to a date, and less than nought before it. */
function sinceEaster(date: Date): number {
  // Counted in UTC, where no day is an hour longer than the one before it.
  const count = (d: Date) =>
    Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000
  return count(date) - count(orthodoxEaster(date.getFullYear()))
}

/** The first Monday of Lent, seven weeks before the Monday after Easter. */
const CLEAN_MONDAY = -48

/**
 * Every one of them that falls on a date. Usually none, and now and then two:
 * the first of those is the one that gets to choose the music.
 */
export function daysOn(date: Date): SpecialDay[] {
  const out: SpecialDay[] = []
  const easter = sinceEaster(date)
  if (isOn(date, NEW_YEAR)) out.push('newyear')
  if (easter === CLEAN_MONDAY) out.push('cleanmonday')
  if (isOn(date, BIRTHDAY)) out.push('birthday')
  if (isOn(date, INDEPENDENCE)) out.push('independence')
  if (isOn(date, OCHI)) out.push('ochi')
  // The Monday after it as well, which is as much of a holiday.
  if (easter === 0 || easter === 1) out.push('easter')
  if (isOn(date, MAY_DAY)) out.push('mayday')
  if (isOn(date, PANIGIRI)) out.push('panigiri')
  // Nobody has a birthday on the day they are born.
  if (isOn(date, OPENED) && islandAge(date) > 0) out.push('anniversary')
  return out
}

/**
 * What today is, for this visit. Read once as the page loads, like the
 * Christmas season, and for the same reasons; and never for the trailer.
 */
export const TODAY: SpecialDay[] = TRAILER ? [] : daysOn(today())

export const isToday = (day: SpecialDay) => TODAY.includes(day)

/** Either of the two with the flags out. */
export const NATIONAL = isToday('independence') || isToday('ochi')

/**
 * What the townspeople have in their hands: a pomegranate at New Year, a
 * paper flag on the two national days, an egg at Easter and a lit candle
 * after dark, and flowers on the first of May.
 */
export function keepsakeFor(
  night: boolean,
  days = TODAY,
): Keepsake | undefined {
  if (days.includes('easter')) return night ? 'candle' : 'egg'
  if (days.includes('independence') || days.includes('ochi')) return 'flag'
  if (days.includes('newyear')) return 'pomegranate'
  if (days.includes('mayday')) return 'posy'
  return undefined
}

interface DayCard {
  /** What it is called, for the calendar in features/cheats. */
  name: string
  /** What the title screen says, under the name of the island. */
  greeting: string
  icon: string
  /** What plays outdoors, day and night. */
  mood: Mood
}

export const DAYS: Record<SpecialDay, DayCard> = {
  newyear: {
    name: 'New Year’s Day',
    greeting: 'Happy New Year! There is a coin hidden in the vasilopita.',
    icon: '🪙',
    mood: 'newyear',
  },
  cleanmonday: {
    name: 'Clean Monday',
    greeting: 'Clean Monday. Look up, the kites are out!',
    icon: '🪁',
    mood: 'kites',
  },
  birthday: {
    name: 'Kitsos’ birthday',
    greeting: 'It is Kitsos’ birthday today. The cake is by the square!',
    icon: '🎂',
    mood: 'birthday',
  },
  independence: {
    name: 'Greek Independence Day',
    greeting: '25 March 1821. Happy Greek Independence Day!',
    icon: '💙',
    mood: 'parade',
  },
  ochi: {
    name: 'Ochi Day',
    greeting: '28 October 1940. Happy Ochi Day!',
    icon: '💙',
    mood: 'parade',
  },
  easter: {
    name: 'Greek Easter',
    greeting: 'Christos Anesti! Happy Easter!',
    icon: '🕯️',
    mood: 'easter',
  },
  mayday: {
    name: 'May Day',
    greeting: 'Happy May Day! There is a wreath on every door.',
    icon: '🌼',
    mood: 'mayday',
  },
  panigiri: {
    name: 'The fifteenth of August',
    greeting: 'The fifteenth of August. The tables are out, sit anywhere!',
    icon: '🎻',
    mood: 'panigiri',
  },
  anniversary: {
    name: 'The island’s birthday',
    greeting: 'The island’s own birthday! It opened on 25 September 2026.',
    icon: '🏝️',
    mood: 'birthday',
  },
}

/** The tune for today, or null on a day like any other. */
export const DAY_MOOD: Mood | null = TODAY.length ? DAYS[TODAY[0]].mood : null

/**
 * What somebody has to say about the time of year, before anything else they
 * say: the day first, and then the season. The day is over sooner.
 */
export function timelyLines(
  npc: Pick<Npc, 'seasonLines' | 'dayLines'>,
  season = SEASON,
  days = TODAY,
): string[] {
  return [
    ...days.flatMap((day) => npc.dayLines?.[day] ?? []),
    ...((season && npc.seasonLines) || []),
  ]
}
