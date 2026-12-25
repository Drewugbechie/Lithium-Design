// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  Carousel, ColorPicker, ConsentBanner, ContextMenu, InlineEdit, KeyboardKey, LineChart, MenuItem, PasswordField, PinInput, Rating, SearchField, SignInForm, SplitView, Switch, TagInput,
  TimePicker, ToggleButton, Toolbar, Tour, TransferList, TreeView,
} from '../src/index.js'

afterEach(cleanup)

describe('actions and forms', () => {
  it('toggles aria-pressed', () => {
    render(<ToggleButton>Star</ToggleButton>)
    const button = screen.getByRole('button')
    fireEvent.click(button)
    expect(button.getAttribute('aria-pressed')).toBe('true')
  })
  it('gives a toolbar one tab stop and moves with the arrows', () => {
    render(<Toolbar aria-label="Format"><ToggleButton>A</ToggleButton><ToggleButton>B</ToggleButton></Toolbar>)
    const [a, b] = screen.getAllByRole('button')
    a!.focus()
    fireEvent.keyDown(a!, { key: 'ArrowRight' })
    expect(document.activeElement).toBe(b)
    expect([a!.tabIndex, b!.tabIndex]).toEqual([-1, 0])
  })
  it('clears a search with Escape', () => {
    render(<SearchField label="Find" defaultValue="dana" />)
    const input = screen.getByRole<HTMLInputElement>('searchbox')
    fireEvent.keyDown(input, { key: 'Escape' })
    expect(input.value).toBe('')
  })
  it('shows a password and ticks its rules off in words', () => {
    render(<PasswordField label="Password" required rules={[{ label: 'Long', test: (v) => v.length > 3 }]} />)
    const input = screen.getByLabelText<HTMLInputElement>(/^Password/)
    fireEvent.change(input, { target: { value: 'abcd' } })
    expect(screen.getByRole('listitem').textContent).toBe('Long, met')
    fireEvent.click(screen.getByRole('button', { name: 'Show password' }))
    expect(input.type).toBe('text')
  })
  it('keeps only digits in a code and reports when it is complete', () => {
    const onComplete = vi.fn()
    render(<PinInput length={4} onComplete={onComplete} />)
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '12 34 56' } })
    expect(onComplete).toHaveBeenCalledWith('1234')
  })
  it('chooses a time within its limits', () => {
    const onValueChange = vi.fn()
    render(<TimePicker label="Start" min="09:00" max="10:00" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole('button', { name: /Start/ }))
    expect(screen.getAllByRole('option').map((option) => option.textContent)).toEqual(['09:00', '09:30', '10:00'])
    fireEvent.click(screen.getByRole('option', { name: '09:30' }))
    expect(onValueChange).toHaveBeenCalledWith('09:30')
  })
  it('names every swatch', () => {
    render(<ColorPicker allowCustom={false} swatches={[{ name: 'Blue', value: '#2563EB' }, { name: 'Sand', value: '#E7D8B1' }]} />)
    fireEvent.click(screen.getByRole('radio', { name: 'Sand' }))
    expect(screen.getByRole<HTMLInputElement>('radio', { name: 'Sand' }).checked).toBe(true)
  })
  it('adds, limits and removes tags, and can still remove one at the limit', () => {
    const onValueChange = vi.fn()
    render(<TagInput label="Skills" max={2} onValueChange={onValueChange} />)
    const input = screen.getByRole<HTMLInputElement>('textbox')
    fireEvent.change(input, { target: { value: 'a, b, c' } })
    expect(onValueChange).toHaveBeenLastCalledWith(['a', 'b'])
    expect(input.disabled).toBe(false)
    fireEvent.keyDown(input, { key: 'Backspace' })
    expect(onValueChange).toHaveBeenLastCalledWith(['a'])
  })
  it('rates with radio buttons and shows an average as one image', () => {
    render(<><Rating label="Rate" /><Rating label="Average" readOnly value={4.6} text="4.6 from 212" /></>)
    fireEvent.click(screen.getByRole('radio', { name: /4 stars/ }))
    expect(screen.getByRole<HTMLInputElement>('radio', { name: /4 stars/ }).checked).toBe(true)
    expect(screen.getAllByRole('img')).toHaveLength(1)
  })
  it('puts the old text back on Escape and saves on Enter', () => {
    const onSave = vi.fn()
    render(<InlineEdit label="Owner" defaultValue="Dana" onSave={onSave} />)
    fireEvent.click(screen.getByRole('button'))
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Sam' } })
    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Escape' })
    expect(screen.getByRole('button').textContent).toContain('Dana')
    fireEvent.click(screen.getByRole('button'))
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Sam' } })
    fireEvent.submit(document.querySelector('form')!)
    expect(onSave).toHaveBeenCalledWith('Sam')
  })
  it('needs no empty label when a row names the switch', () => {
    render(<Switch aria-label="Weekends" />)
    expect(screen.getByRole('switch', { name: 'Weekends' })).toBeTruthy()
    expect(document.querySelector('label')).toBeNull()
  })
  it('moves ticked items across', () => {
    const onValueChange = vi.fn()
    render(<TransferList options={[{ value: 'a', label: 'Date' }, { value: 'b', label: 'Tax' }]} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole('checkbox', { name: 'Tax' }))
    fireEvent.click(screen.getAllByRole('button').find((button) => !(button as HTMLButtonElement).disabled)!)
    expect(onValueChange).toHaveBeenCalledWith(['b'])
  })
})

describe('navigation, overlays and layout', () => {
  it('opens and walks a tree with the arrow keys', () => {
    render(<TreeView label="Files" nodes={[{ id: 'src', label: 'src', children: [{ id: 'a', label: 'a.ts' }] }]} />)
    const root = screen.getByRole('treeitem', { name: /src/ })
    root.focus()
    fireEvent.keyDown(root, { key: 'ArrowRight' })
    expect(root.getAttribute('aria-expanded')).toBe('true')
    fireEvent.keyDown(root, { key: 'ArrowRight' })
    expect(document.activeElement?.textContent).toContain('a.ts')
  })
  it('opens a context menu from the keyboard and closes it with Escape', () => {
    render(<ContextMenu label="File actions" items={<MenuItem>Rename</MenuItem>}><p>report.pdf</p></ContextMenu>)
    fireEvent.contextMenu(screen.getByText('report.pdf'))
    const menu = screen.getByRole('menu', { name: 'File actions' })
    fireEvent.keyDown(menu, { key: 'Escape' })
    expect(screen.queryByRole('menu')).toBeNull()
  })
  it('steps through a tour and closes it with Escape', () => {
    const onStepChange = vi.fn()
    const onClose = vi.fn()
    render(<Tour steps={[{ title: 'One', text: 'a' }, { title: 'Two', text: 'b' }]} step={0} onStepChange={onStepChange} onClose={onClose} />)
    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(onStepChange).toHaveBeenCalledWith(1)
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    expect(onClose).toHaveBeenCalled()
  })
  it('traps tour focus and returns it when the tour unmounts', () => {
    const opener = document.createElement('button')
    opener.textContent = 'Start tour'
    document.body.append(opener)
    opener.focus()
    const { unmount } = render(<Tour steps={[{ title: 'One', text: 'a' }]} step={0} onStepChange={() => {}} onClose={() => {}} />)
    const dialog = screen.getByRole('dialog')
    expect(dialog.getAttribute('aria-modal')).toBe('true')
    expect(document.activeElement).toBe(dialog)
    const done = screen.getByRole('button', { name: 'Done' })
    done.focus()
    fireEvent.keyDown(dialog, { key: 'Tab' })
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Close tour' }))
    unmount()
    expect(document.activeElement).toBe(opener)
    opener.remove()
  })
  it('announces carousel pages when more than one slide shows', () => {
    render(<Carousel label="Templates" perView={2}><span>One</span><span>Two</span><span>Three</span></Carousel>)
    expect(screen.getByRole('status').textContent).toBe('Page 1 of 2')
  })
  it('moves a split with the arrows and stops at its limits', () => {
    render(<SplitView label="List" start="a" end="b" defaultValue={36} />)
    const handle = screen.getByRole('separator')
    fireEvent.keyDown(handle, { key: 'ArrowRight' })
    expect(handle.getAttribute('aria-valuenow')).toBe('41')
    fireEvent.keyDown(handle, { key: 'Home' })
    expect(handle.getAttribute('aria-valuenow')).toBe(handle.getAttribute('aria-valuemin'))
  })
  it('reads chart points with the arrow keys', () => {
    render(<LineChart label="Sessions" labels={['Mon', 'Tue']} series={[{ name: 'Web', color: 'blue', values: [3, 9] }]} />)
    const chart = screen.getByRole('slider')
    fireEvent.keyDown(chart, { key: 'Home' })
    expect(chart.getAttribute('aria-valuetext')).toMatch(/Mon.*3/)
    fireEvent.keyDown(chart, { key: 'ArrowRight' })
    expect(chart.getAttribute('aria-valuetext')).toMatch(/Tue.*9/)
  })
  it('reads symbol keys by name', () => {
    render(<KeyboardKey keys={['⌘', 'K']} />)
    expect(document.body.textContent).toMatch(/Command/)
  })
})

describe('page patterns', () => {
  it('signs in with what was typed', () => {
    const onSubmit = vi.fn()
    render(<SignInForm onSubmit={onSubmit} />)
    fireEvent.change(screen.getByLabelText(/^Email/), { target: { value: 'a@example.com' } })
    fireEvent.change(screen.getByLabelText(/^Password/), { target: { value: 'example-1' } })
    fireEvent.submit(document.querySelector('form')!)
    expect(onSubmit).toHaveBeenCalledOnce()
  })
  it('stores nothing optional unless it is chosen', () => {
    const onDecide = vi.fn()
    render(<ConsentBanner onDecide={onDecide} choices={[{ id: 'stats', label: 'Statistics', description: 'Pages people use' }]}>Cookies</ConsentBanner>)
    fireEvent.click(screen.getByRole('button', { name: /Reject/ }))
    expect(onDecide).toHaveBeenLastCalledWith([])
    fireEvent.click(screen.getByRole('button', { name: /Accept/ }))
    expect(onDecide).toHaveBeenLastCalledWith(['stats'])
  })
})
