'use client'

import { useEffect, useId, useState, type ReactNode } from 'react'
import { IconPicker, type IconOption } from './icon-picker.js'
import { Sheet, SheetGroup } from './sheet.js'
import { defaultThemes, ThemePicker, type ThemeOption } from './theme-picker.js'

export interface CreateSheetValue {
  name: string
  icon: string
  theme: string
}

export interface CreateSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Runs with the name, icon and theme when Done is pressed. */
  onCreate: (value: CreateSheetValue) => void
  /** Icons to pick from; rows of eight work best. */
  icons: IconOption[]
  /** Defaults to `defaultThemes`. */
  themes?: ThemeOption[]
  /**
   * @default 'Create a workspace'
   */
  title?: ReactNode
  /** One line on what this is for. */
  description?: ReactNode
  /**
   * Names the field and is its placeholder.
   * @default 'Workspace name'
   */
  nameLabel?: string
  /** The icon picked at first; the first icon when left out. */
  defaultIcon?: string
  /** The theme picked at first; the first theme when left out. */
  defaultTheme?: string
  /** A problem with the name, such as a duplicate. */
  error?: ReactNode
  /** Shows Done as busy while creating. */
  loading?: boolean
}

/** A full creation flow in a Sheet: a stacked card illustration, a name field, an icon picker and a theme picker. Done stays disabled until there is a name. */
export function CreateSheet({
  open, onOpenChange, onCreate, icons, themes = defaultThemes, title = 'Create a workspace', description, nameLabel = 'Workspace name',
  defaultIcon, defaultTheme, error, loading = false,
}: CreateSheetProps) {
  const id = useId()
  const firstIcon = defaultIcon ?? icons[0]?.value ?? ''
  const firstTheme = defaultTheme ?? themes[0]?.value ?? ''
  const [name, setName] = useState('')
  const [icon, setIcon] = useState(firstIcon)
  const [theme, setTheme] = useState(firstTheme)

  useEffect(() => {
    if (!open) return
    setName('')
    setIcon(firstIcon)
    setTheme(firstTheme)
  }, [open, firstIcon, firstTheme])

  const glyph = icons.find((option) => option.value === icon)?.icon
  const color = themes.find((option) => option.value === theme)?.colors[1]
  const ready = name.trim().length > 0

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      hideTitle
      onDone={() => onCreate({ name: name.trim(), icon, theme })}
      doneDisabled={!ready}
      doneHint={`Enter a ${nameLabel.toLowerCase()} to continue`}
      loading={loading}
      className="li-create-sheet"
    >
      <div className="li-create-hero">
        <div className="li-create-cards" aria-hidden="true" style={color ? { color } : undefined}>
          <span /><span /><span>{glyph}</span>
        </div>
        <p className="li-create-title" aria-hidden="true">{title}</p>
        {description ? <p className="li-create-description">{description}</p> : null}
      </div>
      <div className="li-create-name" data-invalid={error ? true : undefined}>
        <span className="li-create-dot" aria-hidden="true" style={color ? { background: color } : undefined} />
        <input
          type="text"
          aria-label={nameLabel}
          placeholder={nameLabel}
          value={name}
          required
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(event) => setName(event.target.value)}
          autoComplete="off"
        />
      </div>
      {error ? <span id={`${id}-error`} className="li-field-error li-create-error">{error}</span> : null}
      <SheetGroup>
        <IconPicker label="Icon" options={icons} value={icon} onValueChange={setIcon} />
      </SheetGroup>
      <SheetGroup>
        <ThemePicker label="Theme" options={themes} value={theme} onValueChange={setTheme} />
      </SheetGroup>
    </Sheet>
  )
}
