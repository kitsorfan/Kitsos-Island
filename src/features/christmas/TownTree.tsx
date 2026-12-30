import { SHELTERED } from './sheltered'
import { FairyLights } from './FairyLights'
import { TREE_LIGHTS, TREE_TIERS, TREE_TOP } from './lights'
import { useGame } from '../../shared/state/store'

/** Presents on the ice: where, how big, what colour, and turned how far. */
const PRESENTS: [
  x: number,
  z: number,
  size: number,
  color: string,
  spin: number,
][] = [
  [-2.15, 1.05, 0.85, '#c0392b', 0.3],
  [-1.15, 2.1, 0.7, '#2f6f9d', -0.4],
  [0.1, 2.35, 0.95, '#b9974a', 0.15],
  [1.35, 1.95, 0.65, '#5f8f6a', 0.7],
  [2.25, 0.85, 0.8, '#8a4fa0', -0.2],
  [-2.3, -0.4, 0.6, '#d08a2e', 0.5],
]

/**
 * The town tree, standing in the fountain.
 *
 * They turn the water off for the winter and the basin freezes over, which
 * leaves a stone tub the right size for a tree in the one part of the square
 * nothing else uses. The dancefloor, the roads and every game were laid out
 * round that fountain already, so none of them has to know it is there.
 *
 * It keeps its own snow rather than taking the scenery's: left to the shader
 * the skirts, which slope gently, would come out white all over.
 */
export function TownTree() {
  // Every light on the island goes out for hide and seek, this one included.
  const dark = useGame((s) => s.hide !== null)
  const night = useGame((s) => s.night && s.hide === null)

  return (
    <group userData={SHELTERED}>
      {/* The water, frozen where it stood. */}
      <mesh position={[0, 1.02, 0]} receiveShadow>
        <cylinderGeometry args={[2.98, 2.98, 0.2, 26]} />
        <meshStandardMaterial color="#cfe8f3" flatShading roughness={0.3} />
      </mesh>

      <mesh position={[0, 1.9, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.42, 1.8, 8]} />
        <meshStandardMaterial color="#6b4a2e" flatShading roughness={1} />
      </mesh>
      {TREE_TIERS.map(([radius, height, y], i) => (
        <group key={i} position={[0, y, 0]} rotation={[0, i * 0.4, 0]}>
          <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
            <coneGeometry args={[radius, height, 11]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#2a6338' : '#317244'}
              flatShading
              roughness={0.95}
            />
          </mesh>
          {/* What has settled on it: the top of the same cone, a shade
              fatter, showing where the tier above does not cover it. */}
          <mesh position={[0, height * 0.72, 0]} rotation={[0, 0.28, 0]}>
            <coneGeometry args={[radius * 0.6, height * 0.6, 11]} />
            <meshStandardMaterial color="#e3ecf5" flatShading roughness={1} />
          </mesh>
        </group>
      ))}

      {/* The star, two crossed plates and lit from inside. */}
      <group position={[0, TREE_TOP, 0]}>
        {[0, Math.PI / 2].map((turn) => (
          <mesh key={turn} rotation={[0, turn, Math.PI / 4]}>
            <boxGeometry args={[0.85, 0.85, 0.12]} />
            <meshStandardMaterial
              color="#ffd166"
              emissive="#ffb02e"
              emissiveIntensity={dark ? 0 : 1.3}
              flatShading
            />
          </mesh>
        ))}
      </group>

      {!dark && <FairyLights at={TREE_LIGHTS} size={0.17} />}
      {night && (
        <pointLight
          position={[0, 5, 4.2]}
          intensity={110}
          distance={26}
          decay={1.7}
          color="#ffc58a"
        />
      )}

      {PRESENTS.map(([x, z, size, color, spin], i) => (
        <group
          key={i}
          position={[x, 1.12 + size * 0.38, z]}
          rotation={[0, spin, 0]}
        >
          <mesh castShadow receiveShadow>
            <boxGeometry args={[size, size * 0.76, size]} />
            <meshStandardMaterial color={color} flatShading roughness={0.9} />
          </mesh>
          {/* Ribbon, both ways over the lid. */}
          {[
            [0.16, 1.03],
            [1.03, 0.16],
          ].map(([w, d]) => (
            <mesh key={w}>
              <boxGeometry args={[size * w, size * 0.8, size * d]} />
              <meshStandardMaterial color="#f5ead2" flatShading />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}
