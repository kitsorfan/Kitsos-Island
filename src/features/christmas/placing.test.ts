import { describe, expect, it } from 'vitest'
import { inTheWayOf } from '../../test/ground'
import { NPCS } from '../island/world'
import { INTERIORS } from '../interior/interiors'
import {
  PROP_FOOTPRINT,
  doorwayReached,
  interiorColliders,
  linkReached,
  roomProps,
} from '../interior/interiorLogic'
import { SNOWMAN_COLLIDERS, SNOWMAN_RADIUS, SNOWMEN } from './snowmen'

/**
 * What the season stands on the ground, and what was there first.
 *
 * Everything here goes up on an island that was laid out without it, so the
 * thing worth holding is that none of it is in anybody's way: not on a road,
 * not in a doorway, and not where somebody already lives.
 */

describe('the snowmen', () => {
  it('are solid, every one', () => {
    expect(SNOWMAN_COLLIDERS.map((c) => [c.x, c.z])).toEqual(
      SNOWMEN.map((s) => s.position),
    )
  })

  it('are in nobody’s way', () => {
    for (const { position } of SNOWMEN) {
      expect(inTheWayOf(...position, SNOWMAN_RADIUS)).toEqual([])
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
