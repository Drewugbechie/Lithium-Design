// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { CreateSheet, Popover, Sheet, SheetGroup } from '../src/index'

afterEach(cleanup)

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) { this.setAttribute('open', '') }
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) { this.removeAttribute('open') }
})

describe('Popover', () => {
  it('opens on click, moves focus in and closes on Esc back to the trigger', () => {
    render(<Popover trigger="i" triggerLabel="About return on spend" title="Return on spend"><p>Revenue over spend.</p></Popover>)
    const trigger = screen.getByRole('button', { name: 'About return on spend' })
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    fireEvent.click(trigger)
    const panel = screen.getByRole('dialog', { name: 'Return on spend' })
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(trigger.getAttribute('aria-controls')).toBe(panel.id)
    expect(document.activeElement).toBe(panel)
    fireEvent.keyDown(panel, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(document.activeElement).toBe(trigger)
  })

  it('keeps Tab inside the panel', () => {
    render(<Popover trigger="i" triggerLabel="Help" title="Help"><button type="button">Learn more</button></Popover>)
    fireEvent.click(screen.getByRole('button', { name: 'Help' }))
    const panel = screen.getByRole('dialog', { name: 'Help' })
    expect(panel.getAttribute('aria-modal')).toBe('true')
    const more = screen.getByRole('button', { name: 'Learn more' })
    more.focus()
    fireEvent.keyDown(panel, { key: 'Tab' })
    expect(document.activeElement).toBe(more)
  })

  it('closes on a click outside', () => {
    render(<div><button type="button">Elsewhere</button><Popover trigger="i" triggerLabel="Help" title="Help">Text</Popover></div>)
    fireEvent.click(screen.getByRole('button', { name: 'Help' }))
    fireEvent.pointerDown(screen.getByRole('button', { name: 'Elsewhere' }))
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})

describe('Sheet', () => {
  it('is named by its title, keeps Done in the header and runs it on submit', () => {
    const onDone = vi.fn()
    const onOpenChange = vi.fn()
    render(
      <Sheet open onOpenChange={onOpenChange} title="Filters" onDone={onDone}>
        <SheetGroup label="Status"><input aria-label="Live" type="checkbox" /></SheetGroup>
      </Sheet>,
    )
    expect(screen.getByRole('dialog', { name: 'Filters' })).toBeTruthy()
    expect(screen.getByRole('group', { name: 'Status' })).toBeTruthy()
    expect(document.activeElement).toBe(screen.getByRole('checkbox', { name: 'Live' }))
    fireEvent.click(screen.getByRole('button', { name: 'Done' }))
    expect(onDone).toHaveBeenCalledOnce()
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it('does not run a disabled Done and explains why', () => {
    const onDone = vi.fn()
    render(<Sheet open onOpenChange={() => {}} title="Filters" onDone={onDone} doneDisabled doneHint="Pick a status to continue"><span>x</span></Sheet>)
    const done = screen.getByRole('button', { name: 'Done' })
    expect(done.getAttribute('aria-disabled')).toBe('true')
    expect(done.getAttribute('aria-describedby')).toBeTruthy()
    fireEvent.click(done)
    expect(onDone).not.toHaveBeenCalled()
  })
})

describe('CreateSheet', () => {
  const icons = [{ value: 'star', name: 'Star', icon: null }, { value: 'leaf', name: 'Leaf', icon: null }]

  it('keeps Done disabled until there is a name, then creates with the choices', () => {
    const onCreate = vi.fn()
    render(<CreateSheet open onOpenChange={() => {}} onCreate={onCreate} icons={icons} defaultTheme="sage" />)
    expect(screen.getByRole('dialog', { name: 'Create a workspace' })).toBeTruthy()
    const done = screen.getByRole('button', { name: 'Done' })
    expect(done.getAttribute('aria-disabled')).toBe('true')
    const name = screen.getByRole('textbox', { name: 'Workspace name' })
    expect(document.activeElement).toBe(name)
    fireEvent.change(name, { target: { value: '  Northside Nutrition ' } })
    expect(done.getAttribute('aria-disabled')).toBeNull()
    fireEvent.click(screen.getByRole('radio', { name: 'Leaf' }))
    fireEvent.click(done)
    expect(onCreate).toHaveBeenCalledWith({ name: 'Northside Nutrition', icon: 'leaf', theme: 'sage' })
  })

  it('links a name error to the field', () => {
    render(<CreateSheet open onOpenChange={() => {}} onCreate={() => {}} icons={icons} error="A workspace called Northside already exists" />)
    const name = screen.getByRole('textbox', { name: 'Workspace name' })
    expect(name.getAttribute('aria-invalid')).toBe('true')
    expect(document.getElementById(name.getAttribute('aria-describedby')!)!.textContent).toContain('already exists')
  })
})
