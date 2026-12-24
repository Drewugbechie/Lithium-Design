'use client'

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { SegmentedControl, Tab, TabList, TabPanel, Tabs } from '@lithium-design/ui'

export type ExplorerItem = { id: string; label: string; preview: ReactNode; code?: ReactNode }

const PRESETS = [
  { value: 'mobile', label: 'Mobile', width: 375 },
  { value: 'tablet', label: 'Tablet', width: 768 },
  { value: 'desktop', label: 'Desktop', width: 1280 },
] as const
const MIN = 320
const STEP = 16
// While dragging, the width snaps to a preset or to the full width when it comes this close
const SNAP = 24

// The site theme, read from <html data-theme>, so a stage can follow it until someone picks one
function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}
const siteTheme = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

/**
 * One stage for a component's examples or variants: pick one, switch between preview and code, try it in
 * light or dark, and, where layout depends on width, drag the stage narrower. The stage is a size container,
 * so the component's container queries respond to it exactly as they would in an app.
 */
export function Explorer({ items, label, resizable = false, presets = false }: { items: ExplorerItem[]; label: string; resizable?: boolean; presets?: boolean }) {
  const [selected, setSelected] = useState(items[0]?.id ?? '')
  const [view, setView] = useState('preview')
  const [theme, setTheme] = useState<'light' | 'dark' | null>(null)
  const site = useSyncExternalStore(subscribeTheme, siteTheme, () => 'light')
  const item = items.find((entry) => entry.id === selected) ?? items[0]
  const hasCode = items.some((entry) => entry.code)
  if (!item) return null

  const several = items.length > 1
  const bar = (
    <div className="explorer-bar">
      {several ? (
        <TabList aria-label={label} className="explorer-picker">
          {items.map((entry) => <Tab key={entry.id} value={entry.id}>{entry.label}</Tab>)}
        </TabList>
      ) : <p className="explorer-title">{item.label}</p>}
      <div className="explorer-tools">
        <SegmentedControl
          aria-label="Preview theme"
          value={theme ?? site}
          onValueChange={(value) => setTheme(value === site ? null : (value as 'light' | 'dark'))}
          options={[{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]}
        />
        {hasCode ? (
          <SegmentedControl aria-label="Show" value={view} onValueChange={setView} options={[{ value: 'preview', label: 'Preview' }, { value: 'code', label: 'Code' }]} />
        ) : null}
      </div>
    </div>
  )
  const body = view === 'code' && item.code ? (
    <div className="explorer-code">{item.code}</div>
  ) : (
    <Stage key={item.id} theme={theme} resizable={resizable} presets={presets} title={item.label}>{item.preview}</Stage>
  )

  if (!several) return <div className="explorer">{bar}{body}</div>
  return (
    <Tabs value={item.id} defaultValue={item.id} onValueChange={setSelected} variant="pill" className="explorer">
      {bar}
      {/* The preview holds its own controls, so the panel needs no tab stop of its own */}
      <TabPanel value={item.id} tabIndex={undefined}>{body}</TabPanel>
    </Tabs>
  )
}

function Stage({ children, theme, resizable, presets, title }: { children: ReactNode; theme: 'light' | 'dark' | null; resizable: boolean; presets: boolean; title: string }) {
  const themed = theme ? { 'data-theme': theme, style: { colorScheme: theme } } : {}
  if (!resizable) {
    return <div className="explorer-stage" {...themed}><div className="explorer-centre">{children}</div></div>
  }
  return <ResizableStage themed={themed} presets={presets} title={title}>{children}</ResizableStage>
}

function ResizableStage({ children, themed, presets, title }: { children: ReactNode; themed: object; presets: boolean; title: string }) {
  const areaRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const [available, setAvailable] = useState(0)
  const [width, setWidth] = useState<number | null>(null)
  const [height, setHeight] = useState<number | null>(null)
  const [dragging, setDragging] = useState(false)
  const drag = useRef<{ x: number; start: number } | null>(null)

  useLayoutEffect(() => {
    const area = areaRef.current
    if (!area) return
    setAvailable(Math.floor(area.clientWidth))
    const observer = new ResizeObserver(([entry]) => setAvailable(Math.floor(entry?.contentRect.width ?? area.clientWidth)))
    observer.observe(area)
    return () => observer.disconnect()
  }, [])

  const logical = width ?? available
  const scale = available && logical > available ? available / logical : 1

  // Only a scaled stage needs its height measured: scaling does not change the space it takes up
  useEffect(() => {
    const inner = innerRef.current
    if (!inner || scale === 1) {
      setHeight(null)
      return
    }
    const observer = new ResizeObserver(() => setHeight(inner.offsetHeight))
    observer.observe(inner)
    return () => observer.disconnect()
  }, [scale])

  const preset = PRESETS.find((p) => p.width === width)?.value ?? ''
  const clamp = (w: number) => Math.round(Math.min(Math.max(MIN, w), Math.max(MIN, available)))

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { x: event.clientX, start: Math.min(logical, available) }
    setDragging(true)
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return
    // The stage is centred, so each pixel of drag grows it on both sides
    const next = clamp(drag.current.start + (event.clientX - drag.current.x) * 2)
    // The nearest target wins, so dragging back out always reaches the full width, even when a preset sits just inside it
    const targets = presets ? [available, ...PRESETS.map((p) => p.width).filter((w) => w < available)] : [available]
    const nearest = targets.reduce((best, target) => (Math.abs(target - next) < Math.abs(best - next) ? target : best))
    const snap = Math.abs(nearest - next) <= SNAP ? nearest : undefined
    setWidth(snap === available ? null : snap ?? next)
  }
  const onPointerUp = () => {
    drag.current = null
    setDragging(false)
  }
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? STEP * 4 : STEP
    const current = Math.min(logical, available)
    const next =
      event.key === 'ArrowLeft' ? current - step
      : event.key === 'ArrowRight' ? current + step
      : event.key === 'Home' ? MIN
      : event.key === 'End' ? available
      : null
    if (next === null) return
    event.preventDefault()
    // Back at the full width, follow the page again instead of keeping a fixed number
    setWidth(clamp(next) >= available ? null : clamp(next))
  }

  return (
    <div className="explorer-stage" data-resizable="" data-dragging={dragging || undefined} {...themed}>
      <div className="resize-bar">
        <p className="resize-hint">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M3 12h18" />
          </svg>
          {presets ? 'Drag the handle to resize. It snaps to mobile and tablet' : 'Drag the handle to resize'}
        </p>
        <div className="resize-controls">
          <span className="resize-size" aria-live="polite">
            {Math.round(logical)} px{scale < 1 ? <span className="resize-scale"> · {Math.round(scale * 100)}%</span> : null}
          </span>
          {presets ? (
            <SegmentedControl
              aria-label={`${title} width`}
              value={preset}
              onValueChange={(value) => setWidth(PRESETS.find((p) => p.value === value)?.width ?? null)}
              options={PRESETS.map((p) => ({ value: p.value, label: p.label }))}
            />
          ) : null}
          {width !== null ? <button type="button" className="resize-fit" onClick={() => setWidth(null)}>Fit</button> : null}
        </div>
      </div>
      <div ref={areaRef} className="resize-area">
        <div className="resize-frame" style={{ width: available ? logical * scale : undefined, height: height === null ? undefined : height * scale }}>
          <div ref={innerRef} className="resize-inner" style={{ width: available ? logical : undefined, transform: scale < 1 ? `scale(${scale})` : undefined }}>
            {children}
          </div>
          <div
            className="resize-handle"
            role="separator"
            tabIndex={0}
            aria-orientation="vertical"
            aria-label="Resize preview"
            aria-valuemin={MIN}
            aria-valuemax={available}
            aria-valuenow={Math.round(Math.min(logical, available))}
            aria-valuetext={`${Math.round(logical)} pixels wide`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onKeyDown={onKeyDown}
          >
            <span />
          </div>
        </div>
      </div>
    </div>
  )
}
