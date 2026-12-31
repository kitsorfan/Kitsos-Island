/**
 * The New Year's cake, and the coin baked into one slice of it.
 *
 * It is cut the way it is cut at home. The first slices belong to people who
 * will not be eating them: Christ, the house, and whoever turns up late. Any
 * of the others is anybody's, and one of those has the coin.
 */

/** How many it is cut into, and how many of those are nobody's to take. */
export const SLICES = 12
export const SPOKEN_FOR = 3
export const ANYBODYS = SLICES - SPOKEN_FOR

export interface Pita {
  /** How many he has had. */
  taken: number
  /** Which one it is in, counting from nought in the order he takes them. */
  coin: number
}

/** A new one, with the coin somewhere in it. */
export const bakePita = (dice = Math.random()): Pita => ({
  taken: 0,
  coin: Math.min(ANYBODYS - 1, Math.floor(dice * ANYBODYS)),
})

export const coinFound = ({ taken, coin }: Pita) => taken > coin

const FIRST =
  'The first three slices are spoken for: one for Christ, one for the house, and one for whoever turns up late. The coin could be in any of the others.'

const NOTHING = [
  'You take a slice. Orange, almonds, a cloud of icing sugar, and no coin.',
  'Another slice. Delicious, and still no coin.',
  'Somebody is watching you now. There is no coin in this one either.',
]

export interface Cut {
  pita: Pita
  /** Whether this was the slice. */
  found: boolean
  /** What there is to say about it. {left} is how many there still are. */
  lines: string[]
  left: number
}

/** Takes the next slice, unless he has the coin and has no business to. */
export function cutSlice(pita: Pita): Cut {
  if (coinFound(pita)) {
    return {
      pita,
      found: false,
      left: ANYBODYS - pita.taken,
      lines: [
        'The coin is already in your pocket. Leave some for everybody else.',
      ],
    }
  }
  const after = { ...pita, taken: pita.taken + 1 }
  const left = ANYBODYS - after.taken
  const found = coinFound(after)
  return {
    pita: after,
    found,
    left,
    lines: [
      ...(pita.taken === 0 ? [FIRST] : []),
      ...(found
        ? [
            'Your teeth find it first. It is the coin!',
            'Good luck for the whole of the year, then. That is how it works, and nobody on this island is going to argue with it.',
          ]
        : [
            NOTHING[pita.taken % NOTHING.length],
            left === 1
              ? 'There is one slice left. It can only be in there.'
              : 'There are {left} slices left.',
          ]),
    ],
  }
}
