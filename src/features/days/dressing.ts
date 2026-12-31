import { PLAZA_RADIUS } from '../island/world'
import {
  LAMPS,
  PATH_WIDTH,
  groundHeight,
  nearPath,
  scatter,
} from '../island/terrainLogic'
import type { Collider } from '../island/terrainLogic'
import { RING_LAMPS, overFountain, swag } from '../christmas/lights'
import type { Vec3 } from '../christmas/lights'
import type { SpecialDay, Vec2 } from '../../types'
import { TODAY } from './days'

/**
 * Where everything the special days put up is standing.
 *
 * Two plots, either side of the road he starts on, where whoever arrives is
 * looking already. Easter has the right-hand one to itself, because it is the
 * one that can land on somebody else's day, and everything else that needs a
 * plot takes the left. The fifteenth of August has the run of both sides.
 */
export interface Plot {
  position: Vec2
  /** Y-rotation: they are turned to whoever is coming up the road. */
  facing: number
}

export const LEFT: Plot = { position: [-10.5, 21.5], facing: 0.62 }
export const RIGHT: Plot = { position: [7, 31], facing: -0.3 }

/** A point given in a plot's own space, out on the island. */
export function onPlot({ position, facing }: Plot, [x, z]: Vec2): Vec2 {
  const [c, s] = [Math.cos(facing), Math.sin(facing)]
  return [position[0] + x * c + z * s, position[1] + z * c - x * s]
}

/** The round table, which his cake, the vasilopita and the island's share. */
export const CAKE_RADIUS = 1.75

/** The blanket on Clean Monday can be walked on. The table on it cannot. */
export const LOW_TABLE = 1.15

/** The wreath on its easel, which is taller than he is. */
export const EASEL = 1.2

/**
 * The long tables of the fifteenth of August, running the way the road does:
 * two on the left of it with a pole between them, and one across from them.
 */
export const TABLES: Plot[] = [
  { position: [-9.2, 21.4], facing: Math.PI / 2 },
  { position: [-9.2, 28.2], facing: Math.PI / 2 },
  { position: [14, 27.2], facing: Math.PI / 2 },
]

/** From the middle of a table to the pole at either end of it. */
export const POLE = 3.4
export const POLE_HEIGHT = 3.7

/** Where the two with the violin and the laouto stand, on the other plot. */
export const PLAYERS: Vec2[] = [
  [-0.75, 0],
  [0.75, 0],
]

/** Where the table with the eggs on it stands, beside the spit. */
export const EASTER_TABLE: Vec2 = [-3.1, 0.7]

/**
 * What has to be walked round. Circles all the way along anything long,
 * because a box here cannot be turned and all of this is.
 */
const SOLID: Record<SpecialDay, Collider[]> = (() => {
  const round = (plot: Plot, at: Vec2, radius: number): Collider => {
    const [x, z] = onPlot(plot, at)
    return { x, z, hx: radius, hz: radius, circle: true }
  }
  const letters = [-2.4, -1.2, 0, 1.2, 2.4].map((x) => round(LEFT, [x, 0], 0.8))
  return {
    birthday: [round(LEFT, [0, 0], CAKE_RADIUS)],
    independence: letters,
    ochi: letters,
    easter: [
      ...[-1.5, -0.5, 0.5, 1.5].map((x) => round(RIGHT, [x, 0], 0.75)),
      round(RIGHT, EASTER_TABLE, 0.95),
    ],
    newyear: [round(LEFT, [0, 0], CAKE_RADIUS)],
    cleanmonday: [round(LEFT, [0, 0], LOW_TABLE)],
    mayday: [round(LEFT, [0, 0], EASEL)],
    panigiri: [
      ...TABLES.flatMap((table) => [
        ...[-2.2, -1.1, 0, 1.1, 2.2].map((x) => round(table, [x, 0], 1.3)),
        ...[-POLE, POLE].map((x) => round(table, [x, 0], 0.2)),
      ]),
      ...PLAYERS.map((at) => round(RIGHT, at, 0.8)),
    ],
    anniversary: [round(LEFT, [0, 0], CAKE_RADIUS)],
  }
})()

export const dayColliders = (days = TODAY): Collider[] =>
  days.flatMap((day) => SOLID[day])

/* -------------------------------- bunting ------------------------------- */

export interface Pennant {
  position: Vec3
  /** Y-rotation, so it hangs along its string rather than across it. */
  turn: number
}

/** Pennants on each string, edge to edge. */
const PER_STRING = 13

/** Where the strings are tied: a little under the coloured lights. */
const TIED = 3.8

/** Round the square from lamp to lamp, but for the fountain in the way. */
export const BUNTING: Pennant[] = RING_LAMPS.flatMap(([ax, az], i) => {
  const [bx, bz] = RING_LAMPS[(i + 1) % RING_LAMPS.length]
  const turn = Math.atan2(-(bz - az), bx - ax)
  return swag(
    [ax, groundHeight(ax, az) + TIED, az],
    [bx, groundHeight(bx, bz) + TIED, bz],
    PER_STRING,
    0.9,
  ).map((position) => ({ position, turn }))
}).filter(({ position: [x, , z] }) => !overFountain(x, z))

/* ---------------------------- on the lamp posts -------------------------- */

/** Top of the post, less the lamp. */
const POST = 3.35

/** A flag off every lamp post on the island. */
export const FLAGS: Vec3[] = LAMPS.map(([x, z]) => [
  x,
  groundHeight(x, z) + POST,
  z,
])

export interface Balloon {
  /** Where its string is tied. */
  tied: Vec3
  position: Vec3
}

/** Three balloons to a lamp post, clear of the lamp and of one another. */
export const BALLOONS: Balloon[] = LAMPS.flatMap(([x, z], lamp) => {
  const y = groundHeight(x, z)
  return Array.from({ length: 3 }, (_, i): Balloon => {
    const a = (i / 3) * Math.PI * 2 + lamp
    return {
      tied: [x, y + 2.9, z],
      position: [
        x + Math.sin(a) * 0.62,
        y + 5.25 + i * 0.42,
        z + Math.cos(a) * 0.62,
      ],
    }
  })
})

/** Red eggs in the grass at the foot of every lamp post. */
export const EGGS: { position: Vec3; tilt: number; size: number }[] =
  LAMPS.flatMap(([x, z], lamp) =>
    Array.from({ length: 3 }, (_, i) => {
      const a = i * 2.1 + lamp * 1.7
      const [ex, ez] = [x + Math.sin(a) * 0.85, z + Math.cos(a) * 0.85]
      const size = 0.24 + ((lamp + i) % 3) * 0.04
      return {
        position: [ex, groundHeight(ex, ez) + size * 0.9, ez] as Vec3,
        tilt: (((lamp * 3 + i) % 5) - 2) * 0.18,
        size,
      }
    }),
  )

/** Candles round the rim of the square, leaving the roads into it open. */
export const CANDLES: Vec3[] = Array.from({ length: 72 }, (_, i): Vec3 => {
  const a = (i / 72) * Math.PI * 2
  const r = PLAZA_RADIUS - 0.55
  const [x, z] = [Math.sin(a) * r, Math.cos(a) * r]
  return [x, groundHeight(x, z), z]
}).filter(([x, , z]) => !nearPath(x, z, PATH_WIDTH / 2))

/* --------------------------- the first of May ---------------------------- */

/** A wreath on every lamp post, on the side he sees coming up from the south. */
export const LAMP_WREATHS: Vec3[] = LAMPS.map(([x, z]) => [
  x,
  groundHeight(x, z) + 2.5,
  z + 0.2,
])

export interface Bloom {
  position: Vec3
  size: number
  turn: number
}

/** Either side of the road he starts on, and round the near side of the square. */
const FIRST_DRIFTS: Vec2[] = [
  [-6, 29],
  [-14.5, 26],
  [-15, 17.5],
  [5.5, 23.5],
  [9.5, 29],
  [5.5, 33],
]

/** How many flowers to a drift, and how far from the middle the last one is. */
const PER_DRIFT = 26
const DRIFT = 2.7

/**
 * Poppies and daisies in drifts, the way they come up, rather than one here
 * and one there like the flowers the island has all year. Asked for on the
 * day, because no other day has any use for twenty-five hundred of them.
 */
export function blooms(): { poppies: Bloom[]; daisies: Bloom[] } {
  const drifts = [
    ...FIRST_DRIFTS,
    ...scatter(90, 51, {
      minRadius: PLAZA_RADIUS + 3,
      maxRadius: 84,
      pathMargin: PATH_WIDTH / 2 + 1,
      buildingPad: 3,
    }).map(({ position }) => position),
  ]
  const [poppies, daisies]: Bloom[][] = [[], []]
  drifts.forEach(([dx, dz], drift) => {
    for (let i = 0; i < PER_DRIFT; i++) {
      // Round and outwards like the seeds in a sunflower: even, and no rows.
      const a = i * 2.39996 + drift
      const r = DRIFT * Math.sqrt((i + 0.5) / PER_DRIFT)
      const [x, z] = [dx + Math.sin(a) * r, dz + Math.cos(a) * r]
      if (nearPath(x, z, PATH_WIDTH / 2 + 0.3)) continue
      const kind = (drift + (i % 5 === 0 ? 1 : 0)) % 2 ? daisies : poppies
      kind.push({
        position: [x, groundHeight(x, z), z],
        size: 0.8 + ((i * 7 + drift) % 5) * 0.12,
        turn: a,
      })
    }
  })
  return { poppies, daisies }
}

/* ------------------------ the fifteenth of August ------------------------ */

/** Bulbs over every table, hung from the pole at one end to the other. */
export const TABLE_LIGHTS: Vec3[] = TABLES.flatMap((table) => {
  const [from, to] = [-POLE, POLE].map((at): Vec3 => {
    const [x, z] = onPlot(table, [at, 0])
    return [x, groundHeight(x, z) + POLE_HEIGHT, z]
  })
  return swag(from, to, 12, 0.7)
})
