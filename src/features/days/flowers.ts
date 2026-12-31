import {
  CircleGeometry,
  ConeGeometry,
  CylinderGeometry,
  IcosahedronGeometry,
  TorusGeometry,
} from 'three'
import type { BufferGeometry } from 'three'
import { bake } from './bake'
import type { Part } from './bake'
import type { Vec3 } from '../christmas/lights'

/**
 * What is in flower on the first of May, and what is made out of it.
 *
 * Each of these is one shape however many petals are in it, and is made once
 * and kept, so everybody can have a crown on.
 */

const GREEN = '#4c8a3c'
const DARK_GREEN = '#35682f'

/** The wild ones: a daisy, a poppy, a buttercup, mallow and cornflower. */
const PETALS: [petals: string, middle: string][] = [
  ['#fffaf0', '#f2b632'],
  ['#d8342c', '#2a1d1a'],
  ['#f7cf3d', '#d98c1f'],
  ['#d65a9b', '#ffe6a8'],
  ['#4a6fd0', '#dfe6ff'],
]

const memo = new Map<string, BufferGeometry>()
function once(name: string, make: () => BufferGeometry): BufferGeometry {
  const kept = memo.get(name) ?? make()
  memo.set(name, kept)
  return kept
}

/** One open flower, facing along +z. */
function flower(kind: number, at: Vec3, size: number): Part[] {
  const [petals, middle] = PETALS[kind % PETALS.length]
  const [x, y, z] = at
  return [
    {
      shape: new ConeGeometry(1, 0.5, 7),
      color: petals,
      at,
      // Point first into the leaves, so what shows is the open end of it.
      turn: [-Math.PI / 2, 0, 0],
      size,
    },
    {
      shape: new IcosahedronGeometry(0.4, 0),
      color: middle,
      at: [x, y, z + size * 0.3],
      size,
    },
  ]
}

/**
 * Leaves bent into a ring standing up in x and y, with flowers all round the
 * front of it. The same one goes on the doors, the lamp posts and the easel.
 */
export const wreath = () =>
  once('wreath', () =>
    bake([
      { shape: new TorusGeometry(0.34, 0.085, 5, 18), color: GREEN },
      // Leaves out of either edge of it, all combed the same way round.
      ...Array.from({ length: 30 }, (_, i): Part => {
        const a = (i / 30) * Math.PI * 2
        const r = i % 2 ? 0.43 : 0.25
        return {
          shape: new ConeGeometry(0.045, 0.17, 4),
          color: i % 3 ? GREEN : DARK_GREEN,
          at: [Math.cos(a) * r, Math.sin(a) * r, 0.03],
          turn: [0, 0, a + (i % 2 ? -0.6 : 0.6)],
        }
      }),
      // Two rows of flowers, the big ones outside and the small ones in.
      ...Array.from({ length: 22 }, (_, i) => {
        const a = (i / 22) * Math.PI * 2
        const outer = i % 2 === 0
        const r = outer ? 0.385 : 0.29
        const size = (outer ? 0.088 : 0.066) + ((i * 3) % 4) * 0.006
        const z = outer ? 0.08 : 0.095
        return flower(i * 3, [Math.cos(a) * r, Math.sin(a) * r, z], size)
      }).flat(),
    ]),
  )

/** A crown, lying flat round a head, with the flowers facing outwards. */
export const crown = () =>
  once('crown', () =>
    bake([
      {
        shape: new TorusGeometry(0.29, 0.035, 5, 14),
        color: GREEN,
        turn: [Math.PI / 2, 0, 0],
      },
      ...Array.from({ length: 10 }, (_, i): Part[] => {
        const a = (i / 10) * Math.PI * 2
        const [petals, middle] = PETALS[i % PETALS.length]
        const at = (r: number, y: number): Vec3 => [
          Math.sin(a) * r,
          y,
          Math.cos(a) * r,
        ]
        return [
          {
            shape: new IcosahedronGeometry(0.075, 0),
            color: petals,
            at: at(0.3, 0.025),
          },
          {
            shape: new IcosahedronGeometry(0.035, 0),
            color: middle,
            at: at(0.355, 0.04),
          },
        ]
      }).flat(),
    ]),
  )

/** A handful of them, built standing up out of a fist. */
export const posy = () =>
  once('posy', () =>
    bake([
      {
        shape: new ConeGeometry(0.13, 0.42, 6),
        color: GREEN,
        at: [0, 0.16, 0],
        turn: [Math.PI, 0, 0],
      },
      ...[0, 1, 2, 3, 4].flatMap((i): Part[] => {
        const a = (i / 4) * Math.PI * 2
        const out = i === 4 ? 0 : 0.12
        const at: Vec3 = [
          Math.sin(a) * out,
          i === 4 ? 0.48 : 0.41,
          Math.cos(a) * out,
        ]
        const [petals, middle] = PETALS[i]
        return [
          { shape: new IcosahedronGeometry(0.085, 0), color: petals, at },
          {
            shape: new IcosahedronGeometry(0.042, 0),
            color: middle,
            at: [at[0] * 1.3, at[1] + 0.06, at[2] * 1.3],
          },
        ]
      }),
    ]),
  )

/** One growing in the grass, stalk and all, a foot or so high. */
const growing = (name: string, kind: number, cup: number) =>
  once(name, () => {
    const [petals, middle] = PETALS[kind]
    return bake([
      {
        shape: new CylinderGeometry(0.018, 0.022, 0.46, 4),
        color: GREEN,
        at: [0, 0.23, 0],
      },
      {
        shape: new CylinderGeometry(0.15, 0.03, cup, 7),
        color: petals,
        at: [0, 0.48, 0],
      },
      {
        shape: new CircleGeometry(0.06, 6),
        color: middle,
        at: [0, 0.482 + cup / 2, 0],
        turn: [-Math.PI / 2, 0, 0],
      },
    ])
  })

/** A poppy is a cup and a daisy is a plate. */
export const poppy = () => growing('poppy', 1, 0.13)
export const daisy = () => growing('daisy', 0, 0.035)
