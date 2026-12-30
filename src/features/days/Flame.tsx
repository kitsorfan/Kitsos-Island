import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Mesh } from 'three'

/** A candle's flame. It gives no light of its own: there are too many. */
export function Flame({
  position,
  seed = 0,
  size = 1,
}: {
  position: [number, number, number]
  seed?: number
  size?: number
}) {
  const flame = useRef<Mesh>(null)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 9 + seed * 2.3
    const lick = 1 + Math.sin(t) * 0.12 + Math.sin(t * 2.7) * 0.07
    flame.current?.scale.set(size, size * lick, size)
  })
  return (
    <mesh ref={flame} position={position}>
      <coneGeometry args={[0.055, 0.2, 7]} />
      <meshBasicMaterial color="#ffc04d" />
    </mesh>
  )
}
