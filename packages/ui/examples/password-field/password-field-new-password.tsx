'use client'

import { PasswordField } from '@lithium-design/ui'

const rules = [
  { label: 'At least 12 characters', test: (value: string) => value.length >= 12 },
  { label: 'A number or symbol', test: (value: string) => /[^a-z]/i.test(value) },
]

/** New password with rules */
export default function PasswordFieldNewPasswordExample() {
  return <div style={{ width: 320, maxWidth: '100%' }}><PasswordField label="New password" rules={rules} defaultValue="example-1" /></div>
}
