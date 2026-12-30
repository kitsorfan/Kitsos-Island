import { useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { MeshStandardMaterial } from 'three'
import type { Group, Mesh, Object3D } from 'three'
import { SEASON } from './season'

/**
 * Snow, on top of everything it would settle on.
 *
 * Rather than a white version of every roof, tree, bench and fence post, the
 * snow is worked out where the light is: any face inside this group that
 * looks up at the sky is painted white, however it got there. A pitched roof
 * is covered, a wall is not, and a tree is white on top and green underneath,
 * without any of them being told it is winter. It adds no geometry and no
 * draw calls.
 *
 * Outside the season it is a plain group, and the materials are left alone.
 */
export function Snowed({ children }: { children: ReactNode }) {
  const root = useRef<Group>(null)
  useLayoutEffect(() => {
    if (SEASON && root.current) settle(root.current)
  }, [])
  return <group ref={root}>{children}</group>
}

/** Every material in there, but for what has been marked SHELTERED. */
function settle(object: Object3D) {
  if (object.userData.sheltered) return
  const material = (object as Mesh).material
  for (const m of Array.isArray(material) ? material : [material]) {
    // Glass and water shed it, and the unlit materials are lamps and signs.
    if (m instanceof MeshStandardMaterial && !m.transparent) cover(m)
  }
  for (const child of object.children) settle(child)
}

/** A touch off white, so the drifts still have light and shade in them. */
const SNOW = 'vec3(0.86, 0.91, 0.97)'

function cover(material: MeshStandardMaterial) {
  material.onBeforeCompile = (shader) => {
    /* After the normal is known and before the light is worked out. The
       shader's normal is in the camera's space, so it is turned back into
       the world's before asking which way is up. */
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <normal_fragment_maps>',
      /* glsl */ `#include <normal_fragment_maps>
      float settled = smoothstep(
        0.5,
        0.72,
        inverseTransformDirection(normal, viewMatrix).y
      );
      diffuseColor.rgb = mix(diffuseColor.rgb, ${SNOW}, settled);
      roughnessFactor = mix(roughnessFactor, 0.95, settled);
      metalnessFactor *= 1.0 - settled;`,
    )
  }
  // Snowed and bare materials with the same settings are different programs.
  material.customProgramCacheKey = () => 'snowed'
  material.needsUpdate = true
}
