'use client'

import { useState } from 'react'
import { cx } from '../cx.js'
import { ChevronLeftIcon, ChevronRightIcon } from '../icons.js'
import { useValue } from '../use-value.js'
import { Checkbox } from './checkbox.js'
import { IconButton } from './icon-button.js'

export interface TransferListProps {
  options: { value: string; label: string }[]
  /** Values on the chosen side. */
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  /** @default 'Available' */
  availableLabel?: string
  /** @default 'Chosen' */
  chosenLabel?: string
  className?: string
}

/** Moves items between two lists, so what is in and what is out are both in view. */
export function TransferList({ options, value, defaultValue = [], onValueChange, availableLabel = 'Available', chosenLabel = 'Chosen', className }: TransferListProps) {
  const [chosen, setChosen] = useValue(value, defaultValue, onValueChange)
  const [ticked, setTicked] = useState<string[]>([])
  const isIn = (item: string) => chosen.includes(item)
  const move = (add: boolean) => {
    const moving = ticked.filter((item) => isIn(item) !== add)
    setChosen(add ? [...chosen, ...moving] : chosen.filter((item) => !moving.includes(item)))
    setTicked(ticked.filter((item) => !moving.includes(item)))
  }
  const side = (label: string, inside: boolean) => {
    const items = options.filter((option) => isIn(option.value) === inside)
    return (
      <div role="group" aria-label={label} className="li-panel li-transfer-side">
        <p className="li-row"><span className="li-strong">{label}</span><span className="li-note li-end" role="status">{items.length}</span></p>
        {items.length ? items.map((option) => <Checkbox key={option.value} label={option.label} checked={ticked.includes(option.value)} onChange={(event) => setTicked(event.target.checked ? [...ticked, option.value] : ticked.filter((item) => item !== option.value))} />) : <p className="li-note">Nothing here</p>}
      </div>
    )
  }
  return (
    <div className={cx('li-transfer', className)}>
      {side(availableLabel, false)}
      <div className="li-transfer-buttons">
        <IconButton aria-label={`Move to ${chosenLabel}`} icon={<ChevronRightIcon />} disabled={!ticked.some((item) => !isIn(item))} onClick={() => move(true)} />
        <IconButton aria-label={`Move to ${availableLabel}`} icon={<ChevronLeftIcon />} disabled={!ticked.some(isIn)} onClick={() => move(false)} />
      </div>
      {side(chosenLabel, true)}
    </div>
  )
}
