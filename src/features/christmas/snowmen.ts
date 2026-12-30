import type { Collider } from '../island/terrainLogic'
import type { Vec2 } from '../../types'

/**
 * Who has been out building snowmen: one on the square, one by where he
 * starts, and one outside most of the places worth walking to.
 */
export interface Snowman {
  position: Vec2
  /** Y-rotation: they look at whoever is coming down the road. */
  facing: number
  scarf: string
}

export const SNOWMEN: Snowman[] = [
  { position: [-8.5, -10], facing: 0.7, scarf: '#c0392b' },
  { position: [10.5, 25.5], facing: -0.75, scarf: '#2f6f9d' },
  { position: [-52.5, 50], facing: 2.5, scarf: '#3f8f5a' },
  { position: [-56.5, -12], facing: 2.2, scarf: '#d08a2e' },
  { position: [48.5, 42], facing: 2.6, scarf: '#5c6642' },
  { position: [18.5, -63], facing: -0.5, scarf: '#3f7bd6' },
]

export const SNOWMAN_RADIUS = 0.95

/**
 * They are packed snow, so he walks round them. Like the benches, they are
 * nothing to do with the games, which never hear about them.
 */
export const SNOWMAN_COLLIDERS: Collider[] = SNOWMEN.map(({ position }) => ({
  x: position[0],
  z: position[1],
  hx: SNOWMAN_RADIUS,
  hz: SNOWMAN_RADIUS,
  circle: true,
}))
