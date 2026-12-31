import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BoxGeometry,
  CylinderGeometry,
  IcosahedronGeometry,
  TorusGeometry,
} from 'three'
import type { Group } from 'three'
import { FairyLights } from '../christmas/FairyLights'
import { PLAZA_LIGHTS } from '../christmas/lights'
import { groundHeight } from '../island/terrainLogic'
import { Character } from '../player/Character'
import type { CharacterMotion } from '../player/Character'
import type { Vec2 } from '../../types'
import { Baked } from './Baked'
import { bake } from './bake'
import type { Part } from './bake'
import {
  PLAYERS,
  POLE,
  POLE_HEIGHT,
  RIGHT,
  TABLES,
  TABLE_LIGHTS,
} from './dressing'

/** One colour, and not quite: the bulbs are bought a few at a time. */
const WARM = ['#ffd98a', '#ffc861', '#ffe7b0']

/**
 * What all those bulbs come to on the ground: one light between the two
 * tables on the left, and one between the band and the table on the right.
 */
const GLOW: Vec2[] = [
  [-8.2, 24.8],
  [9, 32],
]

/**
 * The fifteenth of August: long tables, more food than there are people, two
 * who have not stopped playing since the church let out, and bulbs over all
 * of it, across the square and back.
 */
export function Panigiri({
  night,
  dark,
  party,
}: {
  night: boolean
  dark: boolean
  party: boolean
}) {
  const laid = useMemo(() => bake(table()), [])
  return (
    <>
      {TABLES.map(({ position: [x, z], facing }) => (
        <Baked
          key={`${x},${z}`}
          geometry={laid}
          position={[x, groundHeight(x, z), z]}
          rotation={[0, facing, 0]}
        />
      ))}
      <Band />
      {!dark && (
        <>
          <FairyLights at={TABLE_LIGHTS} size={0.11} colors={WARM} />
          {!party && (
            <FairyLights at={PLAZA_LIGHTS} size={0.13} colors={WARM} />
          )}
        </>
      )}
      {night &&
        !dark &&
        GLOW.map(([x, z]) => (
          <pointLight
            key={x}
            position={[x, groundHeight(x, z) + 3.4, z]}
            intensity={34}
            distance={16}
            decay={1.6}
            color="#ffcf8a"
          />
        ))}
    </>
  )
}

/* -------------------------------- the tables ----------------------------- */

const TOP = 0.84

function table(): Part[] {
  const [across, along] = [1.15, 5.9]
  const plank = '#a87a4a'
  return [
    // The pole at each end, for the lights.
    ...[-POLE, POLE].map((x): Part => ({
      shape: new CylinderGeometry(0.06, 0.08, POLE_HEIGHT, 7),
      color: '#7d5530',
      at: [x, POLE_HEIGHT / 2, 0],
    })),
    // Trestles, a paper cloth, and a blue stripe down either side of it.
    ...[-2.3, 0, 2.3].map((x): Part => ({
      shape: new BoxGeometry(0.12, TOP, across * 0.8),
      color: plank,
      at: [x, TOP / 2, 0],
    })),
    {
      shape: new BoxGeometry(along, 0.07, across),
      color: '#fbf7ee',
      at: [0, TOP, 0],
    },
    ...[-1, 1].map((side): Part => ({
      shape: new BoxGeometry(along + 0.01, 0.075, 0.1),
      color: '#2f6fa8',
      at: [0, TOP, side * (across / 2 - 0.12)],
    })),
    // A bench down each side.
    ...[-1, 1].flatMap((side): Part[] => [
      {
        shape: new BoxGeometry(along - 0.3, 0.07, 0.36),
        color: plank,
        at: [0, 0.47, side * 1.05],
      },
      ...[-2.2, 2.2].map((x): Part => ({
        shape: new BoxGeometry(0.1, 0.46, 0.3),
        color: '#8a6440',
        at: [x, 0.23, side * 1.05],
      })),
    ]),
    // A plate and a glass to everybody.
    ...[-1, 1].flatMap((side) =>
      [-2.3, -1.15, 0, 1.15, 2.3].flatMap((x, i): Part[] => [
        {
          shape: new CylinderGeometry(0.17, 0.12, 0.03, 14),
          color: '#ffffff',
          at: [x, TOP + 0.05, side * 0.36],
        },
        {
          shape: new IcosahedronGeometry(0.075, 0),
          color: ['#a5622c', '#5d8a3a', '#d8342c'][(i + side + 3) % 3],
          at: [x + 0.03, TOP + 0.08, side * 0.36],
          size: [1.3, 0.6, 1],
        },
        {
          shape: new CylinderGeometry(0.04, 0.033, 0.11, 7),
          color: '#e8d9a0',
          at: [x + 0.26, TOP + 0.09, side * 0.3],
        },
      ]),
    ),
    // Down the middle: salad, wine in the tin jug, bread, and watermelon.
    ...[-1.72, 1.72].flatMap((x): Part[] => [
      {
        shape: new CylinderGeometry(0.25, 0.15, 0.13, 14),
        color: '#f7f2e6',
        at: [x, TOP + 0.1, 0],
      },
      ...Array.from({ length: 9 }, (_, i): Part => ({
        shape: new BoxGeometry(0.09, 0.06, 0.09),
        color: ['#d8342c', '#6fae4a', '#fffaf0'][i % 3],
        at: [
          x + Math.sin(i * 2.4) * 0.15 * ((i % 4) / 3),
          TOP + 0.185,
          Math.cos(i * 2.4) * 0.15 * ((i % 4) / 3),
        ],
        turn: [i, i, 0],
      })),
    ]),
    ...[-0.75, 2.6].flatMap((x): Part[] => [
      {
        shape: new CylinderGeometry(0.06, 0.1, 0.26, 9),
        color: '#c98a4a',
        at: [x, TOP + 0.16, 0.05],
      },
      {
        shape: new TorusGeometry(0.06, 0.016, 5, 9),
        color: '#c98a4a',
        at: [x + 0.11, TOP + 0.17, 0.05],
      },
    ]),
    ...[0.62, 0.78, 0.94].map((x): Part => ({
      shape: new CylinderGeometry(0.1, 0.1, 0.06, 9),
      color: '#d99a4e',
      at: [x, TOP + 0.09, 0],
      turn: [0, 0, 1.2],
    })),
    ...[-0.28, -0.05, 0.18].flatMap((x): Part[] => [
      {
        shape: new CylinderGeometry(0.17, 0.17, 0.07, 12, 1, false, 0, Math.PI),
        color: '#e2475a',
        at: [x, TOP + 0.05, 0],
        turn: [0, 0, Math.PI / 2],
      },
      {
        shape: new CylinderGeometry(0.2, 0.2, 0.068, 12, 1, true, 0, Math.PI),
        color: '#3f8a37',
        at: [x, TOP + 0.05, 0],
        turn: [0, 0, Math.PI / 2],
      },
    ]),
  ]
}

/* ---------------------------------- the band ----------------------------- */

const VIOLINIST = {
  skin: '#d99e6f',
  hair: '#3a2f28',
  shirt: '#fbf7ee',
  pants: '#2c3242',
}
const LAOUTO = {
  skin: '#f0c39a',
  hair: '#8a8580',
  shirt: '#fbf7ee',
  pants: '#3a3129',
}

/** Each has the neck in one hand, and the other one doing the work. */
const playing = (arms: CharacterMotion['arms']): CharacterMotion => ({
  moving: false,
  speed: 0,
  airborne: false,
  arms,
})

/** Where the bow is on its stroke: long ones and short, never two the same. */
const stroke = (t: number) => Math.sin(t * 9) * 0.13 + Math.sin(t * 3.1) * 0.06

const STAGE = 0.18

function Band() {
  const [x, z] = RIGHT.position
  const violinist = useRef(playing({ left: [-2.1, 0.3], right: [-1.76, 0.03] }))
  const strummer = useRef(playing({ left: [-1.05, 0.5], right: [-1.49, 0.53] }))
  const bow = useRef<Group>(null)
  const [violin, laouto] = useMemo(() => [bake(fiddle()), bake(lute())], [])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    // The hand goes where the bow does, which is an arm's length away.
    const along = stroke(t)
    if (bow.current) bow.current.position.x = along
    violinist.current.arms!.left[1] = 0.3 + along * 1.7
    // And the other one is on the strings eight to the bar, near enough.
    strummer.current.arms!.left[0] = -1.05 + Math.sin(t * 15) * 0.09
    strummer.current.arms!.right[1] = 0.53 + Math.sin(t * 1.3) * 0.06
  })

  return (
    <group
      position={[x, groundHeight(x, z), z]}
      rotation={[0, RIGHT.facing, 0]}
    >
      <mesh position={[0, STAGE / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.1, STAGE, 1.6]} />
        <meshStandardMaterial color="#a87a4a" flatShading roughness={1} />
      </mesh>
      <group position={[PLAYERS[0][0], STAGE, PLAYERS[0][1]]}>
        <Character colors={VIOLINIST} motion={violinist} seed={1.3} />
        <Baked
          geometry={violin}
          position={[0.2, 1.62, 0.36]}
          rotation={[0.25, 0.5, 0]}
        />
        {/* Square across him rather than the strings, so his arm reaches. */}
        <group ref={bow} position={[0, 1.69, 0.5]}>
          <mesh position={[0.2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.014, 0.014, 0.9, 5]} />
            <meshStandardMaterial color="#5b3a20" />
          </mesh>
        </group>
      </group>
      <group position={[PLAYERS[1][0], STAGE, PLAYERS[1][1]]}>
        <Character colors={LAOUTO} motion={strummer} seed={4.1} prop="cap" />
        <Baked
          geometry={laouto}
          position={[0.02, 1.12, 0.34]}
          rotation={[0, 0, 0.32]}
        />
      </group>
    </group>
  )
}

/** Lying flat, with the neck of it running out along +z. */
function fiddle(): Part[] {
  const wood = '#8f4a1f'
  return [
    {
      shape: new CylinderGeometry(0.13, 0.13, 0.06, 12),
      color: wood,
      at: [0, 0, 0],
    },
    {
      shape: new CylinderGeometry(0.105, 0.105, 0.06, 12),
      color: wood,
      at: [0, 0, 0.17],
    },
    {
      shape: new BoxGeometry(0.035, 0.03, 0.42),
      color: '#2a1d1a',
      at: [0, 0.035, 0.42],
    },
    {
      shape: new BoxGeometry(0.09, 0.02, 0.02),
      color: '#e8d9b8',
      at: [0, 0.05, 0.07],
    },
  ]
}

/** Held across him: a big pear of a body at one end and a long neck. */
function lute(): Part[] {
  return [
    {
      shape: new IcosahedronGeometry(0.3, 1),
      color: '#9a5a2a',
      at: [-0.16, 0, 0],
      size: [1.25, 1, 0.5],
    },
    {
      shape: new CylinderGeometry(0.27, 0.27, 0.02, 16),
      color: '#e0b878',
      at: [-0.16, 0, 0.145],
      turn: [Math.PI / 2, 0, 0],
      size: [1.2, 1, 0.98],
    },
    {
      shape: new CylinderGeometry(0.075, 0.075, 0.025, 12),
      color: '#2a1d1a',
      at: [-0.08, 0, 0.15],
      turn: [Math.PI / 2, 0, 0],
    },
    {
      shape: new BoxGeometry(0.85, 0.07, 0.05),
      color: '#4a2f1c',
      at: [0.6, 0, 0.12],
    },
    {
      shape: new BoxGeometry(0.2, 0.1, 0.04),
      color: '#4a2f1c',
      at: [1.08, 0.01, 0.08],
      turn: [0, 0.5, 0],
    },
  ]
}
