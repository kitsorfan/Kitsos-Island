import { describe, expect, it } from 'vitest'
import { EL } from '../../shared/i18n/el'
import { SEASON_GREETING, inSeason } from './season'

/** Noon and both edges of a day, by the visitor's own clock. */
const allDay = (year: number, month: number, day: number) => [
  new Date(year, month - 1, day, 0, 0, 0),
  new Date(year, month - 1, day, 12, 0, 0),
  new Date(year, month - 1, day, 23, 59, 59),
]

describe('the season', () => {
  it('opens on the first of December and not a day before', () => {
    expect(allDay(2026, 11, 30).some(inSeason)).toBe(false)
    expect(allDay(2026, 12, 1).every(inSeason)).toBe(true)
  })

  it('runs through the seventh of January and stops there', () => {
    expect(allDay(2027, 1, 7).every(inSeason)).toBe(true)
    expect(allDay(2027, 1, 8).some(inSeason)).toBe(false)
  })

  it('does not blink over the New Year', () => {
    expect(allDay(2026, 12, 31).every(inSeason)).toBe(true)
    expect(allDay(2027, 1, 1).every(inSeason)).toBe(true)
  })

  it('is thirty-eight days long, and it comes round every year', () => {
    for (const year of [2026, 2027, 2028]) {
      let days = 0
      for (let i = 0; i < 365; i++) {
        if (inSeason(new Date(year, 5, 1 + i, 12))) days++
      }
      expect(days).toBe(31 + 7)
    }
  })

  it('wishes everybody the same thing in Greek', () => {
    expect(EL[SEASON_GREETING]).toBeTruthy()
  })
})
