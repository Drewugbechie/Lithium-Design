import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Alert, StatusChip } from '@lithium-design/ui'
import { examples } from '../../../../../../../packages/ui/examples'
import { CodeBlock } from '../../../../../components/code-block'
import { CopyButton } from '../../../../../components/copy-button'
import { AnatomyFigure } from '../../../../../components/anatomy-figure'
import { anatomy } from '../../../../../lib/anatomy'
import { Explorer } from '../../../../../components/explorer'
import { Pinned, StateCell } from '../../../../../components/state-cell'
import { Inline } from '../../../../../components/inline'
import { Section } from '../../../../../components/page-header'
import { promptFor, registry, siteUrl } from '../../../../../lib/registry'
import { specs } from '../../../../../specs'
import type { Cell } from '../../../../../specs/types'

// Components whose layout depends on width get a stage you can drag narrower; the rest sit centred
const resizable = new Set([
  'accordion', 'action-card', 'alert', 'banner', 'bar-chart', 'card', 'data-table', 'description-list', 'detail-view', 'dot-matrix-chart', 'empty-state',
  'error-state', 'file-upload', 'form-layout', 'hex-mosaic', 'kanban-card', 'legend-list', 'metric-card', 'mobile-tab-bar', 'notification-list', 'page-header',
  'pagination', 'progress-bar', 'radio-group', 'selection-card', 'sidebar', 'skeleton', 'stacked-bar-chart', 'stepper', 'tabs', 'text-field', 'textarea',
  'tick-progress', 'widget-card', 'icon-picker', 'theme-picker',
  'agent-card', 'agent-flow', 'agent-plan', 'agent-question', 'agent-table', 'approval-request', 'artifact-panel', 'assistant-panel', 'autonomy-control',
  'carousel', 'chat-thread', 'code-block', 'comment', 'connector-card', 'context-meter', 'diff-view', 'event-calendar', 'footer', 'funnel-chart', 'generated-image',
  'heatmap', 'lightbox', 'line-chart', 'list', 'memory-list', 'message', 'pricing-card', 'prompt-input', 'prompt-suggestions', 'reasoning', 'response-compare',
  'run-trace', 'settings-list', 'split-view', 'tag-input', 'terminal', 'timeline', 'tool-call', 'top-bar', 'transfer-list', 'usage-card',
])
// Of those, the ones whose layout changes at a breakpoint also get the phone, tablet and desktop presets
const breakpoints = new Set(['action-card', 'card', 'data-table', 'detail-view', 'form-layout', 'kanban-card', 'metric-card', 'page-header', 'pagination', 'selection-card', 'stepper', 'widget-card',
  'agent-flow', 'agent-table', 'autonomy-control', 'carousel', 'event-calendar', 'footer', 'pricing-card', 'prompt-suggestions', 'response-compare', 'run-trace', 'split-view', 'top-bar', 'transfer-list'])

const cellKey = (cell: Cell, index: number) => `${index}-${cell.label}`

export function generateStaticParams() {
  return registry.resources.map((resource) => ({ id: resource.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const resource = registry.resources.find((item) => item.id === id)
  return resource ? { title: resource.title, description: resource.summary } : {}
}

const List = ({ items }: { items: string[] | undefined }) => items?.length ? <ul>{items.map((item) => <li key={item}><Inline text={item} /></li>)}</ul> : null

export default async function ComponentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const resource = registry.resources.find((item) => item.id === id)
  if (!resource) notFound()
  const contract = resource.contract
  const spec = specs[resource.id]
  const related = resource.relations
    .map((relation) => ({ ...relation, target: registry.resources.find((item) => item.id === relation.target) }))
    .filter((relation) => relation.target)

  return (
    <article className="component-page">
      <header className="page-header">
        <p className="eyebrow">{resource.category}</p>
        <div className="title-row">
          <h1>{resource.title}</h1>
          {!resource.implemented && <StatusChip status="unknown" appearance="soft" size="sm">Planned</StatusChip>}
        </div>
        <div className="page-lede"><p>{resource.summary}</p></div>
        <div className="page-actions">
          <CopyButton className="copy-primary" text={promptFor(resource)} label={resource.implemented ? 'Copy prompt' : 'Copy build prompt'} />
          {installImport(resource.installation?.importStatement)}
          <a className="li-button" data-variant="ghost" data-size="sm" href={`/registry/v1/resources/${resource.id}.json`}>View JSON</a>
          {resource.figma
            ? <a className="li-button" data-variant="ghost" data-size="sm" href={`https://www.figma.com/design/${resource.figma.fileKey}?node-id=${resource.figma.nodeId.replace(':', '-')}`} target="_blank" rel="noreferrer">Open in Figma</a>
            : null}
        </div>
      </header>

      {!resource.implemented ? (
        <Alert tone="warning" title="Designed, not built yet">
          This {resource.kind} is specified in the Lithium Design canvas and registry but is not in <code>@lithium-design/ui</code> yet. Copy the build prompt and your agent can build it to spec with Lithium Design tokens.
        </Alert>
      ) : null}

      {resource.examples.length > 0 ? (
        <Section id="examples" title="Examples">
          <Explorer
            label={`${resource.title} examples`}
            resizable={resizable.has(resource.id)}
            presets={breakpoints.has(resource.id)}
            items={resource.examples.map((example) => {
              const Example = examples[example.id]
              return {
                id: example.id,
                label: example.title,
                preview: Example ? <Example /> : null,
                code: <CodeBlock label={example.sourcePath.split('/').pop()} code={example.code} />,
              }
            })}
          />
        </Section>
      ) : null}

      {spec?.variants?.length ? (
        <Section id="variants" title="Variants">
          <Explorer
            label={`${resource.title} variants`}
            resizable={resizable.has(resource.id)}
            items={spec.variants.map((cell, index) => ({ id: cellKey(cell, index), label: cell.label, preview: cell.force || cell.open ? <Pinned force={cell.force} target={cell.target} open={cell.open} minHeight={cell.minHeight}>{cell.node}</Pinned> : cell.node }))}
          />
        </Section>
      ) : null}

      {spec?.states?.length ? (
        <Section id="states" title="States">
          <p className="muted">Every state, pinned in place so you can compare them side by side.</p>
          <div className="state-grid" data-columns={spec.columns}>
            {spec.states.map((cell, index) => (
              <StateCell key={cellKey(cell, index)} label={cell.label} force={cell.force} target={cell.target} open={cell.open} typed={cell.typed} wide={cell.wide} minHeight={cell.minHeight}>{cell.node}</StateCell>
            ))}
          </div>
        </Section>
      ) : null}

      {anatomyFor(resource.id) ? (
        <Section id="anatomy" title="Anatomy">
          <AnatomyFigure id={resource.id} title={resource.title} />
        </Section>
      ) : null}

      {resource.installation ? (
        <Section id="installation" title="Installation">
          <CodeBlock label="Terminal" code={resource.installation.command} />
          <CodeBlock label="Once, at your app root" code={resource.installation.setup.join('\n')} />
          <CodeBlock label="Import" code={resource.installation.importStatement} />
          {contract?.clientComponent ? <p className="muted">This is a client component (it uses state). In the Next.js App Router you can still render it from server components.</p> : null}
        </Section>
      ) : null}

      {contract ? (
        <Section id="api" title="API">
          {contract.description ? <p><Inline text={contract.description} /></p> : null}
          <div className="table-scroll">
            <table className="doc-table props-table">
              <thead><tr><th scope="col" style={{ width: '18%' }}>Prop</th><th scope="col" style={{ width: '27%' }}>Type</th><th scope="col" style={{ width: '13%' }}>Default</th><th scope="col" style={{ width: '42%' }}>Description</th></tr></thead>
              <tbody>
                {contract.props.map((prop) => (
                  <tr key={prop.name}>
                    <td><code>{prop.name}</code>{prop.required ? <span className="required-mark"> required</span> : null}</td>
                    <td><code className="type">{prop.type}</code></td>
                    <td>{prop.defaultValue ? <code>{prop.defaultValue}</code> : <span className="muted">None</span>}</td>
                    <td>{prop.description ? <Inline text={prop.description} /> : null}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {contract.extends ? <p className="muted">Also accepts every attribute of <code>{contract.extends}</code>.</p> : null}
          {contract.parts.length > 0 ? <p className="muted">Parts exported with it: {contract.parts.map((part, index) => <span key={part}>{index ? ', ' : ''}<code>{part}</code></span>)}.</p> : null}
        </Section>
      ) : null}

      <Section id="usage" title="Usage">
        <div className="usage-grid">
          <div className="usage-card" data-tone="do"><h3>Use it for</h3><List items={resource.discovery.useFor} /></div>
          <div className="usage-card" data-tone="dont"><h3>Not for</h3><List items={resource.discovery.avoidFor} /></div>
        </div>
        <h3>Design</h3>
        <List items={resource.guidance.design} />
        <h3>Implementation</h3>
        <List items={resource.guidance.implementation} />
        <h3>Common mistakes</h3>
        <List items={resource.guidance.commonMistakes} />
      </Section>

      <Section id="accessibility" title="Accessibility">
        <List items={resource.accessibility.requirements} />
        {resource.accessibility.keyboard ? (<><h3>Keyboard</h3><List items={resource.accessibility.keyboard} /></>) : null}
        {resource.accessibility.dynamicContent ? (<><h3>Dynamic content</h3><List items={resource.accessibility.dynamicContent} /></>) : null}
      </Section>

      {related.length > 0 ? (
        <Section id="related" title="Related">
          <ul className="related-list">
            {related.map((relation) => (
              <li key={`${relation.type}-${relation.target?.id}`}>
                <span className="muted">{relation.type[0]?.toUpperCase()}{relation.type.slice(1).replace(/-/g, ' ')}</span>
                <Link href={`/docs/components/${relation.target?.id}`}>{relation.target?.title}</Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {resource.source ? (
        <Section id="source" title="Source">
          <p className="muted">Prefer to own the code? Copy this file into your project along with <code>@lithium-design/ui/styles.css</code>.</p>
          <details className="source-details">
            <summary>Show {resource.source.path}</summary>
            <CodeBlock label={resource.source.path} code={resource.source.code} copyLabel="Copy source" />
          </details>
        </Section>
      ) : null}

      <Section id="agents" title="For agents">
        <CodeBlock label="Registry" code={`${siteUrl}/registry/v1/resources/${resource.id}.json`} />
        <CodeBlock label="MCP" code={`get_component({ "id": "${resource.id}" })`} />
      </Section>
    </article>
  )
}

const anatomyFor = (id: string) => anatomy[id]

function installImport(statement: string | undefined) {
  return statement ? <CopyButton text={statement} label="Copy import" /> : null
}
