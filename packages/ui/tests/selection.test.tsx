// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { FilterChip, IconPicker, InputChip, RadioGroup, SelectionCard, SelectionCardGroup, ThemePicker } from '../src/index'

afterEach(cleanup)

describe('FilterChip', () => {
  it('toggles aria-pressed and shows a check only when on', () => {
    const onPressedChange = vi.fn()
    const { container } = render(<FilterChip count={126} onPressedChange={onPressedChange}>Instagram</FilterChip>)
    const chip = screen.getByRole('button', { name: /Instagram/ })
    expect(chip.getAttribute('aria-pressed')).toBe('false')
    expect(container.querySelector('svg')).toBeNull()
    fireEvent.click(chip)
    expect(chip.getAttribute('aria-pressed')).toBe('true')
    expect(container.querySelector('svg')).not.toBeNull()
    expect(onPressedChange).toHaveBeenCalledWith(true)
    expect(chip.textContent).toContain('126')
  })
})

describe('InputChip', () => {
  it('labels the remove button with the value', () => {
    const onRemove = vi.fn()
    render(<InputChip label="Sam Reyes" onRemove={onRemove} />)
    fireEvent.click(screen.getByRole('button', { name: 'Remove Sam Reyes' }))
    expect(onRemove).toHaveBeenCalledOnce()
  })
})

describe('RadioGroup', () => {
  it('is a fieldset of native radios with linked descriptions', () => {
    const onValueChange = vi.fn()
    render(
      <RadioGroup
        label="Who can apply"
        onValueChange={onValueChange}
        options={[
          { value: 'anyone', label: 'Anyone with the link', description: 'You approve each one.' },
          { value: 'invited', label: 'Invited creators only' },
        ]}
      />,
    )
    expect(screen.getByRole('group', { name: 'Who can apply' }).tagName).toBe('FIELDSET')
    const anyone = screen.getByRole('radio', { name: 'Anyone with the link' })
    expect(document.getElementById(anyone.getAttribute('aria-describedby')!)?.textContent).toBe('You approve each one.')
    expect((anyone as HTMLInputElement).checked).toBe(false)
    fireEvent.click(screen.getByRole('radio', { name: 'Invited creators only' }))
    expect(onValueChange).toHaveBeenCalledWith('invited')
  })

  it('links an error to the group', () => {
    render(<RadioGroup label="Who can apply" error="Choose who can apply" options={[{ value: 'a', label: 'A' }]} />)
    const group = screen.getByRole('group', { name: 'Who can apply' })
    expect(document.getElementById(group.getAttribute('aria-describedby')!)?.textContent).toBe('Choose who can apply')
  })
})

describe('SelectionCard', () => {
  it('makes the whole card the label of a native radio', () => {
    const onValueChange = vi.fn()
    render(
      <SelectionCardGroup label="Payment model" onValueChange={onValueChange}>
        <SelectionCard value="post" title="Per post" description="Pay a set fee for each approved post." meta="$142 avg" />
        <SelectionCard value="flat" title="Flat fee" meta="From $2,000" />
      </SelectionCardGroup>,
    )
    const post = screen.getByRole('radio', { name: 'Per post' })
    expect(document.getElementById(post.getAttribute('aria-describedby')!)?.textContent).toContain('$142 avg')
    fireEvent.click(screen.getByText('Pay a set fee for each approved post.'))
    expect((post as HTMLInputElement).checked).toBe(true)
    expect(onValueChange).toHaveBeenCalledWith('post')
  })

  it('must be used inside a group', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<SelectionCard value="x" title="X" />)).toThrow('inside <SelectionCardGroup>')
    error.mockRestore()
  })
})

describe('IconPicker', () => {
  it('names every icon and shows the chosen one', () => {
    render(<IconPicker label="Icon" defaultValue="cup" options={[{ value: 'star', name: 'Star', icon: '★' }, { value: 'cup', name: 'Cup', icon: '☕' }]} />)
    expect((screen.getByRole('radio', { name: 'Cup' }) as HTMLInputElement).checked).toBe(true)
    fireEvent.click(screen.getByRole('radio', { name: 'Star' }))
    expect((screen.getByRole('radio', { name: 'Star' }) as HTMLInputElement).checked).toBe(true)
    expect(screen.getByRole('group').textContent).toContain('Star')
  })
})

describe('ThemePicker', () => {
  it('offers the six named themes as radios', () => {
    render(<ThemePicker defaultValue="sky" />)
    const radios = screen.getAllByRole('radio')
    expect(radios).toHaveLength(6)
    expect((screen.getByRole('radio', { name: 'Sky' }) as HTMLInputElement).checked).toBe(true)
    expect(screen.getByRole('group', { name: 'Theme' })).toBeTruthy()
  })
})
