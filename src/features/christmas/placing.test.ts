import { describe, expect, it } from 'vitest'
import { BUILDINGS, NPCS, SIGNS } from '../island/world'
import {
  PATH_WIDTH,
  PROP_COLLIDERS,
  STATIC_COLLIDERS,
  TREE_COLLIDERS,
  distToSegment,
  nearPath,
} from '../island/terrainLogic'
import type { Collider } from '../island/terrainLogic'
import { INTERIORS } from '../interior/interiors'
import {
  PROP_FOOTPRINT,
  doorwayReached,
  interiorColliders,
  linkReached,
  roomProps,
} from '../interior/interiorLogic'
import { LAP_LENGTH, ROAD_HALF, pointAt } from '../moto/motoLogic'
import { SNOWMAN_COLLIDERS, SNOWMAN_RADIUS, SNOWMEN } from './snowmen'

/**
 * What the season stands on the ground, and what was there first.
 *
 * Everything here goes up on an island that was laid out without it, so the
 * thing worth holding is that none of it is in anybody's way: not on a road,
 * not in a doorway, and not where somebody already lives.
 */

/** How far a point is from the edge of something solid. */
function clearance(x: number, z: number, c: Collider) {
  if (c.circle) return Math.hypot(x - c.x, z - c.z) - c.hx
  return Math.hypot(
    Math.max(0, Math.abs(x - c.x) - c.hx),
    Math.max(0, Math.abs(z - c.z) - c.hz),
  )
}

describe('the snowmen', () => {
  const spots = SNOWMEN.map((s) => s.position)

  it('are solid, every one', () => {
    expect(SNOWMAN_COLLIDERS.map((c) => [c.x, c.z])).toEqual(spots)
  })

  it('leave room to walk round them', () => {
    const solid = [...STATIC_COLLIDERS, ...PROP_COLLIDERS, ...TREE_COLLIDERS]
    for (const [x, z] of spots) {
      for (const c of solid) {
        expect(clearance(x, z, c)).toBeGreaterThan(SNOWMAN_RADIUS + 0.8)
      }
    }
  })

  it('stay off the roads, and out of the race', () => {
    for (const [x, z] of spots) {
      expect(nearPath(x, z, PATH_WIDTH / 2 + SNOWMAN_RADIUS)).toBe(false)
      for (let d = 0; d < LAP_LENGTH; d += 1) {
        const track = pointAt(d)
        expect(Math.hypot(x - track.x, z - track.z)).toBeGreaterThan(
          ROAD_HALF + SNOWMAN_RADIUS,
        )
      }
    }
  })

  it('are not standing where anybody stands, strolls or walks in', () => {
    for (const [x, z] of spots) {
      for (const npc of NPCS) {
        if (npc.area !== 'island') continue
        const route = npc.route ?? [npc.position]
        route.forEach((from, i) => {
          const to = route[(i + 1) % route.length]
          expect(distToSegment(x, z, from, to), npc.id).toBeGreaterThan(
            SNOWMAN_RADIUS + 0.8,
          )
        })
      }
      for (const b of BUILDINGS) {
        expect(Math.hypot(x - b.door[0], z - b.door[1])).toBeGreaterThan(5)
      }
      for (const sign of SIGNS) {
        expect(
          Math.hypot(x - sign.position[0], z - sign.position[1]),
        ).toBeGreaterThan(2.5)
      }
    }
  })
})

describe('the trees indoors', () => {
  const dressed = INTERIORS.filter((room) => room.seasonal)

  it('stand in every front room but the one with a rocket in it', () => {
    const front = INTERIORS.filter((room) => !room.building)
    expect(dressed.map((room) => room.id).sort()).toEqual(
      front
        .map((room) => room.id)
        .filter((id) => id !== 'lighthouse')
        .sort(),
    )
  })

  it('come and go with the season, solid while they are there', () => {
    for (const room of dressed) {
      expect(roomProps(room, false, false)).toEqual(room.props)
      expect(roomProps(room, false, true)).toEqual([
        ...room.props,
        ...room.seasonal!,
      ])
      expect(interiorColliders(room, false, true)).toHaveLength(
        interiorColliders(room, false, false).length + room.seasonal!.length,
      )
    }
  })

  it('do not stand in the furniture, in front of an exhibit or on anybody', () => {
    for (const room of dressed) {
      for (const tree of room.seasonal!) {
        const [x, z] = tree.position
        const [hx, hz] = PROP_FOOTPRINT[tree.kind]!
        expect(Math.abs(x) + hx, room.id).toBeLessThanOrEqual(room.half[0])
        expect(Math.abs(z) + hz, room.id).toBeLessThanOrEqual(room.half[1])
        for (const c of interiorColliders(room, false, false)) {
          const apart =
            Math.abs(x - c.x) >= hx + c.hx || Math.abs(z - c.z) >= hz + c.hz
          expect(apart, room.id).toBe(true)
        }
        for (const { id, position } of room.exhibits) {
          const gap = Math.hypot(x - position[0], z - position[1])
          expect(gap, `${room.id}: ${id}`).toBeGreaterThan(2.4)
        }
        for (const npc of NPCS) {
          if (npc.area !== room.id) continue
          for (const [nx, nz] of npc.route ?? [npc.position]) {
            expect(Math.hypot(x - nx, z - nz), npc.id).toBeGreaterThan(1.9)
          }
        }
      }
    }
  })

  it('leave every way in and out alone', () => {
    for (const room of dressed) {
      for (const tree of room.seasonal!) {
        const [x, z] = tree.position
        for (const dx of [-1.5, 0, 1.5]) {
          for (const dz of [-1.5, 0, 1.5]) {
            expect(doorwayReached(room, x + dx, z + dz), room.id).toBe(false)
            for (const link of room.links ?? []) {
              expect(linkReached(link, x + dx, z + dz), link.id).toBe(false)
            }
          }
        }
        const [sx, sz] = room.spawn
        expect(Math.hypot(x - sx, z - sz), room.id).toBeGreaterThan(3)
      }
    }
  })
})
