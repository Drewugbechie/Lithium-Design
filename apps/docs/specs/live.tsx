'use client'

/* Spec drawings that need a callback to show a part, such as a remove button or a formatted value. */
import { useLayoutEffect, useRef, type ReactNode } from 'react'
import {
  AgentQuestion, ArtifactPanel, FileUpload, InputChip, PasswordField, Slider, Tour,
  type AgentQuestionProps, type ArtifactPanelProps, type PasswordFieldProps, type TourProps, type FileUploadProps, type InputChipProps, type SliderProps,
} from '@lithium-design/ui'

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

export function AskingAgent(props: Omit<AgentQuestionProps, 'onAnswer' | 'onSkip'>) {
  return <AgentQuestion {...props} onAnswer={noop} onSkip={noop} />
}

export function ClosableArtifact(props: Omit<ArtifactPanelProps, 'onClose'>) {
  return <ArtifactPanel {...props} onClose={noop} />
}

export function StaticTour(props: Omit<TourProps, 'onClose' | 'onStepChange'>) {
  return <Tour {...props} onClose={noop} onStepChange={noop} />
}

const passwordRules = [
  { label: 'At least 12 characters', test: (value: string) => value.length >= 12 },
  { label: 'A number or symbol', test: (value: string) => /[^a-z]/i.test(value) },
]
export function NewPasswordField(props: Omit<PasswordFieldProps, 'rules'>) {
  return <PasswordField {...props} rules={passwordRules} />
}
