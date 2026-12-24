'use client'

import { useId, useState, type InputHTMLAttributes } from 'react'
import { cx } from '../cx.js'
import { FieldText, describedBy } from '../field.js'
import { CheckIcon, EyeIcon, EyeOffIcon } from '../icons.js'
import { useValue } from '../use-value.js'

export interface PasswordRule {
  /** "At least 12 characters". */
  label: string
  test: (value: string) => boolean
}

export interface PasswordFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'defaultValue' | 'size'> {
  /** @default 'Password' */
  label?: string
  description?: string
  error?: string
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Shown as a checklist that ticks off while typing. For new passwords only. */
  rules?: PasswordRule[]
  /** Shows the password as text. */
  defaultVisible?: boolean
}

/** A password box that can be shown, with the rules ticked off as they are met. */
export function PasswordField({ label = 'Password', description, error, value, defaultValue = '', onValueChange, rules = [], defaultVisible = false, autoComplete = rules.length ? 'new-password' : 'current-password', className, id: given, ...props }: PasswordFieldProps) {
  const auto = useId()
  const id = given ?? auto
  const [text, setText] = useValue(value, defaultValue, onValueChange)
  const [visible, setVisible] = useState(defaultVisible)
  return (
    <div className={cx('li-field', className)}>
      <label className="li-field-label" htmlFor={id}>{label}{props.required ? <span className="li-field-required"> (required)</span> : null}</label>
      <div className="li-input" data-invalid={error ? '' : undefined}>
        <input id={id} type={visible ? 'text' : 'password'} autoComplete={autoComplete} value={text} aria-invalid={error ? true : undefined} aria-describedby={describedBy(error ? `${id}-error` : description ? `${id}-description` : undefined, rules.length > 0 && `${id}-rules`)} onChange={(event) => setText(event.target.value)} {...props} />
        <button type="button" className="li-field-button" aria-label={visible ? 'Hide password' : 'Show password'} onClick={() => setVisible(!visible)}>{visible ? <EyeOffIcon /> : <EyeIcon />}</button>
      </div>
      <FieldText id={id} error={error} description={description} />
      {rules.length ? <ul id={`${id}-rules`} className="li-plain-list li-password-rules">{rules.map((rule) => { const met = rule.test(text); return <li key={rule.label} data-met={met || undefined}><i aria-hidden="true">{met ? <CheckIcon size={12} strokeWidth={2.5} /> : null}</i>{rule.label}<span className="li-visually-hidden">{met ? ', met' : ', not met'}</span></li> })}</ul> : null}
    </div>
  )
}
