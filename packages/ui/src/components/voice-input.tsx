'use client'

import type { CSSProperties } from 'react'
import { cx } from '../cx.js'
import { CheckIcon, CloseIcon, MicIcon } from '../icons.js'
import { IconButton } from './icon-button.js'

export interface VoiceInputProps {
  /** @default 'idle' */
  status?: 'idle' | 'listening' | 'transcribing' | 'blocked'
  /** Loudness from 0 to 1, newest last. About 28 bars fit. */
  levels?: number[]
  /** Time so far, already formatted: "0:12". */
  duration?: string
  onStart?: () => void
  /** Keeps the recording and turns it into text. */
  onDone?: () => void
  /** Throws the recording away. */
  onCancel?: () => void
  className?: string
}

const quiet = Array.from({ length: 28 }, () => 0.08)

/** Speaks a prompt instead of typing it. Shows the sound arriving, so people know they are being heard. */
export function VoiceInput({ status = 'idle', levels = quiet, duration = '0:00', onStart, onDone, onCancel, className }: VoiceInputProps) {
  if (status === 'idle') return <IconButton className={className} size="sm" variant="ghost" aria-label="Speak" icon={<MicIcon size={18} />} onClick={onStart} />
  if (status === 'blocked') {
    return <p role="alert" className={cx('li-voice', className)} data-status={status}><MicIcon />Microphone is blocked. Allow it in your browser settings.</p>
  }
  return (
    <div role="group" aria-label="Voice input" className={cx('li-voice', className)} data-status={status}>
      <IconButton size="sm" variant="ghost" aria-label="Cancel recording" icon={<CloseIcon />} onClick={onCancel} />
      <span className="li-voice-wave" aria-hidden="true">{levels.slice(-28).map((level, index) => <i key={index} style={{ '--li-level': Math.min(1, Math.max(0.08, level)) } as CSSProperties} />)}</span>
      <span role="status" className="li-voice-status">{status === 'transcribing' ? 'Writing it down' : <><span className="li-visually-hidden">Listening</span><span aria-hidden="true">{duration}</span></>}</span>
      <IconButton size="sm" className="li-voice-done" aria-label="Use recording" icon={<CheckIcon />} disabled={status === 'transcribing'} onClick={onDone} />
    </div>
  )
}
