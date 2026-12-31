import { useGame } from '../../shared/state/store'
import type { SpecialDay } from '../../types'
import { Cake } from './Cake'
import { CleanMonday } from './CleanMonday'
import { NATIONAL, TODAY, islandAge, isToday } from './days'
import { Easter } from './Easter'
import { Fireworks } from './Fireworks'
import { IslandCake } from './IslandCake'
import { Letters } from './Letters'
import { MayDay } from './MayDay'
import { Panigiri } from './Panigiri'
import { Balloons, Bunting, LampFlags } from './Strung'
import { today } from './today'
import { Vasilopita } from './Vasilopita'

const PARTY = ['#ff5a4e', '#ffd166', '#5fd08a', '#63b8ff', '#ff8ad0']
const BLUE_AND_WHITE = ['#0d5eaf', '#ffffff']
/** The sea, the sand, the grass, and the red of the lighthouse. */
const ISLAND = ['#4aa9d8', '#f2ddb0', '#5fa23c', '#e0574a']

/** The days with bunting between the lamps, and what colours it is in. */
const BUNTING: Partial<Record<SpecialDay, string[]>> = {
  birthday: PARTY,
  independence: BLUE_AND_WHITE,
  ochi: BLUE_AND_WHITE,
  anniversary: ISLAND,
}
const STRUNG = TODAY.map((day) => BUNTING[day]).find(Boolean)

/** And the nights with something going off over the sea. */
const LOUD: SpecialDay[] = ['newyear', 'birthday', 'easter', 'anniversary']
const FIREWORKS = LOUD.some(isToday)

/**
 * Whatever today has put up on the island, and on most days that is nothing.
 * More than one can be true at once: his birthday can fall on Easter Sunday.
 */
export function FeastDays() {
  const night = useGame((s) => s.night)
  // Hide and seek is played with every light on the island out.
  const dark = useGame((s) => s.hide !== null)
  // The party strings its own lights where the bunting goes.
  const party = useGame((s) => s.party)

  return (
    <group>
      {!party && STRUNG && <Bunting colors={STRUNG} />}
      {isToday('newyear') && (
        <Vasilopita year={today().getFullYear()} lit={night && !dark} />
      )}
      {isToday('cleanmonday') && <CleanMonday night={night} />}
      {isToday('birthday') && (
        <>
          <Balloons colors={PARTY} />
          <Cake lit={!dark} night={night} />
        </>
      )}
      {NATIONAL && (
        <>
          <LampFlags />
          <Letters
            text={isToday('ochi') ? 'OXI' : '1821'}
            lit={night && !dark}
          />
        </>
      )}
      {isToday('easter') && <Easter night={night} dark={dark} />}
      {isToday('mayday') && <MayDay />}
      {isToday('panigiri') && (
        <Panigiri night={night} dark={dark} party={party} />
      )}
      {isToday('anniversary') && (
        <>
          <Balloons colors={ISLAND} />
          <IslandCake age={islandAge(today())} lit={!dark} night={night} />
        </>
      )}
      {FIREWORKS && night && !dark && <Fireworks />}
    </group>
  )
}
