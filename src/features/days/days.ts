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
 * Christmas is a season and has a folder to itself. These are single days:
 * his birthday, the two national holidays, and Easter. The first three stay
 * where they are put. Easter moves, and because it moves it can land on his
 * birthday, as it does in 2029, so everything here is a list of days rather
 * than the one day it is, and nothing one of them puts up may stand where
 * another one does.
 */

/** 25 March 1821, and the Annunciation with it. */
export const INDEPENDENCE: CalendarDate = { day: 25, month: 3 }

/** 28 October 1940. */
export const OCHI: CalendarDate = { day: 28, month: 10 }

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

/** Easter Sunday and the Monday after it, which is as much of a holiday. */
function isEaster(date: Date): boolean {
  const sunday = orthodoxEaster(date.getFullYear())
  return [0, 1].some((after) => {
    const day = new Date(sunday)
    day.setDate(sunday.getDate() + after)
    return (
      day.getMonth() === date.getMonth() && day.getDate() === date.getDate()
    )
  })
}

/** Every one of them that falls on a date. Usually none, and once in 2029 two. */
export function daysOn(date: Date): SpecialDay[] {
  const out: SpecialDay[] = []
  if (isOn(date, BIRTHDAY)) out.push('birthday')
  if (isOn(date, INDEPENDENCE)) out.push('independence')
  if (isOn(date, OCHI)) out.push('ochi')
  if (isEaster(date)) out.push('easter')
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
 * What the townspeople have in their hands: a paper flag on the two national
 * days, and at Easter an egg by day and a lit candle after dark.
 */
export function keepsakeFor(
  night: boolean,
  days = TODAY,
): Keepsake | undefined {
  if (days.includes('easter')) return night ? 'candle' : 'egg'
  if (days.includes('independence') || days.includes('ochi')) return 'flag'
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
}

/** The tune for today, or null on a day like any other. */
export const DAY_MOOD: Mood | null = TODAY.length ? DAYS[TODAY[0]].mood : null

/**
 * What somebody has to say about the time of year, before anything else they
 * say: the season first, and then the day.
 */
export function timelyLines(
  npc: Pick<Npc, 'seasonLines' | 'dayLines'>,
  season = SEASON,
  days = TODAY,
): string[] {
  return [
    ...((season && npc.seasonLines) || []),
    ...days.flatMap((day) => npc.dayLines?.[day] ?? []),
  ]
}
