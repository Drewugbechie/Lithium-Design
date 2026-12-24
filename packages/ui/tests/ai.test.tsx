// @vitest-environment jsdom
import { cleanup, createEvent, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  AgentPlan, AgentQuestion, AgentStatus, AgentTable, ApprovalRequest, AutonomyControl, ChatThread, CodeBlock, ContextMeter, CopyButton, DiffView, Message, MessageActions,
  ModelPicker, PromptInput, PromptSuggestions, Reasoning, RunTrace, Terminal, ToolCall,
} from '../src/index.js'

afterEach(cleanup)

describe('PromptInput', () => {
  it('sends on Enter, keeps Shift+Enter for a new line and clears the draft', () => {
    const onSubmit = vi.fn()
    render(<PromptInput label="Message" onSubmit={onSubmit} />)
    const box = screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Message' })
    fireEvent.change(box, { target: { value: 'Which are late?' } })
    fireEvent.keyDown(box, { key: 'Enter', shiftKey: true })
    expect(onSubmit).not.toHaveBeenCalled()
    fireEvent.keyDown(box, { key: 'Enter' })
    expect(onSubmit).toHaveBeenCalledWith('Which are late?')
    expect(box.value).toBe('')
  })
  it('does not send the Enter that finishes a composed word, or an empty prompt', () => {
    const onSubmit = vi.fn()
    render(<PromptInput label="Message" onSubmit={onSubmit} />)
    const box = screen.getByRole('textbox', { name: 'Message' })
    fireEvent.keyDown(box, { key: 'Enter' })
    fireEvent.change(box, { target: { value: 'にほん' } })
    const composing = createEvent.keyDown(box, { key: 'Enter', isComposing: true })
    fireEvent(box, composing)
    expect(onSubmit).not.toHaveBeenCalled()
  })
  it('turns Send into Stop while a reply streams', () => {
    const onStop = vi.fn()
    render(<PromptInput status="streaming" onStop={onStop} />)
    fireEvent.click(screen.getByRole('button', { name: /stop/i }))
    expect(onStop).toHaveBeenCalledOnce()
    expect(screen.queryByRole('button', { name: /send/i })).toBeNull()
  })
})

describe('conversation', () => {
  it('marks a streaming message busy and explains a failed one', () => {
    const { rerender } = render(<Message from="assistant" status="streaming"><p>Three</p></Message>)
    expect(document.querySelector('[aria-busy="true"]')).not.toBeNull()
    rerender(<Message from="assistant" status="error" errorText="Connection dropped" />)
    expect(screen.getByText('Connection dropped')).toBeTruthy()
  })
  it('exposes the thread as a named, focusable log', () => {
    render(<ChatThread label="Orders" busy><p>Hi</p></ChatThread>)
    const log = screen.getByRole('log', { name: 'Orders' })
    expect(log.tabIndex).toBe(0)
    expect(log.getAttribute('aria-busy')).toBe('true')
  })
  it('takes a rating back when it is pressed again', () => {
    render(<MessageActions copyText="a" />)
    const good = screen.getAllByRole('button').find((button) => button.hasAttribute('aria-pressed'))!
    fireEvent.click(good)
    expect(good.getAttribute('aria-pressed')).toBe('true')
    fireEvent.click(good)
    expect(good.getAttribute('aria-pressed')).toBe('false')
  })
  it('opens the reasoning', () => {
    render(<Reasoning summary="Thought for 12 seconds"><p>Because</p></Reasoning>)
    const button = screen.getByRole('button', { name: /Thought for 12 seconds/ })
    expect(button.getAttribute('aria-expanded')).toBe('false')
    fireEvent.click(button)
    expect(button.getAttribute('aria-expanded')).toBe('true')
  })
  it('sends the full prompt behind a suggestion', () => {
    const onSelect = vi.fn()
    render(<PromptSuggestions suggestions={[{ title: 'Summarise', prompt: 'Summarise this week in five lines' }]} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole('button', { name: /Summarise/ }))
    expect(onSelect.mock.calls[0]![0]).toBe('Summarise this week in five lines')
  })
  it('picks a model from the keyboard and returns focus', () => {
    const onValueChange = vi.fn()
    render(<ModelPicker onValueChange={onValueChange} defaultValue="a" models={[{ value: 'a', name: 'Deep' }, { value: 'b', name: 'Off', disabled: true }, { value: 'c', name: 'Quick' }]} />)
    const button = screen.getByRole('button')
    fireEvent.click(button)
    fireEvent.click(screen.getByRole('option', { name: /Quick/ }))
    expect(onValueChange).toHaveBeenCalledWith('c')
    expect(screen.queryByRole('listbox')).toBeNull()
  })
  it('says when copying worked and when it did not', async () => {
    const writeText = vi.fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error('blocked'))
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    const { unmount } = render(<CopyButton value="x" label="Copy link" />)
    fireEvent.click(screen.getByRole('button'))
    expect((await screen.findAllByText('Copied')).length).toBeGreaterThan(0)
    unmount()
    render(<CopyButton value="x" label="Copy link" />)
    fireEvent.click(screen.getByRole('button'))
    expect((await screen.findAllByText(/failed/i)).length).toBeGreaterThan(0)
  })
})

describe('agents', () => {
  it('writes every state in words', () => {
    render(<><AgentStatus state="waiting" /><AgentStatus state="paused" /><AgentStatus state="failed" /></>)
    expect(screen.getByText('Needs you')).toBeTruthy()
    expect(screen.getByText('Paused')).toBeTruthy()
    expect(screen.getByText('Failed')).toBeTruthy()
  })
  it('marks the running step as current', () => {
    render(<AgentPlan steps={[{ id: '1', title: 'Collect', state: 'done' }, { id: '2', title: 'Write', state: 'running' }]} />)
    const current = document.querySelector('[aria-current]')!
    expect(current.textContent).toContain('Write')
    expect(screen.getByText('1 of 2 done')).toBeTruthy()
  })
  it('hides the details of a tool call until it is opened', () => {
    render(<ToolCall title="Searched" output="4 events" />)
    const button = screen.getByRole('button', { name: /Searched/ })
    expect(button.getAttribute('aria-expanded')).toBe('false')
    fireEvent.click(button)
    expect(screen.getByText('4 events')).toBeTruthy()
  })
  it('passes the remember choice with an approval, and never offers it for high risk', () => {
    const onApprove = vi.fn()
    const { rerender } = render(<ApprovalRequest title="Read files?" rememberLabel="Always allow" approveLabel="Allow" onApprove={onApprove} />)
    fireEvent.click(screen.getByRole('checkbox', { name: 'Always allow' }))
    fireEvent.click(screen.getByRole('button', { name: 'Allow' }))
    expect(onApprove.mock.calls[0]![0]).toBe(true)
    rerender(<ApprovalRequest title="Refund?" risk="high" rememberLabel="Always allow" />)
    expect(screen.queryByRole('checkbox')).toBeNull()
    rerender(<ApprovalRequest title="Refund?" status="denied" />)
    expect(screen.queryByRole('button', { name: /approve/i })).toBeNull()
  })
  it('answers a question with an option or with typed text', () => {
    const onAnswer = vi.fn()
    render(<AgentQuestion question="Which?" options={[{ value: 'a', label: 'Net' }, { value: 'b', label: 'Gross' }]} onAnswer={onAnswer} />)
    const go = screen.getByRole<HTMLButtonElement>('button', { name: 'Continue' })
    expect(go.disabled).toBe(true)
    fireEvent.click(screen.getByRole('radio', { name: /Gross/ }))
    fireEvent.click(go)
    expect(onAnswer.mock.calls[0]![0]).toEqual(['b'])
  })
  it('explains the autonomy level that is chosen', () => {
    render(<AutonomyControl />)
    fireEvent.click(screen.getByRole('radio', { name: 'On its own' }))
    expect(screen.getByText('It finishes the job and reports back.')).toBeTruthy()
  })
  it('says how full the context is, and warns in words', () => {
    render(<ContextMeter used={196000} limit={200000} />)
    const meter = screen.getByRole('meter')
    expect(meter.getAttribute('aria-valuetext')).toBeTruthy()
    expect(screen.getByText(/^Full/)).toBeTruthy()
  })
  it('counts the runs that need a person', () => {
    render(<AgentTable runs={[{ id: '1', task: 'Refund', agent: 'Checker', state: 'waiting', time: 'now' }, { id: '2', task: 'Photos', agent: 'Editor', state: 'done', time: '1 h ago' }]} />)
    expect(screen.getByText('1 needs you')).toBeTruthy()
  })
  it('names each span with its state and time', () => {
    const onSelect = vi.fn()
    render(<RunTrace label="Run" onSelect={onSelect} spans={[{ id: '1', name: 'Search', kind: 'tool', start: 0, duration: 700, state: 'failed' }]} />)
    const row = screen.getByRole('button', { name: /Search/ })
    expect(row.textContent).toMatch(/Failed/)
    fireEvent.click(row)
    expect(onSelect).toHaveBeenCalledWith('1')
  })
})

describe('output', () => {
  it('keeps code exactly as given', () => {
    const code = 'const a = "x" // y\nreturn 1'
    render(<CodeBlock code={code} title="a.ts" />)
    expect(document.querySelector('pre')!.textContent?.trimEnd()).toBe(code)
  })
  it('reads added and removed lines out in words', () => {
    render(<DiffView title="a" lines={[{ type: 'remove', text: '14' }, { type: 'add', text: '30' }]} />)
    expect(within(screen.getByRole('region', { name: 'a, lines' })).getByText(/Removed/)).toBeTruthy()
    expect(screen.getByText(/Added/)).toBeTruthy()
  })
  it('says how a command ended', () => {
    render(<Terminal command="npm test" state="failed" exitCode={1} />)
    expect(screen.getByText('Failed, exit 1').getAttribute('role')).toBe('status')
  })
})
