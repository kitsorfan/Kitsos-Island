import { useMemo } from 'react'
import {
  BoxGeometry,
  ConeGeometry,
  CylinderGeometry,
  IcosahedronGeometry,
} from 'three'
import { BUILDINGS, FOUNTAIN, PATHS, PLAZA_RADIUS } from '../island/world'
import type { Vec2 } from '../../types'
import { Baked } from './Baked'
import { bake } from './bake'
import type { Part } from './bake'
import { FeastTable } from './FeastTable'
import { Flame } from './Flame'

/** From the island to the cake: its shore comes out at the edge of the sand. */
const SCALE = 1 / 104

/** The top of the grass, which is icing. */
const TOP = 1.62

/** Where the candles stand: in the sea, clear of the coast. */
const RIM = 1.3

/**
 * The island's birthday cake, which is the island: the same roads and the
 * same buildings in the same places, read off the map it is built from. So a
 * district that is added to the one will be on the other the year after.
 *
 * One candle for every year. Unlike his, nobody minds them being counted.
 */
export function IslandCake({
  age,
  lit,
  night,
}: {
  age: number
  lit: boolean
  night: boolean
}) {
  const cake = useMemo(() => bake(model()), [])
  const candles = Array.from({ length: age }, (_, i): Vec2 => {
    const a = (i / age) * Math.PI * 2
    return [Math.sin(a) * RIM, Math.cos(a) * RIM]
  })
  return (
    <FeastTable trim="#2f7d46" glowing={lit && night}>
      <Baked geometry={cake} />
      {candles.map(([x, z], i) => (
        <group key={i} position={[x, 1.46, z]}>
          <mesh position={[0, 0.2, 0]} castShadow>
            <cylinderGeometry args={[0.045, 0.045, 0.42, 7]} />
            <meshStandardMaterial
              color={i % 2 ? '#ffd166' : '#ff5a4e'}
              flatShading
            />
          </mesh>
          {lit && <Flame position={[0, 0.5, 0]} seed={i} />}
        </group>
      ))}
    </FeastTable>
  )
}

function model(): Part[] {
  const disc = (radius: number, from: number, to: number, color: string) => ({
    shape: new CylinderGeometry(radius, radius, to - from, 32),
    color,
    at: [0, (from + to) / 2, 0] as [number, number, number],
  })
  const on = ([x, z]: Vec2, y: number): [number, number, number] => [
    x * SCALE,
    TOP + y,
    z * SCALE,
  ]
  return [
    // Sponge, a layer of cream, and the sea run over the top of it.
    disc(1.42, 0.93, 1.12, '#f6d7a8'),
    disc(1.44, 1.12, 1.18, '#fffaf2'),
    disc(1.42, 1.18, 1.36, '#f6d7a8'),
    disc(1.47, 1.36, 1.46, '#4aa9d8'),
    disc(1.12, 1.46, 1.54, '#f2ddb0'),
    disc(1.03, 1.54, TOP, '#7cbb4e'),
    disc(PLAZA_RADIUS * SCALE, TOP, TOP + 0.015, '#e8dcc0'),
    ...PATHS.map(([from, to]): Part => {
      const [dx, dz] = [to[0] - from[0], to[1] - from[1]]
      return {
        shape: new BoxGeometry(0.05, 0.012, Math.hypot(dx, dz) * SCALE),
        color: '#e8dcc0',
        at: on([(from[0] + to[0]) / 2, (from[1] + to[1]) / 2], 0.006),
        turn: [0, Math.atan2(dx, dz), 0],
      }
    }),
    ...BUILDINGS.flatMap(({ kind, position, rotation, accent }): Part[] => {
      const turn: [number, number, number] = [0, rotation, 0]
      if (kind === 'lighthouse') {
        return [0, 1, 2, 3].map((band): Part => ({
          shape: new CylinderGeometry(
            0.062 - band * 0.008,
            0.07 - band * 0.008,
            0.1,
            10,
          ),
          color: band % 2 ? '#d8342c' : '#fffaf2',
          at: on(position, 0.05 + band * 0.1),
        }))
      }
      return [
        {
          shape: new BoxGeometry(0.19, 0.13, 0.14),
          color: '#fffaf2',
          at: on(position, 0.065),
          turn,
        },
        {
          shape: new ConeGeometry(0.15, 0.1, 4),
          color: accent,
          at: on(position, 0.18),
          turn: [0, rotation + Math.PI / 4, 0],
        },
      ]
    }),
    {
      shape: new CylinderGeometry(0.035, 0.04, 0.05, 10),
      color: '#4aa9d8',
      at: on(FOUNTAIN, 0.03),
    },
    // Sugar trees, wherever there is a gap between one road and the next.
    ...Array.from({ length: 26 }, (_, i): Part => {
      const a = i * 2.39996
      const r = 34 + ((i * 17) % 60)
      return {
        shape: new IcosahedronGeometry(0.05 + (i % 3) * 0.012, 0),
        color: i % 2 ? '#3f8a37' : '#2f7a35',
        at: on([Math.sin(a) * r, Math.cos(a) * r], 0.045),
      }
    }),
  ]
}
