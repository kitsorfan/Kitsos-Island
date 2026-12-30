import { today } from '../days/today'
import { TRAILER } from '../trailer/rig'

/**
 * When it is Christmas on the island.
 *
 * From the first of December to the seventh of January, both ends in: the
 * seventh is Saint John's, which is the day a Greek house takes its tree
 * down. The date is the visitor's own, read off their clock, so it turns
 * over at their midnight and needs nobody to deploy anything.
 *
 * This is not the calendar on the basement wall. That one is an egg that
 * dresses a single room for the twenty-fifth, whatever day it really is;
 * this one dresses the whole island, by the date it actually is. The single
 * days that get the same treatment are in features/days.
 */

/** The first day of it, and the last. */
export const SEASON_FROM = { day: 1, month: 12 }
export const SEASON_TO = { day: 7, month: 1 }

export function inSeason(date: Date): boolean {
  const month = date.getMonth() + 1
  const day = date.getDate()
  return (
    (month === SEASON_FROM.month && day >= SEASON_FROM.day) ||
    (month === SEASON_TO.month && day <= SEASON_TO.day)
  )
}

/**
 * Whether it is Christmas for this visit. Asked once, as the page loads: the
 * ground is a different colour and the trees have different things in them,
 * and nobody needs that to happen under their feet at midnight.
 *
 * Never for the trailer, which is one film however often it is recorded.
 */
export const SEASON = !TRAILER && inSeason(today())

/** What the title screen wishes everybody. It covers all five weeks. */
export const SEASON_GREETING = 'Merry Christmas and a happy New Year!'
