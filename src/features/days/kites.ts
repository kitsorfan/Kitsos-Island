import { groundHeight } from '../island/terrainLogic'
import type { Vec3 } from '../christmas/lights'
import type { Vec2 } from '../../types'
import { LEFT, onPlot } from './dressing'

/**
 * The kites of Clean Monday, and who is on the other end of each.
 *
 * Most of them belong to somebody: they go where that person goes, and lean
 * back when he turns for home. Two are tied down by the blanket, low enough
 * to be seen by whoever has just arrived and is still looking at his feet.
 */
export interface Kite {
  /** The id of whoever is holding it, or the peg it is tied to. */
  held: string | Vec2
  /** How high over the hand, and how far downwind of it. */
  height: number
  reach: number
  colors: [string, string]
}

export const KITES: Kite[] = [
  {
    held: onPlot(LEFT, [2.6, -1.6]),
    height: 4.4,
    reach: 3.4,
    colors: ['#ff5a4e', '#ffd166'],
  },
  {
    held: onPlot(LEFT, [-3, -1.2]),
    height: 6.2,
    reach: 4.6,
    colors: ['#0d5eaf', '#ffffff'],
  },
  {
    held: 'robotkid',
    height: 24,
    reach: 13,
    colors: ['#8f5bff', '#ffd166'],
  },
  {
    held: 'kiosk-marios',
    height: 13,
    reach: 9,
    colors: ['#5fd08a', '#ffffff'],
  },
  { held: 'volunteer', height: 16, reach: 11, colors: ['#ff8ad0', '#ffffff'] },
  { held: 'chess', height: 11, reach: 8, colors: ['#2f7d46', '#ffd166'] },
  { held: 'stroller-a', height: 14, reach: 9, colors: ['#ff9f43', '#0d5eaf'] },
  { held: 'stroller-b', height: 17, reach: 10, colors: ['#63b8ff', '#ff5a4e'] },
  { held: 'runner', height: 12, reach: 12, colors: ['#ffd166', '#ff5a4e'] },
  { held: 'fisherman', height: 18, reach: 12, colors: ['#ffffff', '#0d5eaf'] },
  { held: 'neighbour', height: 13, reach: 8, colors: ['#c96fa0', '#ffffff'] },
  { held: 'studentrep', height: 15, reach: 9, colors: ['#e2a33f', '#8f5bff'] },
]

/** Where the wind goes: out over the square, the way he faces setting out. */
const DOWNWIND = [0.62, -0.785]

/** How high somebody holds the string. */
const HAND = 1.5

/** The two ends of a string at a moment: the hand, and the kite. */
export function flown(
  { held, height, reach }: Kite,
  seed: number,
  [x, z]: Vec2,
  t: number,
): { hand: Vec3; kite: Vec3 } {
  const peg = typeof held !== 'string'
  const hand: Vec3 = [x, groundHeight(x, z) + (peg ? 0.15 : HAND), z]
  // It wanders across the wind and nods on it, each in its own time.
  const across = Math.sin(t * 0.45 + seed * 2.1) * reach * 0.22
  const nod = Math.sin(t * 0.8 + seed * 1.3) * height * 0.06
  const out = reach + Math.sin(t * 0.3 + seed) * reach * 0.08
  return {
    hand,
    kite: [
      x + DOWNWIND[0] * out - DOWNWIND[1] * across,
      hand[1] + height + nod,
      z + DOWNWIND[1] * out + DOWNWIND[0] * across,
    ],
  }
}
