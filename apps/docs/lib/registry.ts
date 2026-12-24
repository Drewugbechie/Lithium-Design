import registry from '@lithium-design/registry/data'
import type { PublishedResource } from '@lithium-design/registry'

export { registry }

/**
 * How the library is laid out, in the sidebar and on All components. AI comes first because it is what Lithium Design is
 * for; then the order an interface is built in: act, fill in, move around, show, tell. Within a group, the pieces
 * people reach for first lead. Anything not listed here still appears, after the rest of its group.
 */
const layout: Record<string, string[]> = {
  'AI conversation': ['prompt-input', 'message', 'chat-thread', 'message-actions', 'thinking-indicator', 'reasoning', 'citation', 'attachment', 'prompt-suggestions', 'model-picker', 'voice-input', 'conversation-list', 'assistant-panel', 'response-compare'],
  'AI agents': ['agent-status', 'agent-card', 'agent-table', 'agent-plan', 'tool-call', 'approval-request', 'agent-question', 'autonomy-control', 'agent-flow', 'run-trace', 'context-meter', 'usage-card', 'memory-list', 'connector-card'],
  'AI output': ['artifact-panel', 'code-block', 'diff-view', 'terminal', 'generated-image'],
  'Actions': ['button', 'icon-button', 'split-button', 'toggle-button', 'copy-button', 'suggestion-chip', 'toolbar'],
  'Forms': ['form-layout', 'text-field', 'textarea', 'number-field', 'search-field', 'password-field', 'pin-input', 'select', 'combobox', 'tag-input', 'date-picker', 'time-picker', 'color-picker', 'slider', 'rating', 'file-upload', 'inline-edit'],
  'Selection': ['checkbox', 'radio-group', 'switch', 'segmented-control', 'selection-card', 'filter-chip', 'input-chip', 'transfer-list', 'icon-picker', 'theme-picker'],
  'Navigation': ['top-bar', 'sidebar', 'page-header', 'tabs', 'breadcrumbs', 'link', 'pagination', 'stepper', 'accordion', 'tree-view', 'anchor-nav', 'command-menu', 'mobile-tab-bar', 'footer'],
  'Overlays': ['dialog', 'sheet', 'create-sheet', 'popover', 'menu', 'context-menu', 'tooltip', 'hover-card', 'tour', 'lightbox'],
  'Layout': ['card', 'detail-view', 'split-view', 'scroll-area', 'carousel', 'divider'],
  'Data display': ['data-table', 'list', 'description-list', 'legend-list', 'metric-card', 'widget-card', 'action-card', 'kanban-card', 'avatar', 'delta', 'tick-progress', 'timeline', 'event-calendar', 'comment', 'keyboard-key'],
  'Charts': ['line-chart', 'bar-chart', 'stacked-bar-chart', 'sparkline', 'ring-chart', 'gauge', 'funnel-chart', 'heatmap', 'dot-matrix-chart', 'hex-mosaic'],
  'Status and feedback': ['status-chip', 'badge', 'alert', 'banner', 'toast', 'notification-list'],
  'Loading and states': ['spinner', 'skeleton', 'progress-bar', 'empty-state', 'error-state'],
  'Page patterns': ['sign-in-form', 'settings-list', 'pricing-card', 'consent-banner'],
}

export type NavItem = { href: string; label: string; planned?: boolean; keywords?: string }
export type NavGroup = { title: string; items: NavItem[] }

const last = (index: number) => (index < 0 ? Infinity : index)
const rank = (list: string[], a: string, b: string) => {
  const [first, second] = [last(list.indexOf(a)), last(list.indexOf(b))]
  return first === second ? 0 : first - second
}

/** Components and patterns together, by what they are for. */
export const componentGroups = [...new Set(registry.resources.map((item) => item.category))]
  .sort((a, b) => rank(Object.keys(layout), a, b) || a.localeCompare(b))
  .map((category) => ({
    category,
    items: registry.resources
      .filter((item) => item.category === category)
      .sort((a, b) => rank(layout[category] ?? [], a.id, b.id) || a.title.localeCompare(b.title)),
  }))

export const foundationPages = [
  { slug: 'colour', title: 'Colour' },
  { slug: 'typography', title: 'Typography' },
  { slug: 'spacing', title: 'Spacing, size and radius' },
  { slug: 'elevation', title: 'Elevation, borders and layers' },
  { slug: 'motion', title: 'Motion and states' },
  { slug: 'theming', title: 'Theming and breakpoints' },
  { slug: 'accessibility', title: 'Accessibility' },
  { slug: 'voice', title: 'Voice and formatting' },
] as const

const toItem = (resource: PublishedResource): NavItem => ({
  href: `/docs/components/${resource.id}`,
  label: resource.title,
  planned: !resource.implemented,
  keywords: [resource.id, resource.category, ...resource.discovery.keywords].join(' '),
})

export const navigation: NavGroup[] = [
  {
    title: 'Get started',
    items: [
      { href: '/docs', label: 'Introduction' },
      { href: '/docs/installation', label: 'Installation' },
      { href: '/docs/ai-agents', label: 'For AI agents' },
      { href: '/docs/mcp', label: 'MCP server' },
    ],
  },
  { title: 'Foundations', items: foundationPages.map((page) => ({ href: `/docs/foundations/${page.slug}`, label: page.title })) },
  ...componentGroups.map(({ category, items }) => ({ title: category, items: items.map(toItem) })),
]

export const counts = {
  built: registry.resources.filter((item) => item.implemented).length,
  planned: registry.resources.filter((item) => !item.implemented).length,
  total: registry.resources.length,
}

const bullets = (items: string[] | undefined) => (items ?? []).map((item) => `- ${item}`).join('\n')

/** A self-contained prompt a person can paste into any coding agent. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, '')

export function promptFor(resource: PublishedResource) {
  const common = [
    `Accessibility:\n${bullets(resource.accessibility.requirements)}${resource.accessibility.keyboard ? `\nKeyboard:\n${bullets(resource.accessibility.keyboard)}` : ''}`,
    `Design guidance:\n${bullets(resource.guidance.design)}`,
    `Avoid:\n${bullets(resource.guidance.commonMistakes)}`,
    `Full spec as JSON: ${siteUrl}/registry/v1/resources/${resource.id}.json`,
  ]
  if (resource.implemented && resource.contract && resource.installation) {
    const props = resource.contract.props
      .map((prop) => `- ${prop.name}${prop.required ? '' : '?'}: ${prop.type}${prop.defaultValue ? ` = ${prop.defaultValue}` : ''}${prop.description ? `. ${prop.description}` : ''}`)
      .join('\n')
    return [
      `Use the Lithium Design ${resource.title} component. ${resource.summary}`,
      `Install: ${resource.installation.command}`,
      `Import the styles once at the app root:\n${resource.installation.setup.join('\n')}`,
      `Import: ${resource.installation.importStatement}`,
      `Props${resource.contract.extends ? ` (also accepts ${resource.contract.extends})` : ''}:\n${props}`,
      ...common,
      resource.examples[0] ? `Example:\n${resource.examples[0].code}` : '',
    ].filter(Boolean).join('\n\n')
  }
  return [
    `Build a ${resource.title} for a product that uses Lithium Design. ${resource.summary}`,
    'Lithium Design is not shipping this component yet, so build it in the project. Use only Lithium Design CSS variables (--li-*) for colour, type, spacing, radius, shadow and motion. Load them with @lithium-design/tokens/theme.css.',
    `Use it for:\n${bullets(resource.discovery.useFor)}\nDo not use it for:\n${bullets(resource.discovery.avoidFor)}`,
    `Implementation notes:\n${bullets(resource.guidance.implementation)}`,
    ...common,
  ].join('\n\n')
}
