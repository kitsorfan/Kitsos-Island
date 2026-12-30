import { useLayoutEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Object3D } from 'three'
import type { Group, InstancedMesh, MeshBasicMaterial } from 'three'
import { groundHeight } from '../island/terrainLogic'
import { CANDLES, EASTER_TABLE, EGGS, RIGHT } from './dressing'

/** The red they are dyed. Nobody in Greece paints them any other colour. */
const RED = '#c4202f'

/**
 * Easter Sunday: a spit over the coals, a table beside it with the eggs and
 * the bread on it, and more eggs in the grass under the lamp posts.
 */
export function Easter({ night, dark }: { night: boolean; dark: boolean }) {
  const [x, z] = RIGHT.position
  return (
    <>
      <group
        position={[x, groundHeight(x, z), z]}
        rotation={[0, RIGHT.facing, 0]}
      >
        <Spit />
        <Table />
      </group>
      <Eggs />
      {night && !dark && <RimCandles />}
    </>
  )
}

/** How many puffs of smoke are in the air over it at once. */
const PUFFS = 6

function Spit() {
  const roast = useRef<Group>(null)
  const smoke = useRef<Group>(null)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (roast.current) roast.current.rotation.x = t * 0.9
    smoke.current?.children.forEach((puff, i) => {
      const age = (t * 0.22 + i / PUFFS) % 1
      puff.position.set(
        Math.sin(i * 2.4) * 0.7 + age * 0.9,
        1.5 + age * 3.2,
        Math.cos(i * 1.9) * 0.2,
      )
      puff.scale.setScalar(0.25 + age * 0.75)
      const material = (puff as unknown as { material: MeshBasicMaterial })
        .material
      material.opacity = Math.sin(age * Math.PI) * 0.2
    })
  })

  return (
    <group>
      {/* The pit: a trough of coals on two trestles' worth of stones. */}
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.5, 0.4, 1.1]} />
        <meshStandardMaterial color="#8f8a80" flatShading roughness={1} />
      </mesh>
      <mesh position={[0, 0.41, 0]}>
        <boxGeometry args={[3.2, 0.04, 0.82]} />
        <meshStandardMaterial color="#2a2422" roughness={1} />
      </mesh>
      {Array.from({ length: 22 }, (_, i) => (
        <mesh
          key={i}
          position={[
            -1.45 + ((i * 0.618) % 1) * 2.9,
            0.45,
            -0.32 + ((i * 0.367) % 1) * 0.64,
          ]}
          rotation={[i, i * 2, 0]}
        >
          <icosahedronGeometry args={[0.1, 0]} />
          <meshStandardMaterial
            color={i % 3 ? '#3a2a24' : '#7a2a14'}
            emissive={i % 3 ? '#a02c0a' : '#ff6a1e'}
            emissiveIntensity={0.9}
            flatShading
          />
        </mesh>
      ))}

      {/* A forked post at each end, and the rod across them. */}
      {[-1.85, 1.85].map((px) => (
        <group key={px} position={[px, 0, 0]}>
          <mesh position={[0, 0.62, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.08, 1.24, 6]} />
            <meshStandardMaterial color="#4a4542" flatShading roughness={0.8} />
          </mesh>
          {[-1, 1].map((side) => (
            <mesh
              key={side}
              position={[0, 1.32, side * 0.1]}
              rotation={[side * 0.6, 0, 0]}
            >
              <cylinderGeometry args={[0.035, 0.045, 0.3, 5]} />
              <meshStandardMaterial color="#4a4542" flatShading />
            </mesh>
          ))}
        </group>
      ))}
      <group ref={roast} position={[0, 1.24, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 4.6, 7]} />
          <meshStandardMaterial
            color="#b9b4ac"
            metalness={0.5}
            roughness={0.45}
          />
        </mesh>
        {/* The crank, on whoever's turn it is. */}
        <mesh position={[2.3, 0.16, 0]}>
          <boxGeometry args={[0.06, 0.38, 0.06]} />
          <meshStandardMaterial color="#b9b4ac" metalness={0.5} />
        </mesh>
        <mesh position={[2.44, 0.33, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.055, 0.055, 0.3, 7]} />
          <meshStandardMaterial color="#6b4526" flatShading />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <capsuleGeometry args={[0.36, 1.9, 4, 9]} />
          <meshStandardMaterial color="#a5622c" flatShading roughness={0.65} />
        </mesh>
        <mesh position={[0.55, 0.03, 0]} scale={[1.25, 1, 1.02]} castShadow>
          <icosahedronGeometry args={[0.46, 1]} />
          <meshStandardMaterial color="#b06a30" flatShading roughness={0.65} />
        </mesh>
        {/* Tied on with string, every hand's breadth. */}
        {[-1, -0.6, -0.2, 0.2, 1].map((at) => (
          <mesh key={at} position={[at, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.375, 0.02, 4, 14]} />
            <meshStandardMaterial color="#e8d9b8" roughness={1} />
          </mesh>
        ))}
      </group>

      <group ref={smoke}>
        {Array.from({ length: PUFFS }, (_, i) => (
          <mesh key={i}>
            <icosahedronGeometry args={[0.6, 1]} />
            <meshBasicMaterial
              color="#d9d6d0"
              transparent
              opacity={0}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}

/** The table: a bowl of red eggs, and the plaited bread with one baked in. */
function Table() {
  return (
    <group position={[EASTER_TABLE[0], 0, EASTER_TABLE[1]]}>
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.84, 1.1]} />
        <meshStandardMaterial color="#fbf7ee" flatShading roughness={1} />
      </mesh>
      <mesh position={[0, 0.85, 0]}>
        <boxGeometry args={[1.56, 0.04, 0.42]} />
        <meshStandardMaterial color={RED} roughness={0.95} />
      </mesh>
      <mesh position={[-0.36, 0.96, 0]} castShadow>
        <cylinderGeometry args={[0.36, 0.22, 0.2, 14]} />
        <meshStandardMaterial color="#5a86b8" flatShading roughness={0.7} />
      </mesh>
      {[
        [0, 1.06, 0],
        [0.17, 1.06, 0.08],
        [-0.16, 1.06, 0.1],
        [0.04, 1.06, -0.18],
        [-0.14, 1.06, -0.12],
        [0.02, 1.2, 0.02],
      ].map(([ex, ey, ez], i) => (
        <mesh key={i} position={[ex - 0.36, ey, ez]} scale={[1, 1.28, 1]}>
          <icosahedronGeometry args={[0.1, 2]} />
          <meshStandardMaterial color={RED} roughness={0.3} />
        </mesh>
      ))}
      <group position={[0.36, 0.93, 0]} rotation={[0, 0.4, 0]}>
        {[-0.32, -0.16, 0, 0.16, 0.32].map((bz, i) => (
          <mesh
            key={bz}
            position={[i % 2 ? 0.07 : -0.07, 0.05, bz]}
            rotation={[0, i % 2 ? 0.7 : -0.7, 0]}
            scale={[1.5, 0.85, 0.9]}
            castShadow
          >
            <icosahedronGeometry args={[0.15, 1]} />
            <meshStandardMaterial color="#b8702c" flatShading roughness={0.5} />
          </mesh>
        ))}
        <mesh position={[0, 0.17, 0.06]} scale={[1, 0.85, 1.2]}>
          <icosahedronGeometry args={[0.09, 2]} />
          <meshStandardMaterial color={RED} roughness={0.3} />
        </mesh>
      </group>
    </group>
  )
}

function Eggs() {
  const mesh = useRef<InstancedMesh>(null)
  useLayoutEffect(() => {
    if (!mesh.current) return
    const at = new Object3D()
    EGGS.forEach(({ position, tilt, size }, i) => {
      at.position.set(...position)
      at.rotation.set(tilt, 0, tilt)
      at.scale.set(size, size * 1.3, size)
      at.updateMatrix()
      mesh.current!.setMatrixAt(i, at.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
    mesh.current.computeBoundingSphere()
  }, [])
  return (
    <instancedMesh
      ref={mesh}
      args={[undefined, undefined, EGGS.length]}
      castShadow
    >
      <icosahedronGeometry args={[1, 2]} />
      <meshStandardMaterial color={RED} roughness={0.3} />
    </instancedMesh>
  )
}

/** After dark, a candle every couple of steps round the square. */
function RimCandles() {
  const wax = useRef<InstancedMesh>(null)
  const flames = useRef<InstancedMesh>(null)

  useLayoutEffect(() => {
    const at = new Object3D()
    CANDLES.forEach(([x, y, z], i) => {
      at.position.set(x, y + 0.24, z)
      at.scale.set(1, 1, 1)
      at.updateMatrix()
      wax.current?.setMatrixAt(i, at.matrix)
      at.position.y = y + 0.62
      at.updateMatrix()
      flames.current?.setMatrixAt(i, at.matrix)
    })
    for (const mesh of [wax.current, flames.current]) {
      if (!mesh) continue
      mesh.instanceMatrix.needsUpdate = true
      mesh.computeBoundingSphere()
    }
  }, [])

  useFrame(({ clock }) => {
    const material = flames.current?.material as MeshBasicMaterial | undefined
    material?.color.setRGB(
      1,
      0.72 + Math.sin(clock.elapsedTime * 7) * 0.05,
      0.3,
    )
  })

  return (
    <>
      <instancedMesh ref={wax} args={[undefined, undefined, CANDLES.length]}>
        <cylinderGeometry args={[0.08, 0.09, 0.48, 7]} />
        <meshStandardMaterial
          color="#fff6e0"
          emissive="#ffb35a"
          emissiveIntensity={0.35}
          flatShading
        />
      </instancedMesh>
      <instancedMesh ref={flames} args={[undefined, undefined, CANDLES.length]}>
        <coneGeometry args={[0.075, 0.28, 7]} />
        <meshBasicMaterial color="#ffb84d" />
      </instancedMesh>
    </>
  )
}
