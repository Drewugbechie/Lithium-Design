# Lithium Design

Lithium Design is a design system for people and AI agents. It ships React components that read only design tokens, a machine-readable registry that describes every component, and an MCP server so coding agents can query the system while they work.

- **137 components and patterns built** in `@lithium-design/ui`, each with examples, pinned states, extracted props and accessibility notes.
- **A full set for AI products and agents**: conversation (prompt input, messages, reasoning, citations), agents (plans, tool calls, approvals, traces, autonomy) and output (artifacts, code, diffs, images).
- **200+ design tokens** with light and dark themes, exported as CSS variables, JSON and Figma variables.

## Start locally

```bash
npm install
npm run docs
```

Open [http://localhost:3000](http://localhost:3000). Set `NEXT_PUBLIC_SITE_URL` to your deployed URL so prompts and `llms.txt` contain absolute links.

## Use it in a project

The packages are not on npm yet. Until they are, build them from this repository:

```bash
git clone https://github.com/Drewugbechie/Lithium-Design.git
cd Lithium-Design
npm install
npm run pack:local
```

Then install the two files it makes from your own project:

```bash
npm install /path/to/Lithium-Design/lithium-design-tokens-0.1.0.tgz /path/to/Lithium-Design/lithium-design-ui-0.1.0.tgz
```

Once they are published, this becomes `npm install @lithium-design/ui @lithium-design/tokens`. Either way, the imports are the same:

```tsx
// app/layout.tsx
import '@lithium-design/tokens/theme.css'
import '@lithium-design/ui/styles.css'

// anywhere
import { Button, StatusChip } from '@lithium-design/ui'
```

Needs React 19. You can also copy a component's source from its docs page.

## For AI agents

| Path | Purpose |
| --- | --- |
| `/llms.txt` | Where to start |
| `/llms-full.txt` | Everything in one file |
| `/registry/v1/index.json` | The full registry |
| `/registry/v1/resources/<id>.json` | One component |
| `/api/search?q=<intent>` | Search by task |
| `/tokens/tokens.json`, `/tokens/theme.css` | Design tokens |

### MCP server

From a clone of this repository, build once, then register the server:

```bash
npm install
npm run build:foundations
claude mcp add lithium -- node /path/to/Lithium-Design/packages/mcp/dist/index.js
```

Once it is on npm, the command becomes `claude mcp add lithium -- npx -y @lithium-design/mcp`.

Tools: `search_components`, `get_component`, `list_components`, `get_tokens`, `get_guidelines`.

## Quality checks

```bash
npm run check
```

Runs lint, typecheck, tests (tokens, contrast, registry, components, keyboard behaviour, MCP) and the production docs build.

## Publish to npm

Set the same new version in `packages/tokens`, `ui`, `registry` and `mcp`, along with the ranges they use for each other, then run:

```bash
npm run release
```

See [ARCHITECTURE.md](./ARCHITECTURE.md) for ownership boundaries and how to add a component.

## Licence

[MIT](./LICENSE)
