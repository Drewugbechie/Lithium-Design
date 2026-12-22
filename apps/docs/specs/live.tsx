'use client'

/* Spec drawings that need a callback to show a part, such as a remove button or a formatted value. */
import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { FileUpload, InputChip, Slider, type FileUploadProps, type InputChipProps, type SliderProps } from '@lithium/ui'

const noop = () => {}
const formats = {
  followers: (n: number) => (n >= 100 ? '100K+' : n === 0 ? '0' : `${n}K`),
  percent: (n: number) => `${n}%`,
}

export function RemovableChip(props: Omit<InputChipProps, 'onRemove'>) {
  return <InputChip {...props} onRemove={noop} />
}

export function FormattedSlider({ format, ...props }: Omit<SliderProps, 'formatValue'> & { format: keyof typeof formats }) {
  return <Slider {...props} formatValue={formats[format]} />
}

/** Points at the first button inside, so a tooltip shows without hovering; for the Tooltip variants. */
export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    ref.current?.querySelector('button')?.dispatchEvent(new PointerEvent('pointerover', { bubbles: true }))
  }, [])
  return <span ref={ref} style={{ display: 'inline-flex' }}>{children}</span>
}

/** A File upload showing a fixed list of files. */
export function StaticUpload(props: Omit<FileUploadProps, 'onAdd' | 'onRemove' | 'onCancel'>) {
  return <FileUpload {...props} onAdd={noop} onRemove={noop} onCancel={noop} />
}
