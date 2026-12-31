import type { ThreeElements } from '@react-three/fiber'
import type { BufferGeometry } from 'three'

/** Something out of bake.ts, wearing the colours it was painted with. */
export function Baked({
  geometry,
  ...rest
}: { geometry: BufferGeometry } & ThreeElements['mesh']) {
  return (
    <mesh geometry={geometry} castShadow receiveShadow {...rest}>
      <meshStandardMaterial vertexColors flatShading roughness={0.9} />
    </mesh>
  )
}
