// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import {
  Button, Combobox, DataTable, Dialog, Lightbox, Menu, MenuCheckboxItem, MenuItem, MenuSeparator, Select, ToastProvider, Tooltip, useToast,
} from '../src/index'

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

beforeAll(() => {
  // jsdom has no modal dialogs
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) { this.setAttribute('open', '') }
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.removeAttribute('open')
    this.dispatchEvent(new Event('close'))
  }
})

const owners = [
  { value: 'dana', label: 'Dana Hughes' },
  { value: 'sam', label: 'Sam Reyes' },
  { value: 'priya', label: 'Priya Nair', disabled: true },
  { value: 'leo', label: 'Leo Martins' },
]

describe('Select', () => {
  it('opens from the keyboard, skips disabled options and selects with Enter', () => {
    const onValueChange = vi.fn()
    render(<Select label="Owner" options={owners} defaultValue="sam" onValueChange={onValueChange} />)
    const trigger = screen.getByRole('combobox', { name: /Owner/ })
    expect(trigger.textContent).toContain('Sam Reyes')
    fireEvent.keyDown(trigger, { key: 'ArrowDown' })
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(trigger.getAttribute('aria-activedescendant')).toMatch(/option-1$/)
    fireEvent.keyDown(trigger, { key: 'ArrowDown' })
    expect(trigger.getAttribute('aria-activedescendant')).toMatch(/option-3$/)
    fireEvent.keyDown(trigger, { key: 'Enter' })
    expect(onValueChange).toHaveBeenCalledWith('leo')
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(trigger.textContent).toContain('Leo Martins')
  })

  it('closes on Escape without changing the value', () => {
    render(<Select label="Owner" options={owners} defaultValue="sam" />)
    const trigger = screen.getByRole('combobox', { name: /Owner/ })
    fireEvent.click(trigger)
    fireEvent.keyDown(trigger, { key: 'ArrowUp' })
    fireEvent.keyDown(trigger, { key: 'Escape' })
    expect(screen.queryByRole('listbox')).toBeNull()
    expect(trigger.textContent).toContain('Sam Reyes')
  })

  it('jumps to an option by typing its first letter', () => {
    render(<Select label="Owner" options={owners} />)
    const trigger = screen.getByRole('combobox', { name: /Owner/ })
    fireEvent.keyDown(trigger, { key: 'l' })
    expect(trigger.getAttribute('aria-activedescendant')).toMatch(/option-3$/)
  })

  it('wires errors to the trigger', () => {
    render(<Select label="Owner" options={owners} error="Choose who owns this campaign" />)
    const trigger = screen.getByRole('combobox', { name: /Owner/ })
    expect(trigger.getAttribute('aria-invalid')).toBe('true')
    expect(document.getElementById(trigger.getAttribute('aria-describedby')!)?.textContent).toBe('Choose who owns this campaign')
  })
})

describe('Combobox', () => {
  const interests = [
    { value: 'fitness', label: 'Fitness', count: 128 },
    { value: 'nutrition', label: 'Nutrition', count: 86 },
    { value: 'running', label: 'Running', count: 64 },
  ]

  it('filters, keeps the typed text after a selection and shows counts', () => {
    render(<Combobox label="Interests" options={interests} countLabel="creators" />)
    const input = screen.getByRole('combobox', { name: 'Interests' }) as HTMLInputElement
    fireEvent.change(input, { target: { value: 'run' } })
    const listbox = screen.getByRole('listbox')
    expect(listbox.getAttribute('aria-multiselectable')).toBe('true')
    expect(screen.getAllByRole('option')).toHaveLength(1)
    expect(listbox.textContent).toContain('64 creators')
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(screen.getByRole('button', { name: 'Remove Running' })).toBeTruthy()
    expect(input.value).toBe('run')
    expect(screen.getByRole('option').getAttribute('aria-selected')).toBe('true')
  })

  it('focuses the last chip on Backspace, then removes it', () => {
    function Controlled() {
      const [value, setValue] = useState(['fitness', 'nutrition'])
      return <Combobox label="Interests" options={interests} value={value} onValueChange={setValue} />
    }
    render(<Controlled />)
    const input = screen.getByRole('combobox', { name: 'Interests' })
    input.focus()
    fireEvent.keyDown(input, { key: 'Backspace' })
    const last = screen.getByRole('button', { name: 'Remove Nutrition' })
    expect(document.activeElement).toBe(last)
    fireEvent.keyDown(last, { key: 'Backspace' })
    expect(screen.queryByRole('button', { name: 'Remove Nutrition' })).toBeNull()
    expect(screen.getByRole('status').textContent).toBe('Nutrition removed, 1 selected')
  })

  it('says when nothing matches', () => {
    render(<Combobox label="Interests" options={interests} />)
    fireEvent.change(screen.getByRole('combobox', { name: 'Interests' }), { target: { value: 'skiing' } })
    expect(screen.getByRole('listbox').textContent).toContain('No matches for “skiing”')
  })

  it('wires the listbox popup and lets overflow chips be reached', () => {
    const many = [
      ...interests,
      { value: 'cycling', label: 'Cycling' },
      { value: 'yoga', label: 'Yoga' },
    ]
    render(<Combobox label="Interests" options={many} defaultValue={['fitness', 'nutrition', 'running', 'cycling', 'yoga']} maxChips={4} />)
    const input = screen.getByRole('combobox', { name: 'Interests' })
    expect(input.getAttribute('aria-haspopup')).toBe('listbox')
    expect(screen.queryByRole('button', { name: 'Remove Yoga' })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Show 1 more selected' }))
    expect(screen.getByRole('button', { name: 'Remove Yoga' })).toBeTruthy()
  })
})

describe('Menu', () => {
  function Example({ onDelete = vi.fn(), searchable = false }) {
    return (
      <Menu label="Actions for Summer hydration" searchable={searchable}>
        <MenuItem shortcut="E">Edit campaign</MenuItem>
        <MenuItem disabled>Archive</MenuItem>
        <MenuSeparator />
        <MenuItem danger onSelect={onDelete}>Delete</MenuItem>
      </Menu>
    )
  }

  it('labels the trigger and moves focus through enabled items', () => {
    render(<Example />)
    const trigger = screen.getByRole('button', { name: 'Actions for Summer hydration' })
    expect(trigger.getAttribute('aria-haspopup')).toBe('menu')
    fireEvent.keyDown(trigger, { key: 'ArrowDown' })
    expect(document.activeElement?.textContent).toContain('Edit campaign')
    fireEvent.keyDown(document.activeElement!, { key: 'ArrowDown' })
    expect(document.activeElement?.textContent).toBe('Delete')
  })

  it('runs an item, closes and returns focus to the trigger', () => {
    const onDelete = vi.fn()
    render(<Example onDelete={onDelete} />)
    const trigger = screen.getByRole('button', { name: 'Actions for Summer hydration' })
    fireEvent.click(trigger)
    fireEvent.click(screen.getByRole('menuitem', { name: 'Delete' }))
    expect(onDelete).toHaveBeenCalledOnce()
    expect(screen.queryByRole('menu')).toBeNull()
    expect(document.activeElement).toBe(trigger)
  })

  it('ignores disabled items and closes on Escape', () => {
    render(<Example />)
    fireEvent.click(screen.getByRole('button', { name: 'Actions for Summer hydration' }))
    const archive = screen.getByRole('menuitem', { name: 'Archive' })
    expect(archive.getAttribute('aria-disabled')).toBe('true')
    fireEvent.click(archive)
    expect(screen.getByRole('menu')).toBeTruthy()
    fireEvent.keyDown(screen.getByRole('menu'), { key: 'Escape' })
    expect(screen.queryByRole('menu')).toBeNull()
  })

  it('filters with search and says when nothing matches', () => {
    render(<Example searchable />)
    fireEvent.click(screen.getByRole('button', { name: 'Actions for Summer hydration' }))
    const search = screen.getByRole('textbox', { name: 'Search actions' })
    fireEvent.change(search, { target: { value: 'del' } })
    expect(screen.getAllByRole('menuitem').map((item) => item.textContent)).toEqual(['Delete'])
    fireEvent.change(search, { target: { value: 'refund' } })
    expect(screen.getByRole('status').textContent).toContain('No actions match “refund”')
  })

  it('keeps the search field outside the menu', () => {
    render(<Example searchable />)
    fireEvent.click(screen.getByRole('button', { name: 'Actions for Summer hydration' }))
    const menu = screen.getByRole('menu')
    expect(menu.contains(screen.getByRole('textbox', { name: 'Search actions' }))).toBe(false)
  })

  it('still runs onSelect when the item has its own onClick', () => {
    const onSelect = vi.fn()
    const onClick = vi.fn()
    render(
      <Menu label="Actions for Summer hydration">
        <MenuItem onSelect={onSelect} onClick={onClick}>Delete</MenuItem>
      </Menu>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Actions for Summer hydration' }))
    fireEvent.click(screen.getByRole('menuitem', { name: 'Delete' }))
    expect(onClick).toHaveBeenCalledOnce()
    expect(onSelect).toHaveBeenCalledOnce()
    expect(screen.queryByRole('menu')).toBeNull()
  })

  it('still toggles a checkbox item when the item has its own onClick', () => {
    const onCheckedChange = vi.fn()
    const onClick = vi.fn()
    render(
      <Menu label="Columns">
        <MenuCheckboxItem checked={false} onCheckedChange={onCheckedChange} onClick={onClick}>Spend</MenuCheckboxItem>
      </Menu>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Columns' }))
    fireEvent.click(screen.getByRole('menuitemcheckbox', { name: 'Spend' }))
    expect(onClick).toHaveBeenCalledOnce()
    expect(onCheckedChange).toHaveBeenCalledWith(true)
  })
})

describe('Tooltip', () => {
  it('shows after the hover delay and links to the trigger', () => {
    vi.useFakeTimers()
    render(<Tooltip content="Refresh data" shortcut="R"><button type="button" aria-label="Refresh data">↻</button></Tooltip>)
    const trigger = screen.getByRole('button', { name: 'Refresh data' })
    fireEvent.pointerEnter(trigger.parentElement!)
    expect(screen.queryByRole('tooltip')).toBeNull()
    act(() => { vi.advanceTimersByTime(300) })
    const tip = screen.getByRole('tooltip')
    expect(tip.textContent).toBe('Refresh dataR')
    expect(trigger.getAttribute('aria-describedby')).toBe(tip.id)
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('tooltip')).toBeNull()
  })
})

describe('Toast', () => {
  function Trigger({ withAction = false }) {
    const toast = useToast()
    return (
      <Button onClick={() => toast.show({ message: 'Campaign archived', tone: 'success', ...(withAction ? { action: { label: 'Undo', onClick: () => {} } } : {}) })}>
        Archive
      </Button>
    )
  }

  it('announces politely and closes after its duration', () => {
    vi.useFakeTimers()
    render(<ToastProvider duration={5000}><Trigger /></ToastProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'Archive' }))
    expect(screen.getByRole('status').textContent).toContain('Campaign archived')
    act(() => { vi.advanceTimersByTime(5000) })
    expect(screen.queryByRole('status')).toBeNull()
  })

  it('lets a timed toast be dismissed', () => {
    vi.useFakeTimers()
    render(<ToastProvider duration={5000}><Trigger /></ToastProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'Archive' }))
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss' }))
    expect(screen.queryByRole('status')).toBeNull()
  })

  it('keeps toasts with an action until dismissed, three at most', () => {
    vi.useFakeTimers()
    render(<ToastProvider><Trigger withAction /></ToastProvider>)
    const button = screen.getByRole('button', { name: 'Archive' })
    for (let i = 0; i < 4; i++) fireEvent.click(button)
    expect(screen.getAllByRole('status')).toHaveLength(3)
    act(() => { vi.advanceTimersByTime(20000) })
    expect(screen.getAllByRole('status')).toHaveLength(3)
    fireEvent.click(screen.getAllByRole('button', { name: 'Dismiss' })[0]!)
    expect(screen.getAllByRole('status')).toHaveLength(2)
  })
})

describe('DataTable', () => {
  type Row = { id: string; name: string; spend: number }
  const rows: Row[] = [{ id: '1', name: 'Summer hydration', spend: 18240 }, { id: '2', name: 'Stir in strength', spend: 9610 }]
  const columns = [
    { key: 'name', header: 'Campaign' },
    { key: 'spend', header: 'Spend', align: 'end' as const, sortable: true },
  ]

  it('keeps table semantics and marks the sorted column', () => {
    render(<DataTable caption="Campaigns" rows={rows} columns={columns} getRowId={(row) => row.id} sort={{ key: 'spend', direction: 'descending' }} onSortChange={() => {}} />)
    expect(screen.getByRole('table', { name: 'Campaigns' })).toBeTruthy()
    const spend = screen.getByRole('columnheader', { name: /Spend/ })
    expect(spend.getAttribute('scope')).toBe('col')
    expect(spend.getAttribute('aria-sort')).toBe('descending')
    expect(spend.getAttribute('data-align')).toBe('end')
  })

  it('selects all rows and labels each checkbox with the row name', () => {
    const onSelectedChange = vi.fn()
    render(<DataTable caption="Campaigns" rows={rows} columns={columns} getRowId={(row) => row.id} getRowLabel={(row) => row.name} selected={[]} onSelectedChange={onSelectedChange} stack="never" />)
    expect(screen.getByRole('checkbox', { name: 'Select Summer hydration' })).toBeTruthy()
    fireEvent.click(screen.getByRole('checkbox', { name: 'Select all rows' }))
    expect(onSelectedChange).toHaveBeenCalledWith(['1', '2'])
  })

  it('announces a failed load', () => {
    render(<DataTable caption="Campaigns" rows={[]} columns={columns} getRowId={(row: Row) => row.id} error="Campaigns didn’t load" stack="never" />)
    expect(screen.getByRole('alert').textContent).toBe('Campaigns didn’t load')
  })

  it('stacks rows into cards that open like an accordion', () => {
    const onSelectedChange = vi.fn()
    const stackedColumns = [
      { key: 'name', header: 'Campaign' },
      { key: 'status', header: 'Status', stacked: 'summary' as const, cell: () => 'Live' },
      { key: 'spend', header: 'Spend', align: 'end' as const },
    ]
    render(<DataTable caption="Campaigns" rows={rows} columns={stackedColumns} getRowId={(row) => row.id} getRowLabel={(row) => row.name} selected={[]} onSelectedChange={onSelectedChange} stack="always" />)
    expect(screen.getByRole('list', { name: 'Campaigns' })).toBeTruthy()
    const toggles = screen.getAllByRole('button', { expanded: true }).concat(screen.getAllByRole('button', { expanded: false }))
    expect(toggles).toHaveLength(2)
    const first = screen.getByRole('button', { name: /Summer hydration/ })
    // The first card starts open and shows the detail columns, not the summary
    expect(first.getAttribute('aria-expanded')).toBe('true')
    expect(first.textContent).toContain('Live')
    const panel = document.getElementById(first.getAttribute('aria-controls')!)!
    expect(panel.hidden).toBe(false)
    expect(panel.querySelector('dt')!.textContent).toBe('Spend')
    fireEvent.click(first)
    expect(first.getAttribute('aria-expanded')).toBe('false')
    expect(panel.hidden).toBe(true)
    fireEvent.click(screen.getByRole('checkbox', { name: 'Select all' }))
    expect(onSelectedChange).toHaveBeenCalledWith(['1', '2'])
  })

  it('leaves out the stacked view when stack is never', () => {
    render(<DataTable caption="Campaigns" rows={rows} columns={columns} getRowId={(row) => row.id} stack="never" />)
    expect(screen.queryByRole('list')).toBeNull()
  })
})

describe('Dialog', () => {
  it('uses alertdialog for destructive confirmations and closes on Escape', () => {
    const onOpenChange = vi.fn()
    render(<Dialog open onOpenChange={onOpenChange} tone="danger" title="Delete Iron boost Q3?" description="You can't undo this." />)
    const dialog = screen.getByRole('alertdialog', { name: 'Delete Iron boost Q3?' })
    expect(dialog.getAttribute('aria-describedby')).toBeTruthy()
    fireEvent(dialog, new Event('cancel', { cancelable: true }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it('returns focus to the opener when it closes', () => {
    function Example() {
      const [open, setOpen] = useState(false)
      return (
        <>
          <Button onClick={() => setOpen(true)}>Pause campaign</Button>
          <Dialog open={open} onOpenChange={setOpen} title="Pause Summer hydration?" actions={<Button onClick={() => setOpen(false)}>Cancel</Button>} />
        </>
      )
    }
    render(<Example />)
    const opener = screen.getByRole('button', { name: 'Pause campaign' })
    opener.focus()
    fireEvent.click(opener)
    fireEvent.click(screen.getByRole('button', { name: 'Cancel', hidden: true }))
    expect(document.activeElement).toBe(opener)
  })
})

describe('Lightbox', () => {
  it('returns focus to the thumbnail that opened it', () => {
    render(<Lightbox label="Site photos" images={[{ id: '1', alt: 'Studio', art: <span>Studio</span> }]} />)
    const thumb = screen.getByRole('button', { name: 'Open Studio' })
    thumb.focus()
    fireEvent.click(thumb)
    fireEvent.click(screen.getByRole('button', { name: 'Close', hidden: true }))
    expect(document.activeElement).toBe(thumb)
  })
})
