import {
  Color,
  Euler,
  Float32BufferAttribute,
  Matrix4,
  Quaternion,
  Vector3,
} from 'three'
import type { BufferGeometry } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import type { Vec3 } from '../christmas/lights'

/**
 * Any number of painted shapes pressed into one.
 *
 * A laid table is forty things and a wreath is thirty, and there are eight
 * doors and as many heads as there are people. Drawn one mesh at a time that
 * is a thousand trips to the graphics card. The colour goes on the corners
 * instead, and the whole of it goes over in one.
 */
export interface Part {
  shape: BufferGeometry
  color: string
  at?: Vec3
  turn?: Vec3
  size?: number | Vec3
}

export function bake(parts: Part[]): BufferGeometry {
  const painted = parts.map(
    ({ shape, color, at = [0, 0, 0], turn = [0, 0, 0], size = 1 }) => {
      const part = shape.index ? shape.toNonIndexed() : shape.clone()
      part.applyMatrix4(
        new Matrix4().compose(
          new Vector3(...at),
          new Quaternion().setFromEuler(new Euler(...turn)),
          typeof size === 'number'
            ? new Vector3(size, size, size)
            : new Vector3(...size),
        ),
      )
      const { r, g, b } = new Color(color)
      const corners = part.attributes.position.count
      part.setAttribute(
        'color',
        new Float32BufferAttribute(
          Array.from({ length: corners }, () => [r, g, b]).flat(),
          3,
        ),
      )
      return part
    },
  )
  const whole = mergeGeometries(painted)
  for (const part of painted) part.dispose()
  return whole
}
