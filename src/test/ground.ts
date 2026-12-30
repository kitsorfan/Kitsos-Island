import { BUILDINGS, NPCS, SIGNS } from '../features/island/world'
import {
  PATH_WIDTH,
  PROP_COLLIDERS,
  STATIC_COLLIDERS,
  TREE_COLLIDERS,
  distToSegment,
  nearPath,
} from '../features/island/terrainLogic'
import type { Collider } from '../features/island/terrainLogic'
import { LAP_LENGTH, ROAD_HALF, pointAt } from '../features/moto/motoLogic'

/** Room for him to get past, between one solid thing and the next. */
const PASSING = 0.8

/** How far a point is from the edge of something solid. */
function clearance(x: number, z: number, c: Collider) {
  if (c.circle) return Math.hypot(x - c.x, z - c.z) - c.hx
  return Math.hypot(
    Math.max(0, Math.abs(x - c.x) - c.hx),
    Math.max(0, Math.abs(z - c.z) - c.hz),
  )
}

/**
 * Whatever something round would be in the way of, if it stood there.
 *
 * What goes up for a feast goes up on an island that was laid out without
 * it, so the thing worth holding is that it is in nobody's way: not on a
 * road, not in a doorway, and not where somebody already stands or strolls.
 * Empty means the spot is free.
 */
export function inTheWayOf(x: number, z: number, radius: number): string[] {
  const out: string[] = []
  for (const c of [...STATIC_COLLIDERS, ...PROP_COLLIDERS, ...TREE_COLLIDERS]) {
    if (clearance(x, z, c) <= radius + PASSING) {
      out.push(`something solid at ${c.x}, ${c.z}`)
    }
  }
  if (nearPath(x, z, PATH_WIDTH / 2 + radius)) out.push('a road')
  for (let d = 0; d < LAP_LENGTH; d += 1) {
    const track = pointAt(d)
    if (Math.hypot(x - track.x, z - track.z) <= ROAD_HALF + radius) {
      out.push('the race')
      break
    }
  }
  for (const npc of NPCS) {
    if (npc.area !== 'island') continue
    const route = npc.route ?? [npc.position]
    const near = route.some(
      (from, i) =>
        distToSegment(x, z, from, route[(i + 1) % route.length]) <=
        radius + PASSING,
    )
    if (near) out.push(npc.name)
  }
  for (const b of BUILDINGS) {
    if (Math.hypot(x - b.door[0], z - b.door[1]) <= 5) out.push(b.id)
  }
  for (const sign of SIGNS) {
    const gap = Math.hypot(x - sign.position[0], z - sign.position[1])
    if (gap <= radius + 1.5) out.push(sign.id)
  }
  return out
}
