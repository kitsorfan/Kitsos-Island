import { describe, expect, it } from 'vitest'
import { EL } from '../../shared/i18n/el'
import { ANYBODYS, bakePita, coinFound, cutSlice } from './pita'
import type { Pita } from './pita'

/** Eats until the coin turns up, and says how many slices that took. */
function eat(pita: Pita): number {
  for (let slices = 1; slices <= ANYBODYS; slices++) {
    const cut = cutSlice(pita)
    if (cut.found) return slices
    pita = cut.pita
  }
  return Infinity
}

describe('the vasilopita', () => {
  it('always has the coin, in any of the slices that are anybody’s', () => {
    const found = Array.from({ length: ANYBODYS }, (_, i) =>
      eat(bakePita((i + 0.5) / ANYBODYS)),
    )
    expect(found).toEqual(Array.from({ length: ANYBODYS }, (_, i) => i + 1))
    // And the two ends of the dice are slices like the others.
    expect(eat(bakePita(0))).toBe(1)
    expect(eat(bakePita(1))).toBe(ANYBODYS)
  })

  it('counts down what is left, and says so before the last one', () => {
    let pita = bakePita(1)
    for (let left = ANYBODYS - 1; left > 0; left--) {
      const cut = cutSlice(pita)
      expect(cut.left).toBe(left)
      expect(cut.lines.at(-1)).toMatch(left === 1 ? /one slice left/ : /{left}/)
      pita = cut.pita
    }
    expect(cutSlice(pita).found).toBe(true)
  })

  it('explains whose the first three are once, and only once', () => {
    const first = cutSlice(bakePita(1))
    expect(first.lines).toHaveLength(3)
    expect(cutSlice(first.pita).lines).not.toContain(first.lines[0])
    // Even when the very first slice is the lucky one.
    expect(cutSlice(bakePita(0)).lines[0]).toBe(first.lines[0])
  })

  it('has nothing more for whoever has the coin', () => {
    const { pita } = cutSlice(bakePita(0))
    expect(coinFound(pita)).toBe(true)
    const again = cutSlice(pita)
    expect(again.pita).toBe(pita)
    expect(again.found).toBe(false)
    expect(again.lines).toHaveLength(1)
  })

  it('is cut in Greek as well', () => {
    for (let coin = 0; coin < ANYBODYS; coin++) {
      let pita: Pita = { taken: 0, coin }
      for (let i = 0; i <= ANYBODYS; i++) {
        const cut = cutSlice(pita)
        for (const line of cut.lines) expect(EL[line], line).toBeTruthy()
        pita = cut.pita
      }
    }
  })
})
