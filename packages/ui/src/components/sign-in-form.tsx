'use client'

import type { FormEvent, ReactNode } from 'react'
import { cx } from '../cx.js'
import { Alert } from './alert.js'
import { Button } from './button.js'
import { Divider } from './divider.js'
import { PasswordField } from './password-field.js'
import { TextField } from './text-field.js'

export interface SignInFormProps {
  /** @default 'Sign in' */
  title?: string
  description?: string
  brand?: ReactNode
  /** Other ways in, such as Google or a passkey. Shown first. */
  providers?: { id: string; label: string; icon?: ReactNode }[]
  onProvider?: (id: string) => void
  onSubmit?: (values: { email: string; password: string }) => void
  /** Do not say which of the two was wrong. */
  error?: string
  loading?: boolean
  forgotHref?: string
  /** A line under the form, such as a link to create an account. */
  footer?: ReactNode
  className?: string
}

/** Signing in with a provider or an email and password. */
export function SignInForm({ title = 'Sign in', description, brand, providers = [], onProvider, onSubmit, error, loading = false, forgotHref, footer, className }: SignInFormProps) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    onSubmit?.({ email: String(data.get('email') ?? ''), password: String(data.get('password') ?? '') })
  }
  return (
    <section aria-label={title} className={cx('li-panel li-sign-in', className)}>
      <div className="li-sign-in-head">{brand}<h2>{title}</h2>{description ? <p className="li-copy">{description}</p> : null}</div>
      {error ? <Alert tone="danger" title={error} /> : null}
      {providers.length ? <><div className="li-stack-sm">{providers.map((provider) => <Button key={provider.id} variant="secondary" leadingIcon={provider.icon} onClick={() => onProvider?.(provider.id)}>{provider.label}</Button>)}</div><Divider label="or" /></> : null}
      <form className="li-stack-sm" onSubmit={submit}>
        <TextField label="Email" name="email" type="email" autoComplete="username" required />
        <PasswordField name="password" required />
        {forgotHref ? <a className="li-link li-sign-in-forgot" href={forgotHref}>Forgot password?</a> : null}
        <Button type="submit" variant="primary" loading={loading}>{title}</Button>
      </form>
      {footer ? <p className="li-copy li-sign-in-footer">{footer}</p> : null}
    </section>
  )
}
