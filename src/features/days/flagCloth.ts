import { CanvasTexture, SRGBColorSpace } from 'three'

/** The blue the island's other flags are, in features/interior. */
const BLUE = '#0d5eaf'

let cloth: CanvasTexture | null = null

/**
 * The Greek flag as a picture, for where there are thirty of them.
 *
 * The one on the university's pole is built out of a dozen boxes, which is
 * right for one flag. Off every lamp post it would be four hundred draw
 * calls, so those share this: drawn once, on nine stripes of two by twenty
 * seven, and seen from behind the right way round with the cross at the pole.
 */
export function flagTexture(): CanvasTexture {
  if (cloth) return cloth
  const unit = 12
  const canvas = document.createElement('canvas')
  canvas.width = 27 * unit
  canvas.height = 18 * unit
  const ctx = canvas.getContext('2d')
  if (ctx) {
    const paint = (color: string, ...box: [number, number, number, number]) => {
      ctx.fillStyle = color
      ctx.fillRect(...(box.map((n) => n * unit) as typeof box))
    }
    paint(BLUE, 0, 0, 27, 18)
    for (const row of [1, 3, 5, 7]) paint('#ffffff', 0, row * 2, 27, 2)
    paint(BLUE, 0, 0, 10, 10)
    paint('#ffffff', 4, 0, 2, 10)
    paint('#ffffff', 0, 4, 10, 2)
  }
  cloth = new CanvasTexture(canvas)
  cloth.colorSpace = SRGBColorSpace
  cloth.anisotropy = 4
  return cloth
}
