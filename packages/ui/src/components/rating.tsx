'use client'

import { useId, useState } from 'react'
import { cx } from '../cx.js'
import { StarIcon } from '../icons.js'
import { useValue } from '../use-value.js'

export interface RatingProps {
  /** What is being rated: "Rate this answer". */
  label: string
  value?: number
  /** @default 0 */
  defaultValue?: number
  onValueChange?: (value: number) => void
  /** @default 5 */
  max?: number
  /** Shows an average instead of asking for one. Halves are drawn. */
  readOnly?: boolean
  /** Words after the stars: "4.6 from 212 reviews". */
  text?: string
  className?: string
}

/** Stars to give a rating or show an average. */
export function Rating({ label, value, defaultValue = 0, onValueChange, max = 5, readOnly = false, text, className }: RatingProps) {
  const name = useId()
  const [score, setScore] = useValue(value, defaultValue, onValueChange)
  const [over, setOver] = useState(0)
  const stars = Array.from({ length: max }, (_, index) => index + 1)
  if (readOnly) {
    return (
      <div className={cx('li-rating', className)}>
        <span role="img" aria-label={`${label}: ${score} out of ${max}`} className="li-rating-stars">
          {stars.map((star) => <span key={star} className="li-rating-star"><StarIcon size={18} /><span style={{ width: `${Math.max(0, Math.min(1, score - star + 1)) * 100}%` }}><StarIcon size={18} /></span></span>)}
        </span>
        {text ? <span className="li-note">{text}</span> : null}
      </div>
    )
  }
  return (
    <fieldset className={cx('li-rating', className)} onMouseLeave={() => setOver(0)}>
      <legend className="li-field-label">{label}</legend>
      <span className="li-rating-stars">
        {stars.map((star) => <label key={star} className="li-rating-star" data-on={star <= (over || score) || undefined} onMouseEnter={() => setOver(star)}><input type="radio" className="li-visually-hidden" name={name} checked={score === star} onChange={() => setScore(star)} aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`} /><StarIcon size={24} /></label>)}
      </span>
      {text ? <span className="li-note">{text}</span> : null}
    </fieldset>
  )
}
