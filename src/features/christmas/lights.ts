import { BUILDINGS, FOUNTAIN, FOUNTAIN_RADIUS } from '../island/world'
import { LAMPS, groundHeight } from '../island/terrainLogic'
import type { Building, BuildingKind, Vec2 } from '../../types'

/**
 * Where every coloured bulb on the island hangs.
 *
 * Worked out here as plain points rather than in the components that draw
 * them, so that the whole island's lights can go to the graphics card as one
 * list: several hundred bulbs in a handful of draw calls, where a mesh
 * apiece would cost more than the buildings they are strung on.
 */

export type Vec3 = [number, number, number]

/** The lights on everything, in the order they were strung. */
export const FAIRY = ['#ff5a4e', '#ffd166', '#5fd08a', '#63b8ff', '#ff8ad0']

/** Spaces bulbs evenly along a run of straight lines, corners included. */
export function alongLine(line: Vec3[], spacing: number): Vec3[] {
  const out: Vec3[] = []
  for (let i = 0; i < line.length - 1; i++) {
    const [a, b] = [line[i], line[i + 1]]
    const length = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])
    const steps = Math.max(1, Math.round(length / spacing))
    for (let s = 0; s < steps; s++) {
      const t = s / steps
      out.push([
        a[0] + (b[0] - a[0]) * t,
        a[1] + (b[1] - a[1]) * t,
        a[2] + (b[2] - a[2]) * t,
      ])
    }
  }
  if (line.length) out.push(line[line.length - 1])
  return out
}

/**
 * A string slung between two hooks, without the hooks themselves. It hangs
 * lowest in the middle, by `dip`, the way a cable does.
 */
export function swag(a: Vec3, b: Vec3, bulbs: number, dip: number): Vec3[] {
  return Array.from({ length: bulbs }, (_, i) => {
    const t = (i + 1) / (bulbs + 1)
    return [
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * dip,
      a[2] + (b[2] - a[2]) * t,
    ]
  })
}

/* ------------------------------- rooflines ------------------------------ */

/** A flat rectangle at one height, closed. */
const loop = (
  x0: number,
  x1: number,
  z0: number,
  z1: number,
  y: number,
): Vec3[] => [
  [x0, y, z1],
  [x1, y, z1],
  [x1, y, z0],
  [x0, y, z0],
  [x0, y, z1],
]

/** Eaves down both sides of a gabled roof, and up and over at both ends. */
const gable = (
  half: number,
  eaves: number,
  ridge: number,
  z0: number,
  z1: number,
  x = 0,
): Vec3[] => [
  [x - half, eaves, z1],
  [x, ridge, z1],
  [x + half, eaves, z1],
  [x + half, eaves, z0],
  [x, ridge, z0],
  [x - half, eaves, z0],
  [x - half, eaves, z1],
]

const ring = (radius: number, y: number, z = 0, sides = 24): Vec3[] =>
  Array.from({ length: sides + 1 }, (_, i) => {
    const a = (i / sides) * Math.PI * 2
    return [Math.sin(a) * radius, y, z + Math.cos(a) * radius]
  })

/** Turns up the lighthouse, following its taper from the door to the deck. */
const helix = (turns: number, from: number, to: number): Vec3[] => {
  const steps = turns * 16
  return Array.from({ length: steps + 1 }, (_, i) => {
    const y = from + ((to - from) * i) / steps
    const a = (i / steps) * turns * Math.PI * 2
    const radius = 4 - y * 0.131
    return [Math.sin(a) * radius, y, Math.cos(a) * radius]
  })
}

/**
 * The runs of lights on each building, in the building's own measurements:
 * the same ones Models.tsx draws it with, a hand proud of the edge.
 */
const ROOFLINES: Record<BuildingKind, Vec3[][]> = {
  house: [gable(4.98, 7.62, 10.2, -4.5, 4.5)],
  university: [
    // The pediment over the portico, and the cornice of each pavilion.
    [
      [-5.7, 8.35, 8.85],
      [0, 10.75, 8.85],
      [5.7, 8.35, 8.85],
    ],
    ...[-1, 1].map((side): Vec3[] => [
      [side * 5.3, 7.65, 7.95],
      [side * 10.95, 7.65, 7.95],
      [side * 10.95, 7.65, -7],
    ]),
  ],
  work: [
    loop(-6.6, 1.4, -4.4, 5.95, 14.6),
    loop(0.95, 6.3, -1.5, 5.3, 6.5),
    // Round the canopy over the doors.
    [
      [-5.6, 3.42, 5.6],
      [-5.6, 3.42, 8.05],
      [0.4, 3.42, 8.05],
      [0.4, 3.42, 5.6],
    ],
  ],
  army: [
    gable(4.3, 3.35, 5.05, -4.8, 2.8, -2.4),
    loop(-6.9, -3.9, 2.1, 5.1, 5.85),
  ],
  school: [
    gable(6.95, 4.95, 7.35, -5.4, 5.4),
    loop(-1.65, 1.65, -2.05, 1.25, 7.95),
  ],
  radio: [
    ring(4.5, 4.2),
    // Six strings off the roof to the top of the mast: with the lights on it
    // is the tallest Christmas tree on the island.
    ...Array.from({ length: 6 }, (_, i): Vec3[] => {
      const a = (i / 6) * Math.PI * 2 + 0.3
      return [
        [Math.sin(a) * 2.5, 5.9, -2.6 + Math.cos(a) * 2.5],
        [0, 18.3, -2.6],
      ]
    }),
  ],
  lighthouse: [helix(5, 3.6, 16.4)],
}

/** How far apart the bulbs hang along a roof, in metres on the ground. */
const ROOF_SPACING = 1.15

/** One building's lights, out in the world where it stands. */
export function roofLights(building: Building): Vec3[] {
  const [bx, bz] = building.position
  const y = groundHeight(bx, bz)
  const { rotation, scale } = building
  const [c, s] = [Math.cos(rotation), Math.sin(rotation)]
  return ROOFLINES[building.kind]
    .flatMap((line) => alongLine(line, ROOF_SPACING / scale))
    .map(([x, h, z]) => [
      bx + (x * c + z * s) * scale,
      y + h * scale,
      bz + (z * c - x * s) * scale,
    ])
}

/**
 * Every roof but the lighthouse. Its string has to come off with the paint
 * when the tower takes itself apart on the doorstep, so it is drawn alone.
 */
export const ROOF_LIGHTS: Vec3[] = BUILDINGS.filter(
  (b) => b.kind !== 'lighthouse',
).flatMap(roofLights)

export const LIGHTHOUSE_LIGHTS: Vec3[] = BUILDINGS.filter(
  (b) => b.kind === 'lighthouse',
).flatMap(roofLights)

/* -------------------------------- the square ---------------------------- */

/** The lamps in the ring round the square: the last eight of the list. */
export const RING_LAMPS: Vec2[] = LAMPS.slice(-8)

/** Where a string is tied to a lamp post, under the bulb. */
const HOOK = 3.9

export const overFountain = (x: number, z: number) =>
  Math.hypot(x - FOUNTAIN[0], z - FOUNTAIN[1]) < FOUNTAIN_RADIUS

/**
 * Strings from lamp to lamp all the way round the square. The one that would
 * go through the tree stops at it on one side and carries on out the other.
 */
export const PLAZA_LIGHTS: Vec3[] = RING_LAMPS.flatMap(([ax, az], i) => {
  const [bx, bz] = RING_LAMPS[(i + 1) % RING_LAMPS.length]
  return swag(
    [ax, groundHeight(ax, az) + HOOK, az],
    [bx, groundHeight(bx, bz) + HOOK, bz],
    11,
    1.3,
  )
}).filter(([x, , z]) => !overFountain(x, z))

/** And a string wound down every lamp post on the island. */
export const LAMP_LIGHTS: Vec3[] = LAMPS.flatMap(([x, z]) => {
  const y = groundHeight(x, z)
  return Array.from({ length: 7 }, (_, i): Vec3 => {
    const a = i * 1.5
    return [x + Math.sin(a) * 0.2, y + 0.75 + i * 0.4, z + Math.cos(a) * 0.2]
  })
})

/* ------------------------------- the tree ------------------------------- */

/** Each tier of the town tree: radius, height, and where its skirt hangs. */
export const TREE_TIERS: [radius: number, height: number, y: number][] = [
  [3.1, 3.9, 1.7],
  [2.6, 3.5, 3.9],
  [2.05, 3.1, 5.9],
  [1.5, 2.7, 7.7],
  [0.95, 2.2, 9.3],
]

/** The very top of it, where the star goes. */
export const TREE_TOP = 11.75

/**
 * Bulbs round the skirt of every tier and again halfway up it, in the tree's
 * own space, sitting just off the needles.
 */
export const TREE_LIGHTS: Vec3[] = TREE_TIERS.flatMap(
  ([radius, height, y], t) =>
    [0.06, 0.42].flatMap((up, row) => {
      const r = radius * (1 - up) + 0.06
      const bulbs = Math.max(5, Math.round((r * Math.PI * 2) / 1.15))
      return Array.from({ length: bulbs }, (_, i): Vec3 => {
        const a = ((i + row * 0.5) / bulbs) * Math.PI * 2 + t * 0.4
        return [Math.sin(a) * r, y + height * up, Math.cos(a) * r]
      })
    }),
)

/* ------------------------------- indoors -------------------------------- */

export type Wall = 'north' | 'east' | 'west'

/**
 * Lights slung along the top of three walls of a room, one list per wall so
 * each can go when the wall it hangs on is hidden from in front of the
 * camera. The south wall is behind the camera and has the door in it.
 */
export function roomLights(
  [hx, hz]: Vec2,
  height: number,
): Record<Wall, Vec3[]> {
  const run = (from: Vec3, to: Vec3) => {
    const length = Math.hypot(to[0] - from[0], to[2] - from[2])
    const spans = Math.max(1, Math.round(length / 4))
    return Array.from({ length: spans }, (_, i) => {
      const at = (t: number): Vec3 => [
        from[0] + (to[0] - from[0]) * t,
        height,
        from[2] + (to[2] - from[2]) * t,
      ]
      const [a, b] = [at(i / spans), at((i + 1) / spans)]
      return [a, ...swag(a, b, 6, 0.42)]
    }).flat()
  }
  const [x, z] = [hx - 0.14, hz - 0.14]
  return {
    north: run([-x, 0, -z], [x, 0, -z]),
    east: run([x, 0, -z], [x, 0, z]),
    west: run([-x, 0, -z], [-x, 0, z]),
  }
}
