import { describe, expect, it } from 'vitest'
import { EL } from '../../shared/i18n/el'
import { inSeason } from '../christmas/season'
import { NPCS } from '../island/world'
import type { SpecialDay } from '../../types'
import {
  DAYS,
  daysOn,
  islandAge,
  keepsakeFor,
  orthodoxEaster,
  timelyLines,
} from './days'
import { addressOn, askedDate, readDate } from './today'

/** Both edges of a day and the middle of it, by the visitor's own clock. */
const allDay = (year: number, month: number, day: number) =>
  [
    [0, 0, 0],
    [12, 0, 0],
    [23, 59, 59],
  ].map(([h, m, s]) => daysOn(new Date(year, month - 1, day, h, m, s)))

const ALL = Object.keys(DAYS) as SpecialDay[]

describe('Greek Easter', () => {
  it('is on the Sundays the church says it is', () => {
    const known: [number, number, number][] = [
      [2021, 5, 2],
      [2022, 4, 24],
      [2023, 4, 16],
      [2024, 5, 5],
      [2025, 4, 20],
      [2026, 4, 12],
      [2027, 5, 2],
      [2028, 4, 16],
      [2029, 4, 8],
      [2030, 4, 28],
    ]
    for (const [year, month, day] of known) {
      const easter = orthodoxEaster(year)
      expect([easter.getMonth() + 1, easter.getDate()], `${year}`).toEqual([
        month,
        day,
      ])
    }
  })

  it('is always a Sunday in April or early May', () => {
    for (let year = 2020; year < 2100; year++) {
      const easter = orthodoxEaster(year)
      expect(easter.getDay()).toBe(0)
      expect(easter.getTime()).toBeGreaterThanOrEqual(
        new Date(year, 3, 4).getTime(),
      )
      expect(easter.getTime()).toBeLessThanOrEqual(
        new Date(year, 4, 8).getTime(),
      )
    }
  })
})

describe('the special days', () => {
  it('keep the fixed ones where they are, midnight to midnight', () => {
    for (const year of [2026, 2027, 2028]) {
      expect(allDay(year, 4, 8)).toEqual(Array(3).fill(['birthday']))
      expect(allDay(year, 3, 25)).toEqual(Array(3).fill(['independence']))
      expect(allDay(year, 10, 28)).toEqual(Array(3).fill(['ochi']))
      expect(allDay(year, 1, 1)).toEqual(Array(3).fill(['newyear']))
      expect(allDay(year, 5, 1)).toEqual(Array(3).fill(['mayday']))
      expect(allDay(year, 8, 15)).toEqual(Array(3).fill(['panigiri']))
    }
    for (const [month, day] of [
      [4, 7],
      [4, 9],
      [3, 24],
      [3, 26],
      [10, 27],
      [10, 29],
      [12, 31],
      [1, 2],
      [4, 30],
      [8, 14],
      [8, 16],
      [9, 24],
      [9, 26],
    ]) {
      expect(allDay(2027, month, day)).toEqual(Array(3).fill([]))
    }
  })

  it('keep Easter for the Sunday and the Monday', () => {
    expect(allDay(2028, 4, 15).flat()).toEqual([])
    expect(allDay(2027, 5, 2)).toEqual(Array(3).fill(['easter']))
    expect(allDay(2027, 5, 3)).toEqual(Array(3).fill(['easter']))
    expect(allDay(2027, 5, 4).flat()).toEqual([])
  })

  it('find Clean Monday seven weeks before the Monday after Easter', () => {
    for (const [year, month, day] of [
      [2024, 3, 18],
      [2025, 3, 3],
      [2026, 2, 23],
      [2027, 3, 15],
      [2028, 2, 28],
      [2029, 2, 19],
    ]) {
      expect(allDay(year, month, day), `${year}`).toEqual(
        Array(3).fill(['cleanmonday']),
      )
      expect(new Date(year, month - 1, day).getDay()).toBe(1)
    }
  })

  it('give the island a birthday from the year after it opened', () => {
    expect(allDay(2026, 9, 25).flat()).toEqual([])
    expect(allDay(2027, 9, 25)).toEqual(Array(3).fill(['anniversary']))
    expect(islandAge(new Date(2027, 8, 25))).toBe(1)
    expect(islandAge(new Date(2031, 8, 25))).toBe(5)
  })

  it('have both when Easter falls on somebody else’s day', () => {
    expect(daysOn(new Date(2029, 3, 8, 12))).toEqual(['birthday', 'easter'])
    // Easter Sunday of 2016, when Easter had the music and the first of May
    // had the flowers.
    expect(daysOn(new Date(2016, 4, 1, 12))).toEqual(['easter', 'mayday'])
  })

  it('leave all of Christmas alone but New Year, and most of the year', () => {
    let dressed = 0
    for (let i = 0; i < 365; i++) {
      const date = new Date(2027, 0, 1 + i, 12)
      const days = daysOn(date)
      if (days.length) dressed++
      if (inSeason(date)) expect(days).toEqual(i === 0 ? ['newyear'] : [])
    }
    expect(dressed).toBe(10)
  })

  it('greet everybody in Greek as well', () => {
    for (const day of ALL) {
      expect(EL[DAYS[day].greeting], day).toBeTruthy()
      expect(EL[DAYS[day].name], day).toBeTruthy()
    }
  })
})

describe('what people have to say about it', () => {
  it('gives every day somebody who mentions it', () => {
    for (const day of ALL) {
      const talking = NPCS.filter((npc) => npc.dayLines?.[day]?.length)
      expect(talking.length, day).toBeGreaterThanOrEqual(2)
      expect(talking.every((npc) => npc.area === 'island')).toBe(true)
    }
  })

  it('says the day first, and nothing at all on an ordinary one', () => {
    const npc = {
      seasonLines: ['snow'],
      dayLines: { birthday: ['cake'], easter: ['eggs'] },
    }
    expect(timelyLines(npc, false, [])).toEqual([])
    expect(timelyLines(npc, true, [])).toEqual(['snow'])
    expect(timelyLines(npc, false, ['ochi'])).toEqual([])
    expect(timelyLines(npc, false, ['birthday', 'easter'])).toEqual([
      'cake',
      'eggs',
    ])
    expect(timelyLines(npc, true, ['birthday'])).toEqual(['cake', 'snow'])
    expect(timelyLines({}, true, ALL)).toEqual([])
  })

  it('puts the right thing in their hands', () => {
    expect(keepsakeFor(false, [])).toBeUndefined()
    expect(keepsakeFor(true, ['birthday'])).toBeUndefined()
    expect(keepsakeFor(false, ['ochi'])).toBe('flag')
    expect(keepsakeFor(true, ['independence'])).toBe('flag')
    expect(keepsakeFor(false, ['birthday', 'easter'])).toBe('egg')
    expect(keepsakeFor(true, ['easter'])).toBe('candle')
    expect(keepsakeFor(false, ['newyear'])).toBe('pomegranate')
    expect(keepsakeFor(true, ['mayday'])).toBe('posy')
    expect(keepsakeFor(true, ['easter', 'mayday'])).toBe('candle')
  })
})

describe('trying a date out', () => {
  it('reads a date, and refuses anything that is not one', () => {
    expect(daysOn(readDate('2027-05-02')!)).toEqual(['easter'])
    for (const junk of ['', 'easter', '2027-5-2', '2027-02-30', '2027-13-01']) {
      expect(readDate(junk), junk).toBeNull()
    }
  })

  it('takes the day from the address, and the clock when there is none', () => {
    expect(daysOn(askedDate('?date=2029-04-08')!)).toEqual([
      'birthday',
      'easter',
    ])
    for (const search of ['', '?date=', '?date=someday', '?trailer']) {
      expect(askedDate(search), search).toBeNull()
    }
  })

  it('writes the address of any day, and the way back from it', () => {
    const home = 'https://www.kitsorfan.com/'
    const easter = readDate('2027-05-02')!
    expect(addressOn(easter, home)).toBe(`${home}?date=2027-05-02`)
    expect(addressOn(null, `${home}?date=2027-05-02#top`)).toBe(home)

    // Whatever is written has to be read back as the same day.
    for (let i = 0; i < 365; i++) {
      const date = new Date(2027, 0, 1 + i, 12)
      expect(askedDate(new URL(addressOn(date, home)).search)).toEqual(date)
    }
  })
})
