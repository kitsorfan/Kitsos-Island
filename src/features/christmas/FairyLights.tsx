import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Color, Matrix4 } from 'three'
import type { InstancedMesh, MeshBasicMaterial } from 'three'
import { FAIRY } from './lights'
import type { Vec3 } from './lights'

/** How many sets of bulbs take turns. Three is a twinkle; two is a siren. */
const SETS = 3

/**
 * Any number of coloured bulbs, in three draw calls.
 *
 * The bulbs never move, so their places are written once. What twinkles is
 * the material: every third bulb shares one, and the three of them brighten
 * and dim out of step with each other.
 */
export function FairyLights({
  at,
  size = 0.15,
  colors = FAIRY,
}: {
  at: Vec3[]
  size?: number
  colors?: string[]
}) {
  const sets = useMemo(
    () =>
      Array.from({ length: SETS }, (_, set) =>
        at.flatMap((position, i) =>
          i % SETS === set
            ? [{ position, color: colors[i % colors.length] }]
            : [],
        ),
      ),
    [at, colors],
  )
  return (
    <>
      {sets.map((bulbs, set) =>
        bulbs.length ? (
          <BulbSet key={set} bulbs={bulbs} size={size} phase={set} />
        ) : null,
      )}
    </>
  )
}

function BulbSet({
  bulbs,
  size,
  phase,
}: {
  bulbs: { position: Vec3; color: string }[]
  size: number
  phase: number
}) {
  const mesh = useRef<InstancedMesh>(null)

  useLayoutEffect(() => {
    if (!mesh.current) return
    const matrix = new Matrix4()
    const color = new Color()
    bulbs.forEach((bulb, i) => {
      mesh.current!.setMatrixAt(i, matrix.makeTranslation(...bulb.position))
      mesh.current!.setColorAt(i, color.set(bulb.color))
    })
    mesh.current.instanceMatrix.needsUpdate = true
    if (mesh.current.instanceColor) {
      mesh.current.instanceColor.needsUpdate = true
    }
    mesh.current.computeBoundingSphere()
  }, [bulbs])

  useFrame(({ clock }) => {
    if (!mesh.current) return
    const beat = Math.sin(clock.elapsedTime * 1.9 + (phase / SETS) * 6.283)
    const material = mesh.current.material as MeshBasicMaterial
    material.color.setScalar(0.95 + beat * 0.4)
  })

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, bulbs.length]}>
      <icosahedronGeometry args={[size, 1]} />
      <meshBasicMaterial />
    </instancedMesh>
  )
}
