import { describe, expect, it } from 'vitest'
import { inTheWayOf } from '../../test/ground'
import { overFountain } from '../christmas/lights'
import { LAMPS } from '../island/terrainLogic'
import { PLAYER_START } from '../island/world'
import type { SpecialDay } from '../../types'
import {
  BALLOONS,
  BUNTING,
  CANDLES,
  EGGS,
  FLAGS,
  dayColliders,
} from './dressing'

const ALL: SpecialDay[] = ['birthday', 'independence', 'ochi', 'easter']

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

  it('has room for a birthday on Easter Sunday', () => {
    for (const cake of dayColliders(['birthday'])) {
      for (const spit of dayColliders(['easter'])) {
        const apart = Math.hypot(cake.x - spit.x, cake.z - spit.z)
        expect(apart).toBeGreaterThan(cake.hx + spit.hx + 4)
      }
    }
  })
})

describe('what hangs off the lamp posts', () => {
  it('is over everybody’s head', () => {
    for (const { position } of BUNTING) expect(position[1]).toBeGreaterThan(2.8)
    for (const [, y] of FLAGS) expect(y).toBeGreaterThan(3)
    for (const { position } of BALLOONS) {
      expect(position[1]).toBeGreaterThan(4.6)
    }
  })

  it('goes on every post on the island', () => {
    expect(FLAGS).toHaveLength(LAMPS.length)
    expect(BALLOONS).toHaveLength(LAMPS.length * 3)
    expect(EGGS).toHaveLength(LAMPS.length * 3)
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
