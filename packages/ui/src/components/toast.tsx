'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { CloseIcon, ErrorIcon, InfoIcon, SpinnerGlyph, SuccessIcon } from '../icons.js'

export interface ToastOptions {
  /** What happened, in past tense: "Campaign archived". */
  message: ReactNode
  /**
   * `error` uses role="alert" and stays until dismissed. `loading` shows progress and stays until updated or dismissed.
   * @default 'neutral'
   */
  tone?: 'neutral' | 'success' | 'error' | 'info' | 'loading'
  /** One optional action, such as Undo. A toast with an action stays until dismissed. */
  action?: { label: string; onClick: () => void }
  /** Milliseconds before a toast without an action closes. */
  duration?: number
}

type ToastRecord = ToastOptions & { id: number }

export interface ToastApi {
  /** Shows a toast and returns its id. */
  show: (options: ToastOptions) => number
  /** Replaces a toast's options, for example when a loading toast finishes. */
  update: (id: number, options: ToastOptions) => void
  dismiss: (id: number) => void
}

const ToastContext = createContext<ToastApi | null>(null)

/** Returns the toast API. Must be used inside `ToastProvider`. */
export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used inside <ToastProvider>.')
  return context
}

export interface ToastProviderProps {
  children: ReactNode
  /**
   * Default time before a toast without an action closes.
   * @default 5000
   */
  duration?: number
}

/** Holds the toast region, bottom left on desktop and bottom centre on phones. At most three toasts show; a fourth pushes the oldest out. */
export function ToastProvider({ children, duration = 5000 }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastRecord[]>([])
  const next = useRef(1)

  const dismiss = useCallback((id: number) => setToasts((list) => list.filter((toast) => toast.id !== id)), [])
  const show = useCallback((options: ToastOptions) => {
    const id = next.current++
    setToasts((list) => [...list, { ...options, id }].slice(-3))
    return id
  }, [])
  const update = useCallback((id: number, options: ToastOptions) => {
    setToasts((list) => list.map((toast) => (toast.id === id ? { ...options, id } : toast)))
  }, [])
  const api = useMemo(() => ({ show, update, dismiss }), [show, update, dismiss])

  return (
    <ToastContext.Provider value={api}>
      {children}
      <section className="li-toast-region" aria-label="Notifications">
        {toasts.map((toast) => <ToastItem key={toast.id} toast={toast} duration={toast.duration ?? duration} onDismiss={() => dismiss(toast.id)} />)}
      </section>
    </ToastContext.Provider>
  )
}

export interface ToastProps {
  toast: ToastRecord
  duration: number
  onDismiss: () => void
}

const icons = { success: <SuccessIcon size={18} />, error: <ErrorIcon size={18} />, info: <InfoIcon size={18} />, loading: <SpinnerGlyph size={18} />, neutral: null }

/** One toast. Rendered by `ToastProvider`; use `useToast().show()` rather than rendering it yourself. */
export function Toast({ toast, duration, onDismiss }: ToastProps) {
  return <ToastItem toast={toast} duration={duration} onDismiss={onDismiss} />
}

function ToastItem({ toast, duration, onDismiss }: ToastProps) {
  const tone = toast.tone ?? 'neutral'
  const sticky = Boolean(toast.action) || tone === 'error' || tone === 'loading'
  const [paused, setPaused] = useState(false)
  // The latest dismiss handler, so a new toast arriving doesn't restart this one's timer
  const dismissRef = useRef(onDismiss)
  dismissRef.current = onDismiss

  useEffect(() => {
    if (sticky || paused) return
    const timer = setTimeout(() => dismissRef.current(), duration)
    return () => clearTimeout(timer)
  }, [sticky, paused, duration])

  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={cx('li-toast')}
      data-tone={tone}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {icons[tone] ? <span className="li-toast-icon">{icons[tone]}</span> : null}
      <span className="li-toast-message">{toast.message}</span>
      {toast.action ? (
        <button
          type="button"
          className="li-toast-action"
          onClick={() => {
            toast.action?.onClick()
            onDismiss()
          }}
        >
          {toast.action.label}
        </button>
      ) : null}
      {sticky ? (
        <button type="button" className="li-toast-dismiss" aria-label="Dismiss" onClick={onDismiss}>
          <CloseIcon size={14} />
        </button>
      ) : null}
    </div>
  )
}
