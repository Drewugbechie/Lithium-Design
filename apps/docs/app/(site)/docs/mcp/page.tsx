import { CodeBlock } from '../../../../components/code-block'
import { PageHeader, Section } from '../../../../components/page-header'

export const metadata = { title: 'MCP server' }

const tools = [
  ['search_components', 'query, implemented?', 'Find components and patterns by intent. Returns IDs, titles, summaries and scores.'],
  ['get_component', 'id', 'The full spec: props, variants, examples, install steps, accessibility, guidance and source.'],
  ['list_components', 'category?, kind?, implemented?', 'Everything in the registry, optionally filtered.'],
  ['get_tokens', 'format?, group?', 'Design tokens as CSS variables or JSON, optionally narrowed to a group such as color or space.'],
  ['get_guidelines', 'none', 'Rules for building with Lithium Design: tokens only, accessibility, voice and formatting.'],
]

export default function Mcp() {
  return (
    <article className="prose">
      <PageHeader overline="Get started" title="MCP server">
        <p>The <code>@lithium-design/mcp</code> package runs a Model Context Protocol server over stdio. Any MCP client, including Claude Code, Claude Desktop and Cursor, can then search the system and read exact component specs while it writes code.</p>
      </PageHeader>
      <Section id="tools" title="Tools">
        <div className="table-scroll"><table className="doc-table">
          <thead><tr><th scope="col" style={{ width: '26%' }}>Tool</th><th scope="col" style={{ width: '24%' }}>Arguments</th><th scope="col" style={{ width: '50%' }}>Returns</th></tr></thead>
          <tbody>{tools.map(([name, args, body]) => <tr key={name}><td><code>{name}</code></td><td><code>{args}</code></td><td>{body}</td></tr>)}</tbody>
        </table></div>
        <p className="muted">It also exposes each component as a resource at <code>lithium://components/&lt;id&gt;</code> and the tokens at <code>lithium://tokens</code>.</p>
      </Section>
      <Section id="claude-code" title="Claude Code">
        <CodeBlock label="Terminal" code="claude mcp add lithium -- npx -y @lithium-design/mcp" />
      </Section>
      <Section id="json-config" title="Claude Desktop, Cursor and other clients">
        <CodeBlock label="mcp.json" code={`{
  "mcpServers": {
    "lithium": {
      "command": "npx",
      "args": ["-y", "@lithium-design/mcp"]
    }
  }
}`} />
      </Section>
      <Section id="try" title="Try it">
        <p>Ask your agent something like: “Using the lithium MCP server, find the right component to confirm deleting a campaign and build the dialog.” It will call <code>search_components</code>, then <code>get_component</code>, and follow the guidance it gets back.</p>
      </Section>
    </article>
  )
}
