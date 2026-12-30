import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import { FairyLights } from './FairyLights'
import {
  LAMP_LIGHTS,
  LIGHTHOUSE_LIGHTS,
  PLAZA_LIGHTS,
  ROOF_LIGHTS,
} from './lights'
import { SNOWMEN } from './snowmen'
import type { Snowman } from './snowmen'
import { groundHeight } from '../island/terrainLogic'
import { useGame } from '../../shared/state/store'

/**
 * Everything that goes up on the island for the season and comes down after
 * it, apart from the tree: that stands in the fountain, so Props.tsx plants
 * it where the water would have been.
 */
export function Christmas() {
  const night = useGame((s) => s.night)
  // Hide and seek is played with every light on the island out.
  const dark = useGame((s) => s.hide !== null)
  const party = useGame((s) => s.party)
  /* The lighthouse is about to come to pieces, string and all. */
  const reveal = useGame((s) => s.reveal !== null)

  return (
    <group>
      {!dark && (
        <>
          <FairyLights at={ROOF_LIGHTS} size={0.2} />
          <FairyLights at={LAMP_LIGHTS} size={0.1} />
          {!reveal && <FairyLights at={LIGHTHOUSE_LIGHTS} size={0.24} />}
          {/* The party strings its own between the same lamps. */}
          {!party && <FairyLights at={PLAZA_LIGHTS} size={0.15} />}
        </>
      )}
      {SNOWMEN.map((snowman, i) => (
        <SnowmanFigure key={i} snowman={snowman} />
      ))}
      {night && !dark && <Sleigh />}
    </group>
  )
}

/* ------------------------------- snowmen -------------------------------- */

function SnowmanFigure({ snowman }: { snowman: Snowman }) {
  const [x, z] = snowman.position
  return (
    <group
      position={[x, groundHeight(x, z), z]}
      rotation={[0, snowman.facing, 0]}
    >
      {/* Three balls, sat into one another. */}
      {(
        [
          [0.6, 0.95],
          [1.75, 0.68],
          [2.65, 0.47],
        ] as const
      ).map(([y, radius]) => (
        <mesh key={y} position={[0, y, 0]} castShadow receiveShadow>
          <icosahedronGeometry args={[radius, 2]} />
          <meshStandardMaterial color="#eef3f8" flatShading roughness={1} />
        </mesh>
      ))}

      {/* Coal for eyes and buttons, and a carrot. */}
      {(
        [
          [-0.17, 2.78, 0.42],
          [0.17, 2.78, 0.42],
          [0, 2.05, 0.63],
          [0, 1.75, 0.69],
          [0, 1.45, 0.65],
        ] as const
      ).map(([bx, by, bz], i) => (
        <mesh key={i} position={[bx, by, bz]}>
          <icosahedronGeometry args={[0.07, 0]} />
          <meshStandardMaterial color="#26222b" flatShading roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, 2.63, 0.68]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.085, 0.5, 7]} />
        <meshStandardMaterial color="#e8792b" flatShading roughness={0.9} />
      </mesh>

      {/* Scarf: round the neck, and one end down the front. */}
      <mesh position={[0, 2.28, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.43, 0.13, 7, 16]} />
        <meshStandardMaterial
          color={snowman.scarf}
          flatShading
          roughness={0.95}
        />
      </mesh>
      <mesh position={[0.27, 1.93, 0.6]} rotation={[-0.12, 0.3, 0.08]}>
        <boxGeometry args={[0.24, 0.68, 0.09]} />
        <meshStandardMaterial
          color={snowman.scarf}
          flatShading
          roughness={0.95}
        />
      </mesh>

      {/* A stick for each arm, and somebody's grandfather's hat. */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 0.98, 2.02, 0]}
          rotation={[0, 0, side * -0.95]}
          castShadow
        >
          <cylinderGeometry args={[0.035, 0.05, 0.95, 5]} />
          <meshStandardMaterial color="#5f4630" flatShading roughness={1} />
        </mesh>
      ))}
      <group position={[0, 3.03, -0.03]} rotation={[-0.08, 0, 0.09]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.52, 0.52, 0.07, 14]} />
          <meshStandardMaterial color="#2b2733" flatShading roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.28, 0]} castShadow>
          <cylinderGeometry args={[0.34, 0.36, 0.52, 14]} />
          <meshStandardMaterial color="#2b2733" flatShading roughness={0.9} />
        </mesh>
      </group>
    </group>
  )
}

/* ------------------------------- the sleigh ------------------------------ */

/** The circle it flies, out over the districts and well above the mast. */
const RADIUS = 66
const HEIGHT = 37
/** Radians a second: a lap in a little over a minute. */
const PACE = 0.09
/** How far ahead of the sleigh each pair of reindeer runs. */
const TEAM = [4.4, 7.2, 10]

/**
 * Somebody working nights. A sleigh and six reindeer going round over the
 * island after dark, quietly: nobody mentions it, and there is nothing to
 * press. The one at the front has the nose.
 */
function Sleigh() {
  const orbit = useRef<Group>(null)
  const team = useRef<Group>(null)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (orbit.current) {
      orbit.current.rotation.y = t * PACE
      orbit.current.position.y = HEIGHT + Math.sin(t * 0.5) * 1.6
    }
    // Each pair gallops half a beat behind the one in front.
    team.current?.children.forEach((pair, i) => {
      pair.position.y = Math.sin(t * 5 - i * 1.1) * 0.28
      pair.rotation.x = Math.cos(t * 5 - i * 1.1) * 0.1
    })
  })

  return (
    <group ref={orbit}>
      {/* Turning the circle about +y carries +x round towards -z, so out on
          +x the way he is going is -z, and everything faces that way. */}
      <group position={[RADIUS, 0, 0]} rotation={[0, Math.PI, -0.14]}>
        <group scale={1.25}>
          {/* The sleigh: a tub, a high back, two runners and the sack. */}
          <mesh position={[0, 0.8, 0]}>
            <boxGeometry args={[1.7, 0.9, 2.7]} />
            <meshStandardMaterial
              color="#c0392b"
              emissive="#5a1410"
              flatShading
              roughness={0.7}
            />
          </mesh>
          <mesh position={[0, 1.5, -1.2]} rotation={[-0.2, 0, 0]}>
            <boxGeometry args={[1.7, 1.2, 0.24]} />
            <meshStandardMaterial
              color="#c0392b"
              emissive="#5a1410"
              flatShading
              roughness={0.7}
            />
          </mesh>
          {[-0.75, 0.75].map((x) => (
            <mesh key={x} position={[x, 0.08, 0.2]}>
              <boxGeometry args={[0.13, 0.13, 3.5]} />
              <meshStandardMaterial
                color="#ffd166"
                emissive="#8a5f14"
                flatShading
              />
            </mesh>
          ))}
          <mesh position={[0, 1.65, -0.55]}>
            <icosahedronGeometry args={[0.72, 1]} />
            <meshStandardMaterial
              color="#8a5f3a"
              emissive="#2c1c0e"
              flatShading
              roughness={1}
            />
          </mesh>
          {/* And him: a coat, a face, a beard and the hat. */}
          <group position={[0, 1.75, 0.55]}>
            <mesh>
              <boxGeometry args={[0.85, 1, 0.65]} />
              <meshStandardMaterial
                color="#d3342a"
                emissive="#5a1410"
                flatShading
              />
            </mesh>
            <mesh position={[0, 0.78, 0]}>
              <boxGeometry args={[0.5, 0.5, 0.5]} />
              <meshStandardMaterial
                color="#f0c39a"
                emissive="#3d2c1e"
                flatShading
              />
            </mesh>
            <mesh position={[0, 0.58, 0.2]}>
              <boxGeometry args={[0.56, 0.42, 0.28]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive="#5c6470"
                flatShading
              />
            </mesh>
            <mesh position={[0, 1.24, -0.05]} rotation={[-0.25, 0, 0]}>
              <coneGeometry args={[0.33, 0.62, 8]} />
              <meshStandardMaterial
                color="#d3342a"
                emissive="#5a1410"
                flatShading
              />
            </mesh>
          </group>

          {/* The reins, from his hands to the front of the team. */}
          <mesh position={[0, 1.35, 5.6]}>
            <boxGeometry args={[0.05, 0.05, 9.4]} />
            <meshBasicMaterial color="#d9b25c" />
          </mesh>
          <group ref={team}>
            {TEAM.map((ahead, i) => (
              <group key={ahead} position={[0, 0, ahead]}>
                {[-0.75, 0.75].map((x) => (
                  <Reindeer
                    key={x}
                    x={x}
                    nose={i === TEAM.length - 1 && x > 0}
                  />
                ))}
              </group>
            ))}
          </group>
        </group>
      </group>
    </group>
  )
}

function Reindeer({ x, nose }: { x: number; nose: boolean }) {
  const hide = (
    <meshStandardMaterial
      color="#8a6242"
      emissive="#2f2014"
      flatShading
      roughness={1}
    />
  )
  return (
    <group position={[x, 1, 0]}>
      <mesh>
        <boxGeometry args={[0.5, 0.55, 1.35]} />
        {hide}
      </mesh>
      <mesh position={[0, 0.5, 0.72]} rotation={[-0.5, 0, 0]}>
        <boxGeometry args={[0.24, 0.7, 0.26]} />
        {hide}
      </mesh>
      <mesh position={[0, 0.88, 1]}>
        <boxGeometry args={[0.3, 0.3, 0.56]} />
        {hide}
      </mesh>
      {/* Stretched out at a gallop: front legs forward, back legs back. */}
      {[-0.17, 0.17].flatMap((lx) =>
        [-1, 1].map((end) => (
          <mesh
            key={`${lx}${end}`}
            position={[lx, -0.45, end * 0.72]}
            rotation={[end * -0.75, 0, 0]}
          >
            <boxGeometry args={[0.12, 0.8, 0.12]} />
            {hide}
          </mesh>
        )),
      )}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 0.2, 1.24, 0.9]}
          rotation={[-0.25, 0, side * -0.45]}
        >
          <boxGeometry args={[0.06, 0.55, 0.06]} />
          <meshStandardMaterial
            color="#d8c6a4"
            emissive="#4a4232"
            flatShading
          />
        </mesh>
      ))}
      {nose && (
        <mesh position={[0, 0.9, 1.34]}>
          <sphereGeometry args={[0.15, 10, 8]} />
          <meshBasicMaterial color="#ff4a3d" />
        </mesh>
      )}
    </group>
  )
}
