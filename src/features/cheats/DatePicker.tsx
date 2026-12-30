import { useEffect, useRef, useState } from 'react'
import * as sfx from '../../shared/engine/audio'
import { useTranslate } from '../../shared/i18n'
import { useGame } from '../../shared/state/store'
import { MONTH_NAMES, MONTH_SHORT } from '../calendar/calendar'
import { addressOn, askedDate, today } from '../days/today'
import {
  blanksBefore,
  celebrationsIn,
  celebrationsOn,
  monthLength,
  noon,
  turnedTo,
} from './cheats'

/**
 * The calendar a cheat brings out: a real one, with years and weekdays,
 * because Easter is a different Sunday every spring.
 *
 * The days the island dresses for are marked on it, and each has a button of
 * its own, so finding the next Easter is one press rather than a search.
 *
 * Going to a day opens the page again on it. The ground is another colour in
 * the snow and there is a cake where he could walk, and all of that is laid
 * out once, as the island is built. So the two ways out are plain links.
 */
export function DatePicker({ arrived }: { arrived: boolean }) {
  const locale = useGame((s) => s.locale)
  const t = useTranslate(locale)
  const [picked, setPicked] = useState(today)
  const card = useRef<HTMLDivElement>(null)

  // Below the fold of a scrolling card, and under a phone's own keyboard:
  // moving there scrolls it into sight and puts that keyboard away.
  useEffect(() => {
    if (arrived) card.current?.focus()
  }, [arrived])

  const year = picked.getFullYear()
  const month = picked.getMonth()
  const day = picked.getDate()
  const language = locale === 'el' ? 'el-GR' : 'en-GB'
  const names = celebrationsOn(picked)

  const pick = (date: Date) => {
    sfx.confirm()
    setPicked(date)
  }

  return (
    <div
      className="cheats__calendar"
      ref={card}
      tabIndex={-1}
      role="group"
      aria-label={t('The calendar')}
    >
      <div className="cheats__year">
        <button
          className="chip"
          aria-label={t('Previous year')}
          onClick={() => pick(turnedTo(year - 1, month, day))}
        >
          ‹
        </button>
        <strong>{year}</strong>
        <button
          className="chip"
          aria-label={t('Next year')}
          onClick={() => pick(turnedTo(year + 1, month, day))}
        >
          ›
        </button>
      </div>

      <div className="wallcal__months" role="group" aria-label={t('Month')}>
        {MONTH_SHORT.map((short, i) => (
          <button
            key={short}
            className={`chip${month === i ? ' chip--on' : ''}`}
            aria-pressed={month === i}
            aria-label={t(MONTH_NAMES[i])}
            onClick={() => pick(turnedTo(year, i, day))}
          >
            {t(short)}
          </button>
        ))}
      </div>

      <div className="wallcal__days" role="group" aria-label={t('Day')}>
        {/* 1 January 2024 was a Monday, and a week is a week in any year. */}
        {Array.from({ length: 7 }, (_, i) => noon(2024, 0, i + 1)).map((d) => (
          <span key={d.getDate()} className="cheats__weekday" aria-hidden>
            {d.toLocaleDateString(language, { weekday: 'narrow' })}
          </span>
        ))}
        {Array.from({ length: monthLength(year, month) }, (_, i) => {
          const date = noon(year, month, i + 1)
          const on = day === i + 1
          const marked = celebrationsOn(date).length > 0
          return (
            <button
              key={i}
              className={`wallcal__day${marked ? ' wallcal__day--marked' : ''}${on ? ' wallcal__day--on' : ''}`}
              style={
                i === 0
                  ? { gridColumnStart: blanksBefore(year, month) + 1 }
                  : undefined
              }
              aria-pressed={on}
              onClick={() => pick(date)}
            >
              {i + 1}
            </button>
          )
        })}
      </div>

      <div
        className="cheats__shortcuts"
        role="group"
        aria-label={t('What the island celebrates')}
      >
        {celebrationsIn(year).map(({ name, icon, date }) => (
          <button
            key={name}
            className="chip"
            aria-label={t(name)}
            title={t(name)}
            onClick={() => pick(date)}
          >
            {icon} {date.getDate()} {t(MONTH_SHORT[date.getMonth()])}
          </button>
        ))}
      </div>

      <p className="cheats__read" aria-live="polite">
        <strong>
          {picked.toLocaleDateString(language, {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </strong>
        {names.length ? names.map(t).join(' · ') : t('A day like any other')}
      </p>

      <div className="setting__choices">
        <a className="chip chip--on" href={addressOn(picked)}>
          {t('Go to this day')}
        </a>
        {askedDate() && (
          <a className="chip" href={addressOn(null)}>
            {t('Back to today')}
          </a>
        )}
      </div>
      <p className="settings-card__hint">
        {t(
          'The island opens again on the day you choose. What you have found is kept.',
        )}
      </p>
    </div>
  )
}
