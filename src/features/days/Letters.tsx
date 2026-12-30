import { groundHeight } from '../island/terrainLogic'
import { LEFT } from './dressing'

/**
 * ΟΧΙ or 1821, taller than anybody, on a white plinth with a wreath laid at
 * the foot of it.
 *
 * They are built rather than written, a few strokes to a letter, so they
 * have a front, a back and a shadow. ΟΧΙ needs no translating: the three
 * capitals are the same in either alphabet.
 */
type Glyph = 'O' | 'X' | 'I' | '1' | '8' | '2'

const BLUE = '#0d5eaf'
/** How far apart the letters stand, and how tall. */
const STEP: Record<string, number> = { OXI: 2, 1821: 1.45 }
const TALL = 2.4

export function Letters({ text, lit }: { text: 'OXI' | '1821'; lit: boolean }) {
  const [x, z] = LEFT.position
  const step = STEP[text]
  const paint = (
    <meshStandardMaterial
      color={BLUE}
      emissive={BLUE}
      emissiveIntensity={lit ? 0.45 : 0}
      flatShading
      roughness={0.7}
    />
  )
  return (
    <group position={[x, groundHeight(x, z), z]} rotation={[0, LEFT.facing, 0]}>
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[6.4, 0.4, 1.5]} />
        <meshStandardMaterial color="#f1ede2" flatShading roughness={1} />
      </mesh>
      <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
        <boxGeometry args={[5.9, 0.18, 1.1]} />
        <meshStandardMaterial color="#ffffff" flatShading roughness={1} />
      </mesh>
      {[...text].map((glyph, i) => (
        <group key={i} position={[(i - (text.length - 1) / 2) * step, 0.57, 0]}>
          <Strokes glyph={glyph as Glyph} paint={paint} />
        </group>
      ))}
      <Laurel />
    </group>
  )
}

function Strokes({ glyph, paint }: { glyph: Glyph; paint: React.ReactNode }) {
  const bar = (
    key: string,
    size: [number, number],
    at: [number, number],
    turn = 0,
  ) => (
    <mesh
      key={key}
      position={[at[0], at[1], 0]}
      rotation={[0, 0, turn]}
      castShadow
    >
      <boxGeometry args={[size[0], size[1], 0.46]} />
      {paint}
    </mesh>
  )
  switch (glyph) {
    case 'O':
      return (
        <mesh position={[0, TALL / 2, 0]} scale={[1, 1.32, 1.1]} castShadow>
          <torusGeometry args={[0.69, 0.215, 8, 22]} />
          {paint}
        </mesh>
      )
    case 'X':
      return [-1, 1].map((way) =>
        bar(`${way}`, [0.42, 2.62], [0, TALL / 2], way * 0.52),
      )
    case 'I':
      return bar('i', [0.44, TALL], [0, TALL / 2])
    case '1':
      return [
        bar('stem', [0.4, TALL], [0.1, TALL / 2]),
        bar('flag', [0.34, 0.78], [-0.2, TALL - 0.42], -0.85),
      ]
    case '8':
      return [0.62, 1.76].map((y) => (
        <mesh key={y} position={[0, y, 0]} scale={[1, 1, 1.2]} castShadow>
          <torusGeometry args={[0.42, 0.19, 8, 18]} />
          {paint}
        </mesh>
      ))
    case '2':
      return [
        <mesh
          key="top"
          position={[0, 1.76, 0]}
          rotation={[0, 0, -0.35]}
          scale={[1, 1, 1.2]}
          castShadow
        >
          <torusGeometry args={[0.42, 0.19, 8, 14, Math.PI + 0.35]} />
          {paint}
        </mesh>,
        bar('slope', [0.36, 1.62], [0.02, 0.94], -0.62),
        bar('foot', [1.24, 0.38], [0, 0.19]),
      ]
  }
}

/** Laid flat against the front of the plinth, with a ribbon in the colours. */
function Laurel() {
  return (
    <group position={[0, 0.62, 0.86]} rotation={[-0.3, 0, 0]}>
      {Array.from({ length: 18 }, (_, i) => {
        // Open at the top, the way the branches of a laurel wreath are.
        const a = Math.PI / 2 + 0.3 + (i / 17) * (Math.PI * 2 - 0.6)
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 0.5, Math.sin(a) * 0.5, (i % 2) * 0.05]}
            rotation={[0.3, 0, a + (i % 2 ? 0.5 : -0.5)]}
            scale={[0.6, 1.5, 0.5]}
            castShadow
          >
            <octahedronGeometry args={[0.19, 0]} />
            <meshStandardMaterial
              color={i % 3 ? '#4c7a3a' : '#668f45'}
              flatShading
              roughness={1}
            />
          </mesh>
        )
      })}
      {[
        ['#ffffff', -0.13, 0.22],
        [BLUE, 0.13, -0.22],
      ].map(([color, x, turn]) => (
        <mesh
          key={color}
          position={[x as number, -0.62, 0.05]}
          rotation={[0, 0, turn as number]}
        >
          <boxGeometry args={[0.16, 0.5, 0.03]} />
          <meshStandardMaterial color={color as string} roughness={0.9} />
        </mesh>
      ))}
    </group>
  )
}
