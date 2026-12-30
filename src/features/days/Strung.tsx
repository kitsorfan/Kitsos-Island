import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Color, DoubleSide, Object3D, PlaneGeometry, Shape } from 'three'
import type { InstancedMesh } from 'three'
import { BALLOONS, BUNTING, FLAGS } from './dressing'
import { flagTexture } from './flagCloth'

/**
 * What hangs off the lamp posts on a feast day: bunting between them, and a
 * flag or a bunch of balloons on each. All of it is instanced, so the whole
 * island's worth goes up in a handful of draw calls.
 */

/** One pennant: a long triangle, point down, hung from the top edge. */
const PENNANT = new Shape()
  .moveTo(-0.42, 0)
  .lineTo(0.42, 0)
  .lineTo(0, -0.85)
  .closePath()

export function Bunting({ colors }: { colors: string[] }) {
  const mesh = useRef<InstancedMesh>(null)

  useLayoutEffect(() => {
    if (!mesh.current) return
    const at = new Object3D()
    const color = new Color()
    BUNTING.forEach(({ position, turn }, i) => {
      at.position.set(...position)
      at.rotation.set(0, turn, 0)
      at.updateMatrix()
      mesh.current!.setMatrixAt(i, at.matrix)
      mesh.current!.setColorAt(i, color.set(colors[i % colors.length]))
    })
    mesh.current.instanceMatrix.needsUpdate = true
    if (mesh.current.instanceColor)
      mesh.current.instanceColor.needsUpdate = true
    mesh.current.computeBoundingSphere()
  }, [colors])

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, BUNTING.length]}>
      <shapeGeometry args={[PENNANT]} />
      <meshStandardMaterial side={DoubleSide} roughness={0.95} />
    </instancedMesh>
  )
}

/** The size of a flag on a lamp post: two by three, like any other. */
const FLAG = { width: 1.65, height: 1.1 }

/** Which way the wind has them, as a Y-rotation off the post. */
const WIND = -0.35

/**
 * A flag on every lamp post. They share one cloth, so they share one wave:
 * it is the same wind over the whole island.
 */
export function LampFlags() {
  const mesh = useRef<InstancedMesh>(null)
  const texture = useMemo(() => flagTexture(), [])
  const cloth = useMemo(() => {
    const plane = new PlaneGeometry(FLAG.width, FLAG.height, 10, 1)
    // From the pole outwards, and hung from its top corner.
    return plane.translate(FLAG.width / 2 + 0.1, -FLAG.height / 2, 0)
  }, [])

  useLayoutEffect(() => {
    if (!mesh.current) return
    const at = new Object3D()
    at.rotation.y = WIND
    FLAGS.forEach((position, i) => {
      at.position.set(...position)
      at.updateMatrix()
      mesh.current!.setMatrixAt(i, at.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
    mesh.current.computeBoundingSphere()
    return () => cloth.dispose()
  }, [cloth])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const points = cloth.attributes.position
    for (let i = 0; i < points.count; i++) {
      const out = points.getX(i) / FLAG.width
      // Held still at the pole, and loosest at the far edge.
      points.setZ(i, Math.sin(out * 5.4 - t * 4.2) * 0.13 * out)
    }
    points.needsUpdate = true
  })

  return (
    <instancedMesh
      ref={mesh}
      args={[cloth, undefined, FLAGS.length]}
      castShadow
    >
      <meshStandardMaterial map={texture} side={DoubleSide} roughness={0.9} />
    </instancedMesh>
  )
}

export function Balloons({ colors }: { colors: string[] }) {
  const balloons = useRef<InstancedMesh>(null)
  const strings = useRef<InstancedMesh>(null)
  const at = useMemo(() => new Object3D(), [])

  useLayoutEffect(() => {
    if (!balloons.current) return
    const color = new Color()
    BALLOONS.forEach((_, i) => {
      balloons.current!.setColorAt(i, color.set(colors[i % colors.length]))
    })
    if (balloons.current.instanceColor) {
      balloons.current.instanceColor.needsUpdate = true
    }
    /* They are over the whole island, so there is nothing to be gained by
       asking every frame whether any of them is in view. */
    balloons.current.frustumCulled = false
    if (strings.current) strings.current.frustumCulled = false
  }, [colors])

  useFrame(({ clock }) => {
    if (!balloons.current || !strings.current) return
    const t = clock.elapsedTime
    for (const [i, { tied, position }] of BALLOONS.entries()) {
      const x = position[0] + Math.sin(t * 0.9 + i) * 0.14
      const y = position[1] + Math.sin(t * 1.3 + i * 1.7) * 0.08
      const z = position[2] + Math.cos(t * 0.8 + i * 0.6) * 0.14
      at.position.set(x, y, z)
      at.rotation.set(0, 0, 0)
      at.scale.set(0.38, 0.46, 0.38)
      at.updateMatrix()
      balloons.current.setMatrixAt(i, at.matrix)

      // The string: a thin stick from the post to the knot, laid along it.
      const knot = y - 0.44
      at.position.set(
        (tied[0] + x) / 2,
        (tied[1] + knot) / 2,
        (tied[2] + z) / 2,
      )
      at.scale.set(1, 1, Math.hypot(x - tied[0], knot - tied[1], z - tied[2]))
      at.lookAt(x, knot, z)
      at.updateMatrix()
      strings.current.setMatrixAt(i, at.matrix)
    }
    balloons.current.instanceMatrix.needsUpdate = true
    strings.current.instanceMatrix.needsUpdate = true
  })

  return (
    <>
      <instancedMesh
        ref={balloons}
        args={[undefined, undefined, BALLOONS.length]}
        castShadow
      >
        <icosahedronGeometry args={[1, 2]} />
        <meshStandardMaterial roughness={0.35} />
      </instancedMesh>
      <instancedMesh
        ref={strings}
        args={[undefined, undefined, BALLOONS.length]}
      >
        <boxGeometry args={[0.018, 0.018, 1]} />
        <meshStandardMaterial color="#e9e4da" roughness={1} />
      </instancedMesh>
    </>
  )
}
