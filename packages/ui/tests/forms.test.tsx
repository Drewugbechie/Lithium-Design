// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  DatePicker, FileUpload, FormFooter, FormLayout, FormSection, MenuItem, NumberField, Slider, SplitButton, SuggestionChip, TextField,
} from '../src/index'

afterEach(cleanup)

describe('SplitButton', () => {
  it('is two labelled buttons in a group, and runs the main action', () => {
    const onClick = vi.fn()
    render(<SplitButton subject="post" onClick={onClick} menu={<MenuItem>Request changes</MenuItem>}>Approve post</SplitButton>)
    expect(screen.getByRole('group', { name: 'Post actions' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Approve post' }))
    expect(onClick).toHaveBeenCalledOnce()
    const more = screen.getByRole('button', { name: 'More post actions' })
    expect(more.getAttribute('aria-haspopup')).toBe('menu')
    fireEvent.click(more)
    expect(screen.getByRole('menuitem', { name: 'Request changes' })).toBeTruthy()
  })

  it('says what is happening while loading', () => {
    render(<SplitButton subject="post" loading loadingLabel="Approving" menu={null}>Approve post</SplitButton>)
    const main = screen.getByRole('button', { name: 'Approving' })
    expect(main.getAttribute('aria-busy')).toBe('true')
    expect(screen.getByRole('button', { name: 'More post actions' })).toBeTruthy()
  })
})

describe('SuggestionChip', () => {
  it('is a real button and marks busy while running', () => {
    render(<SuggestionChip loading>Adding hashtags</SuggestionChip>)
    const chip = screen.getByRole('button', { name: 'Adding hashtags' })
    expect(chip.getAttribute('type')).toBe('button')
    expect(chip.getAttribute('aria-busy')).toBe('true')
  })
})

describe('NumberField', () => {
  it('steps with arrow keys and disables Increase at the maximum', () => {
    const onValueChange = vi.fn()
    render(<NumberField label="Posts per creator" defaultValue={9} min={1} max={10} onValueChange={onValueChange} />)
    const input = screen.getByRole('spinbutton', { name: 'Posts per creator' })
    fireEvent.keyDown(input, { key: 'ArrowUp' })
    expect(onValueChange).toHaveBeenLastCalledWith(10)
    expect(input.getAttribute('aria-valuenow')).toBe('10')
    expect((screen.getByRole('button', { name: 'Increase' }) as HTMLButtonElement).disabled).toBe(true)
    fireEvent.click(screen.getByRole('button', { name: 'Decrease' }))
    expect(onValueChange).toHaveBeenLastCalledWith(9)
  })

  it('flags a typed value outside the range, then clamps it on blur', () => {
    render(<NumberField label="Posts per creator" defaultValue={3} min={1} max={10} />)
    const input = screen.getByRole('spinbutton', { name: 'Posts per creator' }) as HTMLInputElement
    fireEvent.change(input, { target: { value: '14' } })
    expect(input.getAttribute('aria-invalid')).toBe('true')
    expect(screen.getByText('Pick a number from 1 to 10')).toBeTruthy()
    fireEvent.blur(input)
    expect(input.value).toBe('10')
    expect(input.getAttribute('aria-invalid')).toBeNull()
  })
})

describe('Slider', () => {
  it('labels a single slider and shows its value', () => {
    render(<Slider label="Match strictness" defaultValue={60} formatValue={(n) => `${n}%`} />)
    const slider = screen.getByRole('slider', { name: 'Match strictness' })
    expect(slider.getAttribute('aria-valuetext')).toBe('60%')
    fireEvent.change(slider, { target: { value: '70' } })
    expect(screen.getByText('70%')).toBeTruthy()
  })

  it('keeps a range in order and names each thumb', () => {
    const onValueChange = vi.fn()
    render(<Slider label="Follower range" defaultValue={[10, 75]} onValueChange={onValueChange} />)
    expect(screen.getByRole('group', { name: 'Follower range' })).toBeTruthy()
    fireEvent.change(screen.getByRole('slider', { name: 'Minimum' }), { target: { value: '90' } })
    expect(onValueChange).toHaveBeenLastCalledWith([75, 75])
  })
})

describe('DatePicker', () => {
  it('accepts a typed range', () => {
    const onValueChange = vi.fn()
    render(<DatePicker label="Posting window" onValueChange={onValueChange} />)
    const input = screen.getByRole('textbox', { name: 'Posting window' })
    fireEvent.change(input, { target: { value: '14 Mar 2026 to 20 Mar 2026' } })
    fireEvent.blur(input)
    const [range] = onValueChange.mock.calls[0]!
    expect(range.start.getDate()).toBe(14)
    expect(range.end.getDate()).toBe(20)
    expect(range.end.getMonth()).toBe(2)
  })

  it('says when the end is before the start', () => {
    render(<DatePicker label="Posting window" />)
    const input = screen.getByRole('textbox', { name: 'Posting window' })
    fireEvent.change(input, { target: { value: '20 Mar 2026 to 14 Mar 2026' } })
    fireEvent.blur(input)
    expect(input.getAttribute('aria-invalid')).toBe('true')
    expect(screen.getByText('The end date is before the start date')).toBeTruthy()
  })

  it('picks a range from the keyboard and applies it', () => {
    const onValueChange = vi.fn()
    render(<DatePicker label="Posting window" defaultValue={{ start: new Date(2026, 2, 14), end: new Date(2026, 2, 14) }} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole('button', { name: 'Choose dates' }))
    const start = screen.getByRole('button', { name: /14 March 2026/ })
    expect(document.activeElement).toBe(start)
    fireEvent.keyDown(start, { key: 'Enter' })
    fireEvent.keyDown(screen.getByRole('grid'), { key: 'ArrowDown' })
    const end = screen.getByRole('button', { name: /21 March 2026/ })
    fireEvent.keyDown(end, { key: 'Enter' })
    expect(screen.getByText('8 days')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }))
    const [range] = onValueChange.mock.calls[0]!
    expect([range.start.getDate(), range.end.getDate()]).toEqual([14, 21])
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('rejects an impossible day and a date before minDate', () => {
    const onValueChange = vi.fn()
    render(<DatePicker label="Start date" mode="single" minDate={new Date(2026, 2, 10)} onValueChange={onValueChange} />)
    const input = screen.getByRole('textbox', { name: 'Start date' })
    fireEvent.change(input, { target: { value: '31 Feb 2026' } })
    fireEvent.blur(input)
    expect(onValueChange).not.toHaveBeenCalled()
    expect(input.getAttribute('aria-invalid')).toBe('true')
    fireEvent.change(input, { target: { value: '4 Mar 2026' } })
    fireEvent.blur(input)
    expect(onValueChange).not.toHaveBeenCalled()
    expect(screen.getByText('Pick a date on or after 10 Mar 2026')).toBeTruthy()
  })

  it('keeps Tab inside the calendar and closes on Escape', () => {
    render(<DatePicker label="Posting window" defaultValue={{ start: new Date(2026, 2, 14), end: new Date(2026, 2, 14) }} />)
    fireEvent.click(screen.getByRole('button', { name: 'Choose dates' }))
    const dialog = screen.getByRole('dialog', { name: 'Choose dates' })
    expect(dialog.getAttribute('aria-modal')).toBe('true')
    const apply = screen.getByRole('button', { name: 'Apply' })
    apply.focus()
    fireEvent.keyDown(dialog, { key: 'Tab' })
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Previous month' }))
    fireEvent.keyDown(dialog, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})

describe('FileUpload', () => {
  it('rejects files with a reason and passes the rest on', () => {
    const onAdd = vi.fn()
    const { container } = render(<FileUpload label="Brand assets" files={[]} onAdd={onAdd} accept=".png,.mp4" maxSize={200_000_000} />)
    const input = container.querySelector('input[type="file"]') as HTMLInputElement
    const ok = new File(['x'], 'logo.png', { type: 'image/png' })
    const wrong = new File(['x'], 'notes.pages', { type: '' })
    const big = new File(['x'], 'raw-footage.mp4', { type: 'video/mp4' })
    Object.defineProperty(big, 'size', { value: 500_000_000 })
    fireEvent.change(input, { target: { files: [ok, wrong, big] } })
    expect(onAdd).toHaveBeenCalledWith([ok])
    const alerts = screen.getAllByRole('alert').map((a) => a.textContent)
    expect(alerts).toEqual(["PAGES files can't be uploaded here.", 'Too large. The limit is 200 MB.'])
  })

  it('shows progress and labels row actions with the file name', () => {
    render(<FileUpload label="Brand assets" files={[{ id: '1', name: 'launch-reel.mp4', size: 128_000_000, progress: 64 }]} onAdd={() => {}} />)
    expect(screen.getByRole('progressbar', { name: 'Uploading launch-reel.mp4' }).getAttribute('aria-valuenow')).toBe('64')
    expect(screen.getByRole('button', { name: 'Cancel upload of launch-reel.mp4' })).toBeTruthy()
  })
})

describe('FormLayout', () => {
  it('groups sections under headings and announces the save state', () => {
    render(
      <FormLayout>
        <FormSection title="Campaign details" description="What creators see when they apply.">
          <TextField label="Campaign name" />
        </FormSection>
        <FormFooter saveState="saving"><button type="submit">Publish</button></FormFooter>
      </FormLayout>,
    )
    expect(screen.getByRole('group', { name: 'Campaign details' })).toBeTruthy()
    expect(screen.getByRole('heading', { level: 3, name: 'Campaign details' })).toBeTruthy()
    expect(screen.getByRole('status').textContent).toBe('Saving')
  })
})
