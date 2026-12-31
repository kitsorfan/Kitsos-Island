import type { ReactNode } from 'react'
import { groundHeight } from '../island/terrainLogic'
import { CAKE_RADIUS, LEFT } from './dressing'

/**
 * A round table on the left-hand plot, for whichever cake it is today. The top
 * of the cloth is at 0.93, so that is where whatever goes on it starts. After
 * dark it stands in its own small light, which is the candles where there are
 * any.
 */
export function FeastTable({
  trim,
  glowing,
  children,
}: {
  trim: string
  glowing: boolean
  children: ReactNode
}) {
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
        <meshStandardMaterial color={trim} flatShading roughness={0.95} />
      </mesh>
      {children}
      {glowing && (
        <pointLight
          position={[0, 3, 3]}
          intensity={16}
          distance={9}
          decay={1.6}
          color="#ffcf8a"
        />
      )}
    </group>
  )
}
