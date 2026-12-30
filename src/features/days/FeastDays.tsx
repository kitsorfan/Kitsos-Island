import { useGame } from '../../shared/state/store'
import { Cake } from './Cake'
import { NATIONAL, isToday } from './days'
import { Easter } from './Easter'
import { Fireworks } from './Fireworks'
import { Letters } from './Letters'
import { Balloons, Bunting, LampFlags } from './Strung'

const PARTY = ['#ff5a4e', '#ffd166', '#5fd08a', '#63b8ff', '#ff8ad0']
const BLUE_AND_WHITE = ['#0d5eaf', '#ffffff']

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
  const birthday = isToday('birthday')
  const easter = isToday('easter')

  return (
    <group>
      {!party && birthday && <Bunting colors={PARTY} />}
      {birthday && (
        <>
          <Balloons colors={PARTY} />
          <Cake lit={!dark} />
        </>
      )}
      {NATIONAL && (
        <>
          {!party && <Bunting colors={BLUE_AND_WHITE} />}
          <LampFlags />
          <Letters
            text={isToday('ochi') ? 'OXI' : '1821'}
            lit={night && !dark}
          />
        </>
      )}
      {easter && <Easter night={night} dark={dark} />}
      {night && !dark && (birthday || easter) && <Fireworks />}
    </group>
  )
}
