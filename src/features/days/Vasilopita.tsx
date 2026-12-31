import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { CanvasTexture, DoubleSide, SRGBColorSpace } from 'three'
import type { Group } from 'three'
import { useGame } from '../../shared/state/store'
import { FeastTable } from './FeastTable'
import { SLICES, coinFound } from './pita'

const RADIUS = 1.3
const TALL = 0.36
/** The bottom of it, on the tray. */
const TRAY = 0.99
const ONE = (Math.PI * 2) / SLICES

/**
 * The vasilopita, with the year on it, going down a slice at a time.
 *
 * They come off in order from the side he walks up to, so what is left is
 * always one piece with two cut faces, however much of it has been eaten.
 */
export function Vasilopita({ year, lit }: { year: number; lit: boolean }) {
  const pita = useGame((s) => s.pita)
  const top = useMemo(() => icing(year), [year])
  useEffect(() => () => top.dispose(), [top])

  const from = pita.taken * ONE
  return (
    <FeastTable trim="#b8283a" glowing={lit}>
      <mesh position={[0, 0.96, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.46, 1.38, 0.06, 28]} />
        <meshStandardMaterial
          color="#b9743c"
          metalness={0.45}
          roughness={0.4}
        />
      </mesh>
      <group position={[0, TRAY + TALL / 2, 0]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry
            args={[
              RADIUS,
              RADIUS * 0.96,
              TALL,
              (SLICES - pita.taken) * 4,
              1,
              false,
              from,
              Math.PI * 2 - from,
            ]}
          />
          <meshStandardMaterial
            attach="material-0"
            color="#c98440"
            roughness={0.85}
          />
          <meshStandardMaterial
            attach="material-1"
            map={top}
            roughness={0.95}
          />
          <meshStandardMaterial attach="material-2" color="#a9682e" />
        </mesh>
        {pita.taken > 0 &&
          [from, 0].map((at) => (
            <group key={at} rotation={[0, at - Math.PI / 2, 0]}>
              <mesh position={[RADIUS / 2, 0, 0]}>
                <planeGeometry args={[RADIUS, TALL]} />
                <meshStandardMaterial
                  color="#f3cf86"
                  side={DoubleSide}
                  roughness={1}
                />
              </mesh>
            </group>
          ))}
      </group>
      {coinFound(pita) && <Coin />}
    </FeastTable>
  )
}

/** Held up over what is left of it, for everybody to see who got it. */
function Coin() {
  const coin = useRef<Group>(null)
  useFrame(({ clock }) => {
    if (!coin.current) return
    coin.current.rotation.y = clock.elapsedTime * 2.4
    coin.current.position.y = 2.15 + Math.sin(clock.elapsedTime * 1.8) * 0.08
  })
  return (
    <group ref={coin}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.34, 0.06, 22]} />
        <meshStandardMaterial
          color="#ffd24a"
          emissive="#b8801a"
          emissiveIntensity={0.55}
          metalness={0.6}
          roughness={0.3}
        />
      </mesh>
    </group>
  )
}

/** The top of it: baked brown, dusted, and the year in almonds. */
function icing(year: number): CanvasTexture {
  const size = 512
  const mid = size / 2
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = '#c98440'
    ctx.fillRect(0, 0, size, size)
    // Icing sugar, thick in the middle and gone before the edge.
    const dusting = ctx.createRadialGradient(mid, mid, 40, mid, mid, mid)
    dusting.addColorStop(0, '#fff8ea')
    dusting.addColorStop(0.72, '#f7e3bd')
    dusting.addColorStop(0.95, '#c98440')
    ctx.fillStyle = dusting
    ctx.fillRect(0, 0, size, size)

    /* The lid of a cylinder is mapped a quarter turn round from the way he
       stands to look at it, so everything on it is drawn a quarter turn back. */
    ctx.translate(mid, mid)
    ctx.rotate(-Math.PI / 2)

    // Where it has been marked for cutting.
    ctx.strokeStyle = 'rgba(150, 92, 40, 0.55)'
    ctx.lineWidth = 3
    for (let i = 0; i < SLICES; i++) {
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(Math.cos(i * ONE) * mid, Math.sin(i * ONE) * mid)
      ctx.stroke()
    }
    // An almond to the outside of every slice.
    ctx.fillStyle = '#8a5524'
    for (let i = 0; i < SLICES; i++) {
      ctx.save()
      ctx.rotate((i + 0.5) * ONE)
      ctx.beginPath()
      ctx.ellipse(mid * 0.84, 0, 20, 11, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }
    ctx.fillStyle = '#9c2430'
    ctx.font = 'bold 132px Georgia, "Times New Roman", serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(String(year), 0, -30)
  }
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  return texture
}
