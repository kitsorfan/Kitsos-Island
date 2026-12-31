import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BoxGeometry,
  BufferGeometry,
  CircleGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  Float32BufferAttribute,
  IcosahedronGeometry,
  Object3D,
} from 'three'
import type { InstancedMesh } from 'three'
import { groundHeight } from '../island/terrainLogic'
import { ACTOR_POS } from '../npc/actors'
import { Baked } from './Baked'
import { bake } from './bake'
import type { Part } from './bake'
import { LEFT } from './dressing'
import { KITES, flown } from './kites'

/**
 * Clean Monday: everybody out on the grass with something that has no meat
 * in it, and a kite. The kites come in when it gets dark, as they do.
 */
export function CleanMonday({ night }: { night: boolean }) {
  return (
    <>
      <Picnic />
      {!night && <Kites />}
    </>
  )
}

/* -------------------------------- the blanket ---------------------------- */

const BLANKET = { squares: [9, 7], size: 0.52 }
const TABLE_TOP = 0.44

function Picnic() {
  const [x, z] = LEFT.position
  const spread = useMemo(() => bake(picnic()), [])
  return (
    <Baked
      geometry={spread}
      position={[x, groundHeight(x, z), z]}
      rotation={[0, LEFT.facing, 0]}
    />
  )
}

function picnic(): Part[] {
  const [across, down] = BLANKET.squares
  const cloth = Array.from({ length: across * down }, (_, i): Part => {
    const [col, row] = [i % across, Math.floor(i / across)]
    return {
      shape: new BoxGeometry(BLANKET.size, 0.03, BLANKET.size),
      color: (col + row) % 2 ? '#fbf3e4' : '#c9342f',
      at: [
        (col - (across - 1) / 2) * BLANKET.size,
        0.03,
        (row - (down - 1) / 2) * BLANKET.size,
      ],
    }
  })

  /* The lagana: flat, long, prodded all over with two fingers, and sesame. */
  const lagana = (lx: number, lz: number, turn: number): Part[] => {
    const [c, s] = [Math.cos(turn), Math.sin(turn)]
    const at = (u: number, v: number, y: number): [number, number, number] => [
      lx + u * c + v * s,
      TABLE_TOP + y,
      lz + v * c - u * s,
    ]
    return [
      {
        shape: new CylinderGeometry(1, 1.02, 0.07, 18),
        color: '#d99a4e',
        at: at(0, 0, 0.06),
        turn: [0, turn, 0],
        size: [0.5, 1, 0.24],
      },
      ...[-0.3, -0.15, 0, 0.15, 0.3].flatMap((u) =>
        [-0.08, 0.08].map((v): Part => ({
          shape: new CylinderGeometry(0.032, 0.032, 0.01, 6),
          color: '#a96a2c',
          at: at(u, v, 0.098),
        })),
      ),
      ...Array.from({ length: 18 }, (_, i): Part => {
        const a = i * 2.4
        const r = 0.9 * Math.sqrt((i + 0.5) / 18)
        return {
          shape: new BoxGeometry(0.02, 0.01, 0.012),
          color: '#fff3d6',
          at: at(Math.sin(a) * r * 0.45, Math.cos(a) * r * 0.2, 0.1),
          turn: [0, a, 0],
        }
      }),
    ]
  }

  const bowl = (
    bx: number,
    bz: number,
    radius: number,
    glaze: string,
    inside: string,
  ): Part[] => [
    {
      shape: new CylinderGeometry(radius, radius * 0.6, 0.12, 14),
      color: glaze,
      at: [bx, TABLE_TOP + 0.08, bz],
    },
    {
      shape: new CylinderGeometry(radius * 0.86, radius * 0.86, 0.05, 14),
      color: inside,
      at: [bx, TABLE_TOP + 0.13, bz],
    },
  ]

  return [
    ...cloth,
    {
      shape: new CylinderGeometry(1.05, 1.05, 0.07, 20),
      color: '#9a6a3c',
      at: [0, TABLE_TOP - 0.02, 0],
    },
    ...[0, 1, 2].map((i): Part => ({
      shape: new CylinderGeometry(0.05, 0.06, TABLE_TOP, 6),
      color: '#7d5530',
      at: [
        Math.sin(i * 2.1) * 0.7,
        TABLE_TOP / 2 - 0.02,
        Math.cos(i * 2.1) * 0.7,
      ],
    })),
    ...lagana(-0.32, 0.5, 0.25),
    ...lagana(0.3, -0.55, -0.35),
    // Taramosalata, with one olive in the middle of it, and the olives.
    ...bowl(0.45, 0.2, 0.27, '#f7f2e6', '#f0a08c'),
    {
      shape: new IcosahedronGeometry(0.045, 1),
      color: '#2e2430',
      at: [0.45, TABLE_TOP + 0.18, 0.2],
    },
    ...bowl(-0.5, -0.12, 0.2, '#5a86b8', '#3a2f3c'),
    ...[0, 1, 2, 3, 4].map((i): Part => ({
      shape: new IcosahedronGeometry(0.05, 0),
      color: i % 2 ? '#2e2430' : '#5d6b32',
      at: [
        -0.5 + Math.sin(i * 1.3) * 0.09,
        TABLE_TOP + 0.17,
        -0.12 + Math.cos(i * 1.3) * 0.09,
      ],
    })),
    // Halva, and a jug.
    {
      shape: new BoxGeometry(0.26, 0.13, 0.17),
      color: '#d9c199',
      at: [-0.02, TABLE_TOP + 0.09, -0.06],
      turn: [0, 0.5, 0],
    },
    {
      shape: new CylinderGeometry(0.07, 0.11, 0.3, 9),
      color: '#b9743c',
      at: [0.72, TABLE_TOP + 0.17, -0.2],
    },
    // Two cushions, for whoever gets here first.
    ...(
      [
        [-1.75, 0.55, '#0d5eaf'],
        [1.7, 0.75, '#ffd166'],
      ] as const
    ).map(([cx, cz, color]): Part => ({
      shape: new BoxGeometry(0.62, 0.16, 0.62),
      color,
      at: [cx, 0.12, cz],
      turn: [0, cx, 0],
    })),
  ]
}

/* --------------------------------- kites --------------------------------- */

/** Bows on every tail, and how far down it each one is from the last. */
const BOWS = 8
const APART = 0.42

/** How much of the way down to the hand it looks: enough to see it is a kite. */
const LEAN = 0.35

/** The other three sixths of a six-sided kite, a hair proud on both faces. */
function otherSixths(): BufferGeometry {
  const corner = (i: number) => {
    const a = (i / 6) * Math.PI * 2
    return [Math.cos(a), Math.sin(a)]
  }
  const points = [0.02, -0.02].flatMap((z) =>
    [0, 2, 4].flatMap((i) => [
      ...[0, 0, z],
      ...[...corner(i), z],
      ...[...corner(i + 1), z],
    ]),
  )
  const shape = new BufferGeometry()
  shape.setAttribute('position', new Float32BufferAttribute(points, 3))
  shape.computeVertexNormals()
  return shape
}

function Kites() {
  const sail = useRef<InstancedMesh>(null)
  const sixths = useRef<InstancedMesh>(null)
  const tail = useRef<InstancedMesh>(null)
  const string = useRef<InstancedMesh>(null)
  const at = useMemo(() => new Object3D(), [])
  const [whole, half] = useMemo(
    () => [new CircleGeometry(1, 6), otherSixths()],
    [],
  )

  useLayoutEffect(() => {
    const color = new Color()
    KITES.forEach(({ colors: [one, other] }, i) => {
      sail.current?.setColorAt(i, color.set(one))
      sixths.current?.setColorAt(i, color.set(other))
      for (let bow = 0; bow < BOWS; bow++) {
        tail.current?.setColorAt(
          i * BOWS + bow,
          color.set(bow % 2 ? other : one),
        )
      }
    })
    for (const mesh of [
      sail.current,
      sixths.current,
      tail.current,
      string.current,
    ]) {
      if (!mesh) continue
      // They are all over the sky, so there is no asking if they are in view.
      mesh.frustumCulled = false
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    }
  }, [])

  useFrame(({ clock }) => {
    const parts = [sail.current, sixths.current, tail.current, string.current]
    if (parts.some((mesh) => !mesh)) return
    const [sails, others, tails, strings] = parts as InstancedMesh[]
    const t = clock.elapsedTime

    KITES.forEach((kite, i) => {
      const { held } = kite
      const live = typeof held === 'string' ? ACTOR_POS.get(held) : null
      const from =
        typeof held === 'string' ? live && ([live.x, live.z] as const) : held
      const size = !from ? 0 : typeof held === 'string' ? 1.6 : 1.05
      const {
        hand,
        kite: [x, y, z],
      } = flown(kite, i, from ? [from[0], from[1]] : [0, 0], t)

      at.up.set(0, 1, 0)
      at.position.set(x, y, z)
      at.scale.setScalar(size)
      // It leans back on the wind with its face to whoever has the string,
      // and rocks from side to side.
      at.lookAt(hand[0], y - (y - hand[1]) * LEAN, hand[2])
      at.rotateZ(Math.sin(t * 1.4 + i * 2) * 0.16)
      at.updateMatrix()
      sails.setMatrixAt(i, at.matrix)
      others.setMatrixAt(i, at.matrix)

      for (let bow = 0; bow < BOWS; bow++) {
        const down = size + (bow + 0.6) * APART
        const sway = Math.sin(t * 2.6 - bow * 0.7 + i) * 0.07 * (bow + 1)
        at.position.set(x + sway + bow * 0.09, y - down, z - bow * 0.12)
        at.rotation.set(0.3, t * 0.6 + bow, sway)
        at.scale.set(size * 0.16, size * 0.07, size * 0.04)
        at.updateMatrix()
        tails.setMatrixAt(i * BOWS + bow, at.matrix)
      }

      at.position.set((hand[0] + x) / 2, (hand[1] + y) / 2, (hand[2] + z) / 2)
      at.scale.set(
        size && 1,
        size && 1,
        Math.hypot(x - hand[0], y - hand[1], z - hand[2]),
      )
      at.lookAt(x, y, z)
      at.updateMatrix()
      strings.setMatrixAt(i, at.matrix)
    })
    for (const mesh of [sails, others, tails, strings]) {
      mesh.instanceMatrix.needsUpdate = true
    }
  })

  return (
    <>
      {/* Paper with the sun behind it, which is as bright from below as from
          above. Lit like anything else, a kite is a black hexagon. */}
      <instancedMesh
        ref={sail}
        args={[whole, undefined, KITES.length]}
        castShadow
      >
        <meshBasicMaterial side={DoubleSide} />
      </instancedMesh>
      <instancedMesh ref={sixths} args={[half, undefined, KITES.length]}>
        <meshBasicMaterial side={DoubleSide} />
      </instancedMesh>
      <instancedMesh
        ref={tail}
        args={[undefined, undefined, KITES.length * BOWS]}
      >
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial flatShading roughness={0.9} />
      </instancedMesh>
      <instancedMesh ref={string} args={[undefined, undefined, KITES.length]}>
        <boxGeometry args={[0.022, 0.022, 1]} />
        <meshStandardMaterial color="#f4efe4" roughness={1} />
      </instancedMesh>
    </>
  )
}
