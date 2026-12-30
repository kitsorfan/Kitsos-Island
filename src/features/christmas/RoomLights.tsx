import { useMemo } from 'react'
import { FairyLights } from './FairyLights'
import { roomLights } from './lights'
import type { Wall } from './lights'
import type { Vec2 } from '../../types'

const WALLS: Wall[] = ['north', 'east', 'west']

/**
 * The same lights as outside, along the tops of a room's walls.
 *
 * These go inside the room's own wall group, each marked with its side, so a
 * string is taken out of the way along with the wall it hangs on.
 */
export function RoomLights({ half, height }: { half: Vec2; height: number }) {
  const strings = useMemo(() => roomLights(half, height), [half, height])
  return WALLS.map((side) => (
    <group key={side} userData={{ side }}>
      <FairyLights at={strings[side]} size={0.08} />
    </group>
  ))
}
