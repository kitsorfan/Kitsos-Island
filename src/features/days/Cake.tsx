import { groundHeight } from '../island/terrainLogic'
import { CAKE_RADIUS, LEFT } from './dressing'
import { Flame } from './Flame'

/** Each tier: its radius, how tall it is, and where it stands. */
const TIERS: [radius: number, height: number, y: number, sponge: string][] = [
  [1.35, 0.72, 0.95, '#f6d7a8'],
  [0.95, 0.62, 1.67, '#f7b9c4'],
  [0.58, 0.52, 2.29, '#f6d7a8'],
]

/** The very top, where the candles are. */
const TOP = 2.81

const CANDLE_COLORS = ['#ff5a4e', '#ffd166', '#5fd08a', '#63b8ff', '#ff8ad0']

/**
 * His birthday cake, taller than he is. It does not say how old he is. There
 * are five candles because five fit, and it is not a CV anybody dates.
 */
export function Cake({ lit }: { lit: boolean }) {
  const [x, z] = LEFT.position
  return (
    <group position={[x, groundHeight(x, z), z]} rotation={[0, LEFT.facing, 0]}>
      {/* The table, with a cloth to the ground. */}
      <mesh position={[0, 0.46, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.6, CAKE_RADIUS, 0.92, 18]} />
        <meshStandardMaterial color="#fbf7ee" flatShading roughness={1} />
      </mesh>
      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[1.66, 1.66, 0.07, 18]} />
        <meshStandardMaterial color="#e0574a" flatShading roughness={0.95} />
      </mesh>

      {TIERS.map(([radius, height, y, sponge]) => (
        <group key={y} position={[0, y, 0]}>
          <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[radius, radius, height, 24]} />
            <meshStandardMaterial color={sponge} flatShading roughness={0.9} />
          </mesh>
          {/* Icing over the top, and running down the side of it. */}
          <mesh position={[0, height, 0]}>
            <cylinderGeometry args={[radius + 0.05, radius + 0.05, 0.14, 24]} />
            <meshStandardMaterial color="#fffaf2" flatShading roughness={0.6} />
          </mesh>
          {Array.from({ length: Math.round(radius * 11) }, (_, i) => {
            const a = (i / Math.round(radius * 11)) * Math.PI * 2
            const run = 0.14 + ((i * 7) % 5) * 0.035
            return (
              <mesh
                key={i}
                position={[
                  Math.sin(a) * (radius + 0.02),
                  height - 0.05 - run / 2,
                  Math.cos(a) * (radius + 0.02),
                ]}
              >
                <capsuleGeometry args={[0.065, run, 3, 6]} />
                <meshStandardMaterial color="#fffaf2" roughness={0.6} />
              </mesh>
            )
          })}
        </group>
      ))}

      {/* Cherries round the ledge of the middle one. */}
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2
        return (
          <mesh
            key={i}
            position={[Math.sin(a) * 0.78, 2.45, Math.cos(a) * 0.78]}
          >
            <icosahedronGeometry args={[0.1, 1]} />
            <meshStandardMaterial color="#c8283a" roughness={0.4} />
          </mesh>
        )
      })}

      {CANDLE_COLORS.map((color, i) => {
        const a = (i / CANDLE_COLORS.length) * Math.PI * 2
        return (
          <group
            key={color}
            position={[Math.sin(a) * 0.36, TOP, Math.cos(a) * 0.36]}
          >
            <mesh position={[0, 0.27, 0]}>
              <cylinderGeometry args={[0.045, 0.045, 0.42, 7]} />
              <meshStandardMaterial color={color} flatShading />
            </mesh>
            {lit && <Flame position={[0, 0.58, 0]} seed={i} />}
          </group>
        )
      })}
    </group>
  )
}
