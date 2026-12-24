/* eslint-disable @next/next/no-img-element -- static brand images, already sized and compressed */
import Link from 'next/link'
import { Card, CardBody, Tray } from '@lithium-design/ui'
import { counts, registry } from '../../lib/registry'
import { tokenCount } from '../../lib/tokens'
import { CodeBlock } from '../../components/code-block'
import { Logo } from '../../components/brand'

const reasons = [
  {
    title: 'Lightweight',
    body: 'Plain CSS that reads design tokens. No runtime styling, no lock-in, nothing to configure.',
  },
  {
    title: 'Scalable',
    body: `From a first MVP to an enterprise product: ${counts.built} components, two themes, one set of tokens.`,
  },
  {
    title: 'Consistent',
    body: 'Every component reads the same foundations, so your product looks like one product. A theme change is one edit.',
  },
  {
    title: 'Ready for agents',
    body: 'A JSON registry, llms.txt and an MCP server let coding agents use the system exactly as it is documented.',
  },
]

const steps = [
  {
    title: 'Install the packages',
    body: 'Two packages: the components and the tokens they read.',
    code: { label: 'Terminal', code: 'npm install @lithium-design/ui @lithium-design/tokens' },
  },
  {
    title: 'Load the foundations',
    body: 'Import both stylesheets once, at the root of your app. Colour, type and spacing come with them.',
    code: { label: 'app/layout.tsx', code: "import '@lithium-design/tokens/theme.css'\nimport '@lithium-design/ui/styles.css'" },
  },
  {
    title: 'Assemble with components',
    body: 'Start with the foundations, build screens from components, and reach for patterns when a layout repeats.',
    code: { label: 'page.tsx', code: "import { Button, StatusChip } from '@lithium-design/ui'" },
  },
  {
    title: 'Stay consistent',
    body: 'Use an existing component before you create a new one. Search the registry, or ask your agent to.',
  },
]

const paths = [
  { title: 'For product teams', body: 'Every component with live previews, props, accessibility notes and copyable source.', href: '/docs/components', cta: 'Browse components' },
  { title: 'For designers', body: 'Colour, type, spacing, motion and accessibility rules, with every value exported for Figma variables.', href: '/docs/foundations/colour', cta: 'See foundations' },
  { title: 'For AI agents', body: 'Start at /llms.txt. Read exact specs from the JSON registry, search by intent, or connect over MCP.', href: '/docs/ai-agents', cta: 'Agent guide' },
]

export default function Home() {
  const featured = ['prompt-input', 'agent-plan', 'approval-request', 'run-trace', 'button', 'data-table', 'line-chart', 'dialog'].flatMap((id) => registry.resources.filter((item) => item.id === id))
  return (
    <main id="content" className="home">
      <section className="home-hero" aria-labelledby="home-title">
        <p className="eyebrow">Lithium Design · v0.1</p>
        <h1 id="home-title">Lightweight by nature. Built&nbsp;to&nbsp;scale.</h1>
        <p className="lede">A modern design system for design and code. Calm components, a full set for AI products and agents, and a machine-readable registry help you, and the agents you work with, build consistent interfaces at the speed of light.</p>
        <div className="home-actions">
          <Link className="li-button" data-variant="ink" data-size="lg" href="/docs">Get started</Link>
          <Link className="li-button" data-variant="secondary" data-size="lg" href="/docs/components">Browse components</Link>
        </div>
      </section>

      <figure className="home-banner">
        <img src="/brand/silk.webp" alt="" width={2400} height={1350} fetchPriority="high" />
        <div className="home-banner-glass">
          <Logo size={64} />
        </div>
        <figcaption className="li-visually-hidden">The Lithium Design logo on a soft silver wave</figcaption>
      </figure>

      <Tray columns={4} className="home-stats" role="group" aria-label="What is inside">
        {[
          ['Components and patterns', counts.built],
          ['Design tokens', tokenCount],
          ['Themes', 2],
          ['WCAG level', '2.2 AA'],
        ].map(([label, value]) => (
          <Card key={String(label)}>
            <CardBody>
              <div className="stat-value">{value}</div>
              <div className="stat-label">{label}</div>
            </CardBody>
          </Card>
        ))}
      </Tray>

      <section className="home-about" aria-labelledby="about-title">
        <div>
          <p className="eyebrow">What is Lithium Design?</p>
          <h2 id="about-title">Interfaces, built like chemistry.</h2>
          <p>Lithium is the lightest metal. Lithium Design takes the same idea to interfaces: a small set of foundations, like colour, type, spacing and motion, bond into components. Components combine into patterns. Every piece is built from the ones below it, so the whole stays light and consistent.</p>
          <p>Whether you are shipping a first MVP or scaling an enterprise product, you get the visual language, the components and the design tokens you need, without the bloat.</p>
        </div>
        <img className="home-about-image" src="/brand/lithium-element.webp" alt="A brushed-metal periodic table tile for lithium, Li, atomic number 3, beside raw lithium nuggets" width={1600} height={1199} loading="lazy" />
      </section>

      <section className="home-reasons" aria-labelledby="reasons-title">
        <div className="section-head">
          <h2 id="reasons-title">Why Lithium Design</h2>
        </div>
        <ul className="reason-grid">
          {reasons.map((reason, index) => (
            <li key={reason.title} className="reason">
              <span className="reason-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3>{reason.title}</h3>
              <p>{reason.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-steps" aria-labelledby="steps-title">
        <div className="section-head">
          <h2 id="steps-title">How to use Lithium Design</h2>
          <Link href="/docs/installation" className="text-link">Full installation guide →</Link>
        </div>
        <ol className="step-list">
          {steps.map((step) => (
            <li key={step.title} className="step">
              <div className="step-text">
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
              {step.code ? <CodeBlock label={step.code.label} code={step.code.code} /> : <Link href="/docs/components" className="text-link step-link">Search the components →</Link>}
            </li>
          ))}
        </ol>
      </section>

      <section className="home-paths" aria-labelledby="paths-title">
        <div className="section-head">
          <h2 id="paths-title">Start where you work</h2>
        </div>
        <div className="home-grid">
          {paths.map((path) => (
            <Card key={path.title} radius="lg">
              <CardBody className="audience-card">
                <h3>{path.title}</h3>
                <p>{path.body}</p>
                <Link href={path.href} className="text-link">{path.cta} →</Link>
              </CardBody>
            </Card>
          ))}
        </div>
      </section>

      <section className="home-components" aria-labelledby="built-title">
        <div className="section-head">
          <h2 id="built-title">Built and ready</h2>
          <Link href="/docs/components" className="text-link">All {counts.total} components and patterns →</Link>
        </div>
        <ul className="component-grid">
          {featured.map((item) => (
            <li key={item.id}>
              <Link href={`/docs/components/${item.id}`} className="component-tile">
                <span className="component-tile-title">{item.title}</span>
                <span className="component-tile-summary">{item.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
