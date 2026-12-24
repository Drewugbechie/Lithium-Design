import Link from 'next/link'
import { Alert } from '@lithium-design/ui'
import { PageHeader, Section } from '../../../components/page-header'
import { counts } from '../../../lib/registry'

export const metadata = { title: 'Introduction' }

export default function DocsHome() {
  return (
    <article className="prose">
      <PageHeader overline="Get started" title="Introduction">
        <p>A design system for humans and AI.</p>
        <p>Lithium Design brings foundations, components and patterns into one lightweight, scalable system for design and code.</p>
        <p>It goes beyond traditional UI with a dedicated toolkit for AI experiences: conversations, agent workflows, human approvals, actions and generated outputs.</p>
      </PageHeader>

      <Alert tone="info" title={`All ${counts.built} components and patterns are built`}>
        They ship in <code>@lithium-design/ui</code>, each with a spec, live examples, accessibility notes and source you can copy into your own project.
      </Alert>

      <Section id="sources" title="Three sources, one answer">
        <p>Everything on this site is generated from the same three sources, so the docs, the JSON registry and the MCP server never disagree.</p>
        <ul>
          <li><strong>Tokens</strong> own every value: colour, type, spacing, radius, shadow, motion. They compile to CSS variables named <code>--li-*</code>, JSON and Figma variables.</li>
          <li><strong>Components</strong> own behaviour and props. Prop tables are extracted from the TypeScript source, never typed by hand.</li>
          <li><strong>The registry</strong> owns meaning: when to use a component, what to avoid, accessibility rules and how pieces fit together.</li>
        </ul>
      </Section>

      <Section id="paths" title="Pick your path">
        <div className="link-cards">
          <Link href="/docs/installation" className="link-card"><strong>Install the packages</strong><span>React components and tokens in a few lines.</span></Link>
          <Link href="/docs/components#cat-AI-agents" className="link-card"><strong>Design an AI product</strong><span>Chat, agent plans, approvals, traces and output.</span></Link>
          <Link href="/docs/components" className="link-card"><strong>Browse components</strong><span>Live previews, props, copyable code and source.</span></Link>
          <Link href="/docs/ai-agents" className="link-card"><strong>Point an agent at it</strong><span>llms.txt, registry JSON and intent search.</span></Link>
          <Link href="/docs/mcp" className="link-card"><strong>Connect over MCP</strong><span>Let Claude, Cursor or any MCP client query the system.</span></Link>
        </div>
      </Section>

      <Section id="principles" title="Principles">
        <ul>
          <li><strong>Calm by default.</strong> Neutral surfaces and one confident blue. Data carries the colour, chrome stays quiet.</li>
          <li><strong>Accessible as built.</strong> Native elements first, WCAG 2.2 AA contrast checked in tests, keyboard support in every interactive part.</li>
          <li><strong>One fact, one owner.</strong> Nothing is described twice, so nothing drifts.</li>
        </ul>
      </Section>
    </article>
  )
}
