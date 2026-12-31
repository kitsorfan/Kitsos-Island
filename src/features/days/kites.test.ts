import { describe, expect, it } from 'vitest'
import { NPCS } from '../island/world'
import { KITES, flown } from './kites'

const onTheIsland = NPCS.filter((npc) => npc.area === 'island')

describe('the kites of Clean Monday', () => {
  it('belong to somebody who is out on the island by day', () => {
    for (const { held } of KITES) {
      if (typeof held !== 'string') continue
      const holder = onTheIsland.find((npc) => npc.id === held)
      expect(holder, held).toBeDefined()
      expect(holder!.shift, held).not.toBe('night')
    }
  })

  it('are one to a person', () => {
    const held = KITES.map((kite) => String(kite.held))
    expect(new Set(held).size).toBe(held.length)
  })

  it('stay up, over everybody’s head, whatever the wind does', () => {
    KITES.forEach((kite, seed) => {
      for (let t = 0; t < 120; t += 0.5) {
        const { hand, kite: up } = flown(kite, seed, [-10, 20], t)
        expect(up[1] - hand[1]).toBeGreaterThan(3.5)
        expect(Math.hypot(up[0] - hand[0], up[2] - hand[2])).toBeGreaterThan(2)
      }
    })
  })

  it('has Alex’s the highest of them, as Alex will tell you', () => {
    const highest = KITES.reduce((a, b) => (b.height > a.height ? b : a))
    expect(highest.held).toBe('robotkid')
  })
})
