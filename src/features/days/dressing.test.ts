import { describe, expect, it } from 'vitest'
import { inTheWayOf } from '../../test/ground'
import { overFountain } from '../christmas/lights'
import { LAMPS, PATH_WIDTH, nearPath } from '../island/terrainLogic'
import { PLAYER_START } from '../island/world'
import type { SpecialDay } from '../../types'
import { DAYS } from './days'
import {
  BALLOONS,
  BUNTING,
  CANDLES,
  EGGS,
  FLAGS,
  LAMP_WREATHS,
  TABLE_LIGHTS,
  blooms,
  dayColliders,
} from './dressing'

const ALL = Object.keys(DAYS) as SpecialDay[]

describe('what the special days put on the ground', () => {
  it('is in nobody’s way', () => {
    for (const day of ALL) {
      for (const { x, z, hx } of dayColliders([day])) {
        expect(inTheWayOf(x, z, hx), day).toEqual([])
        const [sx, sz] = PLAYER_START
        expect(Math.hypot(x - sx, z - sz), day).toBeGreaterThan(hx + 3)
      }
    }
  })

  it('is solid on the day and gone the day after', () => {
    expect(dayColliders([])).toEqual([])
    for (const day of ALL) expect(dayColliders([day]).length).toBeGreaterThan(0)
  })

  it('has room for a birthday on Easter Sunday, or the first of May', () => {
    for (const other of dayColliders(['birthday', 'mayday'])) {
      for (const spit of dayColliders(['easter'])) {
        const apart = Math.hypot(other.x - spit.x, other.z - spit.z)
        expect(apart).toBeGreaterThan(other.hx + spit.hx + 4)
      }
    }
  })
})

describe('what hangs off the lamp posts', () => {
  it('is over everybody’s head', () => {
    for (const { position } of BUNTING) expect(position[1]).toBeGreaterThan(2.8)
    for (const [, y] of FLAGS) expect(y).toBeGreaterThan(3)
    for (const [, y] of TABLE_LIGHTS) expect(y).toBeGreaterThan(2.6)
    for (const { position } of BALLOONS) {
      expect(position[1]).toBeGreaterThan(4.6)
    }
  })

  it('goes on every post on the island', () => {
    expect(FLAGS).toHaveLength(LAMPS.length)
    expect(BALLOONS).toHaveLength(LAMPS.length * 3)
    expect(EGGS).toHaveLength(LAMPS.length * 3)
    expect(LAMP_WREATHS).toHaveLength(LAMPS.length)
  })

  it('stays out of the fountain', () => {
    expect(BUNTING.length).toBeGreaterThan(80)
    for (const {
      position: [x, , z],
    } of BUNTING) {
      expect(overFountain(x, z)).toBe(false)
    }
  })
})

describe('the candles round the square', () => {
  it('leave the roads into it open', () => {
    expect(CANDLES.length).toBeGreaterThan(24)
    expect(CANDLES.length).toBeLessThan(72)
  })
})

describe('the flowers of the first of May', () => {
  it('come up thick, in both colours, and never in a road', () => {
    const { poppies, daisies } = blooms()
    expect(poppies.length).toBeGreaterThan(600)
    expect(daisies.length).toBeGreaterThan(600)
    for (const {
      position: [x, , z],
    } of [...poppies, ...daisies]) {
      expect(nearPath(x, z, PATH_WIDTH / 2)).toBe(false)
    }
  })
})
