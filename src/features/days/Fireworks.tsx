import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { AdditiveBlending, Color } from 'three'
import type { BufferAttribute, Points } from 'three'

/** How many are in the sky together, and the sparks in each. */
const SHELLS = 4
const SPARKS = 80
/** Seconds from one going off to the next one from the same place. */
const EVERY = 4.4

const COLORS = ['#ff6b5e', '#ffd166', '#7ee0a0', '#7cc4ff', '#ff9ad8']

/** A number between 0 and 1 that is always the same for the same shell. */
const dice = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453
  return x - Math.floor(x)
}

/**
 * Fireworks out over the sea after dark, for the few nights that have them:
 * New Year, the birthdays, and the one when every village in Greece lets
 * everything off at once. One set of points, and no light on the ground.
 */
export function Fireworks({ colors = COLORS }: { colors?: string[] }) {
  const points = useRef<Points>(null)
  const count = SHELLS * SPARKS
  const [positions, tints, ways] = useMemo(() => {
    // Even over the whole sphere, so a burst is round from wherever it is seen.
    const out = Array.from({ length: SPARKS }, (_, i) => {
      const y = 1 - ((i + 0.5) / SPARKS) * 2
      const r = Math.sqrt(1 - y * y)
      const a = i * 2.39996
      return [Math.cos(a) * r, y, Math.sin(a) * r]
    })
    return [new Float32Array(count * 3), new Float32Array(count * 3), out]
  }, [count])
  const palette = useMemo(() => colors.map((c) => new Color(c)), [colors])

  useFrame(({ clock }) => {
    if (!points.current) return
    for (let shell = 0; shell < SHELLS; shell++) {
      const time = clock.elapsedTime / EVERY + shell / SHELLS
      const round = Math.floor(time) * SHELLS + shell
      const age = time - Math.floor(time)
      // Over the north shore, which is the way he faces when he sets out.
      const bearing = Math.PI + (dice(round) - 0.5) * 2.4
      const far = 78 + dice(round + 0.3) * 34
      const cx = Math.sin(bearing) * far
      const cz = Math.cos(bearing) * far
      const cy = 38 + dice(round + 0.6) * 20
      const color = palette[Math.floor(dice(round + 0.9) * palette.length)]
      // Out fast and then hanging, with the whole thing sinking as it goes.
      const spread = 15 * (1 - (1 - age) ** 3)
      const glow = Math.max(0, 1 - age * 1.25) ** 1.4
      for (let i = 0; i < SPARKS; i++) {
        const at = (shell * SPARKS + i) * 3
        const [x, y, z] = ways[i]
        positions[at] = cx + x * spread
        positions[at + 1] = cy + y * spread - age * age * 9
        positions[at + 2] = cz + z * spread
        tints[at] = color.r * glow
        tints[at + 1] = color.g * glow
        tints[at + 2] = color.b * glow
      }
    }
    const { position, color } = points.current.geometry.attributes
    ;(position as BufferAttribute).needsUpdate = true
    ;(color as BufferAttribute).needsUpdate = true
  })

  return (
    <points ref={points} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[tints, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={1.5}
        vertexColors
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
        fog={false}
      />
    </points>
  )
}
