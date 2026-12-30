import { describe, expect, it } from 'vitest'
import { BUILDINGS, FOUNTAIN, FOUNTAIN_RADIUS } from '../island/world'
import { groundHeight } from '../island/terrainLogic'
import {
  LAMP_LIGHTS,
  LIGHTHOUSE_LIGHTS,
  PLAZA_LIGHTS,
  ROOF_LIGHTS,
  TREE_LIGHTS,
  TREE_TIERS,
  TREE_TOP,
  alongLine,
  roofLights,
  roomLights,
  swag,
} from './lights'
import type { Vec3 } from './lights'

/** Over his head with his hat on, and then some. */
const HEADROOM = 2.4

describe('a string of lights', () => {
  it('has a bulb on every corner and none far from the next', () => {
    const line: Vec3[] = [
      [0, 0, 0],
      [5, 0, 0],
      [5, 3, 0],
    ]
    const bulbs = alongLine(line, 1)
    for (const corner of line) expect(bulbs).toContainEqual(corner)
    for (let i = 1; i < bulbs.length; i++) {
      const [a, b] = [bulbs[i - 1], bulbs[i]]
      const gap = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])
      expect(gap).toBeGreaterThan(0.4)
      expect(gap).toBeLessThan(1.6)
    }
  })

  it('hangs lowest in the middle and never above its hooks', () => {
    const bulbs = swag([0, 4, 0], [10, 4, 0], 9, 1)
    const heights = bulbs.map((b) => b[1])
    expect(Math.min(...heights)).toBeCloseTo(heights[4])
    expect(heights[4]).toBeCloseTo(3)
    expect(Math.max(...heights)).toBeLessThan(4)
  })
})

describe('the lights on the buildings', () => {
  it('puts some on every one of them', () => {
    for (const b of BUILDINGS) {
      expect(roofLights(b).length, b.id).toBeGreaterThan(20)
    }
  })

  it('hangs them on the building and not beside it', () => {
    for (const b of BUILDINGS) {
      const reach = Math.hypot(...b.half) + 3
      const floor = groundHeight(...b.position)
      for (const [x, y, z] of roofLights(b)) {
        const off = Math.hypot(x - b.position[0], z - b.position[1])
        expect(off, b.id).toBeLessThan(reach)
        // Clear of whoever walks up to the door.
        expect(y - floor, b.id).toBeGreaterThan(HEADROOM)
      }
    }
  })

  it('keeps the lighthouse apart, for when it comes to pieces', () => {
    const lighthouse = BUILDINGS.find((b) => b.kind === 'lighthouse')!
    expect(LIGHTHOUSE_LIGHTS).toEqual(roofLights(lighthouse))
    for (const bulb of LIGHTHOUSE_LIGHTS) {
      expect(ROOF_LIGHTS).not.toContainEqual(bulb)
    }
  })
})

describe('the lights on the square', () => {
  it('goes over the heads of everybody on it', () => {
    for (const [x, y, z] of PLAZA_LIGHTS) {
      expect(y - groundHeight(x, z)).toBeGreaterThan(HEADROOM)
    }
  })

  it('stops at the tree instead of going through it', () => {
    expect(PLAZA_LIGHTS.length).toBeGreaterThan(60)
    for (const [x, , z] of PLAZA_LIGHTS) {
      expect(
        Math.hypot(x - FOUNTAIN[0], z - FOUNTAIN[1]),
      ).toBeGreaterThanOrEqual(FOUNTAIN_RADIUS)
    }
  })

  it('winds one up every lamp post, off the ground', () => {
    for (const [x, y, z] of LAMP_LIGHTS) {
      expect(y).toBeGreaterThan(groundHeight(x, z))
    }
  })
})

describe('the tree', () => {
  it('stands inside the fountain, where nothing else walks', () => {
    for (const [radius] of TREE_TIERS) {
      expect(radius).toBeLessThan(FOUNTAIN_RADIUS)
    }
  })

  it('narrows all the way up, each skirt inside the tier below it', () => {
    for (let i = 1; i < TREE_TIERS.length; i++) {
      const [below, tier] = [TREE_TIERS[i - 1], TREE_TIERS[i]]
      expect(tier[0]).toBeLessThan(below[0])
      expect(tier[2]).toBeGreaterThan(below[2])
      expect(tier[2]).toBeLessThan(below[2] + below[1])
    }
    const [, height, y] = TREE_TIERS[TREE_TIERS.length - 1]
    expect(TREE_TOP).toBeGreaterThan(y + height * 0.9)
  })

  it('has its lights on the outside', () => {
    for (const [x, y, z] of TREE_LIGHTS) {
      const out = Math.hypot(x, z)
      const needles = Math.max(
        ...TREE_TIERS.map(([radius, height, base]) =>
          y < base || y > base + height
            ? 0
            : radius * (1 - (y - base) / height),
        ),
      )
      expect(out).toBeGreaterThan(needles)
    }
  })
})

describe('the lights in a room', () => {
  const half: [number, number] = [12, 8]
  const strings = roomLights(half, 4.9)

  it('hangs each string on its own wall, inside the room', () => {
    for (const [x, , z] of strings.north) {
      expect(z).toBeCloseTo(-8 + 0.14)
      expect(Math.abs(x)).toBeLessThan(12)
    }
    for (const [x] of strings.east) expect(x).toBeCloseTo(12 - 0.14)
    for (const [x] of strings.west) expect(x).toBeCloseTo(-12 + 0.14)
  })

  it('stays up out of the way', () => {
    for (const string of Object.values(strings)) {
      for (const [, y] of string) {
        expect(y).toBeGreaterThan(4.4)
        expect(y).toBeLessThanOrEqual(4.9)
      }
    }
  })
})
