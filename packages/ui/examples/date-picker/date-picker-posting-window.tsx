'use client'

import { DatePicker } from '@lithium/ui'

const today = new Date()
const day = (offset: number) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset)

/** Posting window with presets */
export default function DatePickerPostingWindowExample() {
  return (
    <div style={{ display: 'grid', gap: '1.25rem', maxWidth: '22rem', paddingBottom: '22rem' }}>
      <DatePicker
        label="Posting window"
        defaultValue={{ start: day(3), end: day(16) }}
        minDate={today}
        presets={[
          { label: 'Next 7 days', value: { start: day(0), end: day(6) } },
          { label: 'Next 14 days', value: { start: day(0), end: day(13) } },
          { label: 'Next 30 days', value: { start: day(0), end: day(29) } },
        ]}
      />
      <DatePicker label="Launch date" mode="single" minDate={today} />
    </div>
  )
}
