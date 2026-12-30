/**
 * @vitest-environment jsdom
 */
import { act, render, screen } from '@testing-library/react'
import { fireEvent } from '@testing-library/dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { CheatCode } from './CheatCode'
import { useGame } from '../../shared/state/store'

/**
 * Typing a word into the settings and getting a calendar for it.
 *
 * Going to a day is a link, so where it goes is all there is to check here:
 * what the island does when it is opened there is the business of
 * features/days and features/christmas.
 */

const PRISTINE = useGame.getState()

beforeEach(() => {
  useGame.setState(PRISTINE, true)
  history.replaceState(null, '', '/')
})

const box = () => screen.getByRole('textbox', { name: 'Cheat code' })
const type = (value: string) => fireEvent.change(box(), { target: { value } })
const calendar = () => screen.queryByRole('group', { name: 'The calendar' })
const press = (name: string | RegExp) =>
  act(() => screen.getByRole('button', { name }).click())
const link = (name: string) => screen.getByRole('link', { name })

describe('the box for a magic word', () => {
  it('keeps quiet about the calendar until the word is finished', () => {
    render(<CheatCode />)
    type('calenda')
    expect(calendar()).toBeNull()
    type('calendar')
    expect(calendar()).toBeInTheDocument()
  })

  it('moves to the calendar, so it is in sight when it comes out', () => {
    render(<CheatCode />)
    type('calendar')
    expect(calendar()).toHaveFocus()
  })

  it('says so when a word does nothing, and stops once it is changed', () => {
    render(<CheatCode />)
    type('unicorns')
    expect(screen.queryByText('Nothing happens.')).toBeNull()
    fireEvent.submit(box())
    expect(screen.getByText('Nothing happens.')).toBeInTheDocument()
    type('unicorn')
    expect(screen.queryByText('Nothing happens.')).toBeNull()
  })
})

describe('the calendar', () => {
  /* Opened on a day of its own, so none of these depend on when they run. */
  const openOn = (date: string) => {
    history.replaceState(null, '', `/?date=${date}`)
    render(<CheatCode />)
  }

  it('goes to the day that is picked', () => {
    openOn('2027-07-14')
    press('Next year')
    press('October')
    press('28')
    expect(screen.getByText(/^Saturday,? 28 October 2028$/)).toBeInTheDocument()
    expect(screen.getByText('Ochi Day')).toBeInTheDocument()
    expect(link('Go to this day')).toHaveAttribute(
      'href',
      `${location.origin}/?date=2028-10-28`,
    )
  })

  it('goes straight to Easter, whichever Sunday it is that year', () => {
    openOn('2027-07-14')
    press('Greek Easter')
    expect(link('Go to this day')).toHaveAttribute(
      'href',
      expect.stringContaining('date=2027-05-02'),
    )
    press('Next year')
    press('Greek Easter')
    expect(link('Go to this day')).toHaveAttribute(
      'href',
      expect.stringContaining('date=2028-04-16'),
    )
  })

  it('is out already on another day, with the way back beside it', () => {
    openOn('2027-05-02')
    expect(calendar()).toBeInTheDocument()
    expect(link('Back to today')).toHaveAttribute('href', `${location.origin}/`)
  })

  it('does not offer the way back to somebody who never left', () => {
    render(<CheatCode />)
    type('calendar')
    expect(screen.queryByRole('link', { name: 'Back to today' })).toBeNull()
  })
})
