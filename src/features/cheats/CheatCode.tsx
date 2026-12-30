import { useState } from 'react'
import * as sfx from '../../shared/engine/audio'
import { useT } from '../../shared/i18n/useT'
import { askedDate } from '../days/today'
import { DatePicker } from './DatePicker'
import { opensCalendar } from './cheats'

/**
 * The place in the settings where a word can be tried.
 *
 * It is a box to type in rather than an ear on the keyboard, because every
 * letter of the keyboard already does something here, and because a phone
 * brings out no keyboard at all until there is a box to type in.
 *
 * It does not say what the words are. That is what makes it a cheat.
 */
export function CheatCode() {
  const t = useT()
  const [typed, setTyped] = useState('')
  const [wrong, setWrong] = useState(false)
  // On an island that is already on another day the calendar is out from the
  // start, so the way back is never behind a word somebody has to remember.
  const [out, setOut] = useState(() => askedDate() !== null)
  const [arrived, setArrived] = useState(false)

  return (
    <div className="settings-card__cheats">
      <h4>{t('Cheats')}</h4>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          if (!typed.trim()) return
          sfx.cancel()
          setWrong(true)
        }}
      >
        <input
          className="cheats__word"
          type="text"
          value={typed}
          maxLength={40}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          placeholder={t('Say the magic word…')}
          aria-label={t('Cheat code')}
          onChange={(event) => {
            setWrong(false)
            if (!opensCalendar(event.target.value)) {
              setTyped(event.target.value)
              return
            }
            // Taken the moment it is finished, with nothing to press.
            sfx.confirm()
            setTyped('')
            setOut(true)
            setArrived(true)
          }}
        />
      </form>
      <p className="cheats__answer" aria-live="polite">
        {wrong && t('Nothing happens.')}
      </p>
      {out && <DatePicker arrived={arrived} />}
    </div>
  )
}
