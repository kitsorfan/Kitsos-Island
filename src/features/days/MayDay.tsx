import { useLayoutEffect, useMemo, useRef } from 'react'
import { BoxGeometry, Object3D } from 'three'
import type { BufferGeometry, InstancedMesh } from 'three'
import { groundHeight } from '../island/terrainLogic'
import { Baked } from './Baked'
import { bake } from './bake'
import type { Part } from './bake'
import { LAMP_WREATHS, LEFT, blooms } from './dressing'
import type { Bloom } from './dressing'
import { daisy, poppy, wreath } from './flowers'

/**
 * The first of May: poppies and daisies through the grass, a wreath on every
 * lamp post, and one by the square on an easel that is taller than he is.
 * The ones on the doors go up with the doors, in island/buildings.
 */
export function MayDay() {
  const [x, z] = LEFT.position
  const { poppies, daisies } = useMemo(() => blooms(), [])
  const easel = useMemo(() => bake(legs()), [])
  const lamps = useMemo(
    () =>
      LAMP_WREATHS.map((position): Bloom => ({
        position,
        size: 1.35,
        turn: 0,
      })),
    [],
  )
  return (
    <>
      <group
        position={[x, groundHeight(x, z), z]}
        rotation={[0, LEFT.facing, 0]}
      >
        <Baked geometry={easel} />
        <Baked
          geometry={wreath()}
          position={[0, 1.95, 0.12]}
          rotation={[-0.1, 0, 0]}
          scale={3.7}
        />
      </group>
      <Planted geometry={wreath()} at={lamps} />
      <Planted geometry={poppy()} at={poppies} />
      <Planted geometry={daisy()} at={daisies} />
    </>
  )
}

/** Two legs in front with a rail across them, and one behind. */
function legs(): Part[] {
  const wood = '#8a6440'
  return [
    ...[-1, 1].map((side): Part => ({
      shape: new BoxGeometry(0.11, 3.5, 0.11),
      color: wood,
      at: [side * 0.62, 1.7, -0.12],
      turn: [-0.08, 0, side * 0.2],
    })),
    {
      shape: new BoxGeometry(0.11, 3.4, 0.11),
      color: wood,
      at: [0, 1.6, -0.72],
      turn: [0.28, 0, 0],
    },
    {
      shape: new BoxGeometry(2, 0.12, 0.2),
      color: wood,
      at: [0, 0.52, 0.06],
    },
  ]
}

/** One shape, put in any number of places. */
function Planted({ geometry, at }: { geometry: BufferGeometry; at: Bloom[] }) {
  const mesh = useRef<InstancedMesh>(null)
  useLayoutEffect(() => {
    if (!mesh.current) return
    const where = new Object3D()
    at.forEach(({ position, size, turn }, i) => {
      where.position.set(...position)
      where.rotation.set(0, turn, 0)
      where.scale.setScalar(size)
      where.updateMatrix()
      mesh.current!.setMatrixAt(i, where.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
    mesh.current.computeBoundingSphere()
  }, [at])
  return (
    <instancedMesh ref={mesh} args={[geometry, undefined, at.length]}>
      <meshStandardMaterial vertexColors flatShading roughness={0.9} />
    </instancedMesh>
  )
}
