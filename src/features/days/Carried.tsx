import { useMemo } from 'react'
import { DoubleSide } from 'three'
import type { Keepsake } from '../../types'
import { Baked } from './Baked'
import { Flame } from './Flame'
import { flagTexture } from './flagCloth'
import { crown, posy } from './flowers'

/**
 * What somebody is carrying about on the day, built standing up out of the
 * fist: the grip it hangs in keeps it upright however the arm swings.
 */
export function Carried({ kind }: { kind: Keepsake }) {
  switch (kind) {
    case 'flag':
      return <PaperFlag />
    case 'egg':
      return (
        <mesh position={[0, 0.1, 0.02]} scale={[1, 1.3, 1]} castShadow>
          <icosahedronGeometry args={[0.13, 2]} />
          <meshStandardMaterial color="#c4202f" roughness={0.3} />
        </mesh>
      )
    case 'candle':
      return (
        <group>
          <mesh position={[0, 0.24, 0]} castShadow>
            <cylinderGeometry args={[0.035, 0.04, 0.62, 7]} />
            <meshStandardMaterial
              color="#fff6e0"
              emissive="#ffb35a"
              emissiveIntensity={0.25}
              flatShading
            />
          </mesh>
          <Flame position={[0, 0.66, 0]} size={1.2} />
        </group>
      )
    case 'pomegranate':
      return (
        <group position={[0, 0.13, 0.02]}>
          <mesh castShadow>
            <icosahedronGeometry args={[0.16, 1]} />
            <meshStandardMaterial
              color="#b8283a"
              flatShading
              roughness={0.55}
            />
          </mesh>
          {/* The little crown they all have on top. */}
          <mesh position={[0, 0.18, 0]}>
            <cylinderGeometry args={[0.065, 0.03, 0.09, 6, 1, true]} />
            <meshStandardMaterial
              color="#8f1f2e"
              side={DoubleSide}
              flatShading
            />
          </mesh>
        </group>
      )
    case 'posy':
      return <Baked geometry={posy()} />
  }
}

function PaperFlag() {
  const texture = useMemo(() => flagTexture(), [])
  return (
    <group>
      <mesh position={[0, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.018, 0.018, 0.86, 5]} />
        <meshStandardMaterial color="#d8b98a" roughness={1} />
      </mesh>
      <mesh position={[-0.29, 0.56, 0]} rotation={[0, Math.PI, 0]} castShadow>
        <planeGeometry args={[0.54, 0.36]} />
        <meshStandardMaterial map={texture} side={DoubleSide} roughness={0.9} />
      </mesh>
    </group>
  )
}

/** A cone with a pompom, a little to one side, for his birthday. */
export function PartyHat({ color }: { color: string }) {
  return (
    <group position={[0.05, 0.3, 0]} rotation={[0, 0, -0.16]}>
      <mesh position={[0, 0.24, 0]} castShadow>
        <coneGeometry args={[0.23, 0.5, 10]} />
        <meshStandardMaterial color={color} flatShading roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.13, 0]}>
        <cylinderGeometry args={[0.185, 0.215, 0.07, 10]} />
        <meshStandardMaterial color="#fffaf2" flatShading roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.51, 0]}>
        <icosahedronGeometry args={[0.075, 1]} />
        <meshStandardMaterial color="#fffaf2" flatShading roughness={1} />
      </mesh>
    </group>
  )
}

/** What everybody has on their head on the first of May. */
export function FlowerCrown() {
  return (
    <Baked
      geometry={crown()}
      position={[0, 0.27, 0]}
      rotation={[-0.1, 0, 0.05]}
      receiveShadow={false}
    />
  )
}
