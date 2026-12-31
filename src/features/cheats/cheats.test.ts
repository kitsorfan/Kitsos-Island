import { describe, expect, it } from 'vitest'
import { EL } from '../../shared/i18n/el'
import {
  blanksBefore,
  celebrationsIn,
  celebrationsOn,
  monthLength,
  noon,
  opensCalendar,
  turnedTo,
} from './cheats'

describe('the magic word', () => {
  it('is the calendar, in either language and however it is typed', () => {
    for (const word of [
      'calendar',
      'Calendar',
      '  CALENDAR ',
      'ημερολόγιο',
      'ΗΜΕΡΟΛΟΓΙΟ',
      'Ημερολόγιο',
    ]) {
      expect(opensCalendar(word), word).toBe(true)
    }
  })

  it('has to be the whole word and nothing else', () => {
    for (const word of ['', ' ', 'calenda', 'calendars', 'date', 'ημερα']) {
      expect(opensCalendar(word), word).toBe(false)
    }
  })
})

describe('what there is to see', () => {
  it('is ten things a year, in order, with Easter wherever it falls', () => {
    const dates = (year: number) =>
      celebrationsIn(year).map(({ date }) => [
        date.getMonth() + 1,
        date.getDate(),
      ])
    expect(dates(2027)).toEqual([
      [1, 1],
      [3, 15],
      [3, 25],
      [4, 8],
      [5, 1],
      [5, 2],
      [8, 15],
      [9, 25],
      [10, 28],
      [12, 1],
    ])
    expect(dates(2029)).toEqual([
      [1, 1],
      [2, 19],
      [3, 25],
      [4, 8],
      [4, 8],
      [5, 1],
      [8, 15],
      [9, 25],
      [10, 28],
      [12, 1],
    ])
  })

  it('takes each button to a day that has the thing it promises', () => {
    for (let year = 2020; year < 2050; year++) {
      for (const { name, date } of celebrationsIn(year)) {
        expect(date.getFullYear()).toBe(year)
        expect(celebrationsOn(date)).toContain(name)
      }
    }
  })

  it('has a Greek name for every one of them', () => {
    for (const { name } of celebrationsIn(2027)) {
      expect(EL[name], name).toBeTruthy()
    }
  })

  it('is nothing on a day like any other', () => {
    expect(celebrationsOn(noon(2027, 6, 14))).toEqual([])
  })
})

describe('the page of the calendar', () => {
  it('starts its week on a Monday', () => {
    // March 2027 begins on a Monday, May on a Saturday, August on a Sunday.
    expect(blanksBefore(2027, 2)).toBe(0)
    expect(blanksBefore(2027, 4)).toBe(5)
    expect(blanksBefore(2027, 7)).toBe(6)
  })

  it('knows a leap year', () => {
    expect(monthLength(2027, 1)).toBe(28)
    expect(monthLength(2028, 1)).toBe(29)
  })

  it('stays inside a shorter month when it is turned to one', () => {
    expect(turnedTo(2027, 1, 31)).toEqual(noon(2027, 1, 28))
    expect(turnedTo(2027, 1, 29)).toEqual(noon(2027, 1, 28))
    expect(turnedTo(2027, 3, 8)).toEqual(noon(2027, 3, 8))
  })
})
