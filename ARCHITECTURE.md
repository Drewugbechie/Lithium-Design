# Lithium Design architecture

Status: 137 components implemented, registry and MCP published

## Summary

Lithium has one documentation app and four packages. Each fact has one owner:

- `@lithium-design/tokens` owns visual values and themes.
- `@lithium-design/ui` owns React behavior, public TypeScript APIs and runnable examples.
- `@lithium-design/registry` owns structured meaning, validation, discovery, and relationships. It derives contracts, examples and source from `@lithium-design/ui`.
- `@lithium-design/mcp` exposes the published registry and tokens to agents over the Model Context Protocol.
- `@lithium-design/docs` presents generated outputs to people and exposes thin machine-readable routes.

The token set, components and registry entries come from the Lithium Design canvas: foundations (colour, type, spacing, radius, elevation, motion, accessibility, theming, voice) and component sheets. All 137 registry resources are implemented in `@lithium-design/ui`. Every resource is currently `beta`. Stable status still requires a Figma mapping in the manifest.

## System

```text
token JSON ──generator──► CSS variables ──► UI + docs
       └───────────────► JSON + Figma variable data

UI source ──API extraction──► registry manifests ──validation──► published registry
                                   │
                         ┌─────────┼──────────┐
                         ▼         ▼          ▼
                       docs    static JSON  intent search
                                              │
                                              ▼
                                          MCP server
```

Figma consumes generated variable data. React and Figma component implementations remain separate and use manually reviewed stable mappings.

## Repository

```text
apps/
  docs/                       Next.js 15 documentation app

packages/
  tokens/                     canonical tokens, themes, generator, tests
  ui/                         React components, shared CSS contract, examples, tests
  registry/                   Zod schema, compiler, query library, tests
  mcp/                        MCP server and tool tests

ARCHITECTURE.md
README.md
eslint.config.mjs
package.json                  npm workspaces and commands
tsconfig.json                 shared strict TypeScript configuration
vitest.config.mts
```

npm workspaces handle package linking. No task runner is needed at this size; root scripts explicitly order foundation builds.

## Sources of truth

| Fact | Authored source | Generated consumers |
| --- | --- | --- |
| Token values and modes | `packages/tokens/src/tokens.json` and `src/themes/*.json` | CSS, JSON, Figma-variable data |
| Runtime behavior and props | `packages/ui/src/components/<id>.tsx` | JavaScript, declarations, extracted API |
| Resource meaning and guidance | `packages/registry/src/resources/<id>.json` | Registry JSON, search, docs, MCP |
| Registry shape | `packages/registry/src/schema.ts` | Build validation and TypeScript types |
| Runnable examples | `packages/ui/examples/<id>/<example-id>.tsx` | Docs previews, tests, registry code samples |

The registry build reads each component file with the TypeScript compiler API and derives the contract from its `<Export>Props` interface: prop names, types, required flags, JSDoc descriptions, `@default` values, string-literal variants, the native attributes it extends, other exported parts and whether it is a client component. Example code and full source are read from files. Nothing about the API is copied into manifests by hand.

The build fails when a component file has no manifest, a manifest lists an example file that does not exist, an implemented component has no examples, or an unimplemented resource is not `experimental`.

## Tokens and themes

The canonical DTCG-compatible token source covers color (five 10-step scales, data series and entity tones), typography (size, weight, line height, tracking), spacing, radius, border width, multi-layer shadow, opacity, motion duration and easing, sizing, breakpoints, and z-index. Semantic light and dark themes cover backgrounds, text, borders, actions, focus, status (success, danger, warning, info) and chart series.

The generator:

1. loads primitives plus light and dark semantic themes;
2. validates aliases and detects cycles;
3. emits every token through the stable `--li-*` CSS contract;
4. produces deterministic `tokens.json`, `theme.css`, `theme-css.js` and `figma-variables.json` files;
5. includes no timestamps or environment-specific paths.

Library and documentation CSS consume these custom properties. Dark mode uses `data-theme="dark"`, and `data-theme="light"` restores light values inside a dark region. The docs app respects saved preference and system preference. Reduced-motion defaults are provided by the UI style layer.

Token tests check that every semantic text and action pair meets WCAG AA (4.5:1) in both themes, so a value change that breaks contrast fails the build.

Component-specific tokens will be introduced only when semantic tokens cannot express a reusable decision.

## Registry and discovery

Authored manifests are strict Zod-validated records containing:

```text
identity and kind
lifecycle and access
intent, use-for, avoid-for, and keywords
composition and typed relationships
accessibility requirements
design and implementation guidance
example references
optional Figma mapping
```

The compiler sorts inputs and rejects invalid shapes, duplicate IDs, incorrect filenames, dangling relationships, deprecated resources without guidance, and stable resources without Figma mappings. It produces versioned deterministic files under `dist/registry/v1`.

One framework-neutral query library exposes:

```ts
getResource(registry, id)
listResources(registry, filters)
searchResources(registry, query, filters)
```

Search currently uses deterministic scoring across IDs, titles, intents, use cases, keywords, and normalized search text. Vector infrastructure is not justified yet.

The public interfaces have distinct jobs:

- `/registry/v1/index.json` provides cacheable exact registry retrieval.
- `/registry/v1/resources/<id>.json` provides one exact resource.
- `/api/search?q=<intent>&implemented=<bool>` performs deterministic task-oriented search and returns compact results with resource URLs.
- `/llms.txt` tells agents where to begin; `/llms-full.txt` holds every component brief in one file.
- `/tokens/tokens.json` and `/tokens/theme.css` serve the generated tokens.
- `@lithium-design/mcp` offers the same data as tools (`search_components`, `get_component`, `list_components`, `get_tokens`, `get_guidelines`) and resources (`lithium://components/<id>`, `lithium://tokens`, `lithium://guidelines`).

There is no duplicate REST endpoint for exact resource retrieval.

## UI architecture

The UI package ships 137 components and patterns, including a full set for AI products: conversation, agents, and generated output. Styles live in one `lithium` cascade layer and select variants with data attributes. Products using Tailwind CSS v4 should declare `@layer theme, base, lithium, components, utilities;` first.

Component rules:

- use native semantics before ARIA;
- forward refs on focusable primitives and overlays;
- extend the correct native attributes;
- use semantic variants and explicit finite states;
- favor typed compound parts over boolean feature flags;
- use token-backed values;
- define keyboard, focus, disabled, dynamic-announcement, responsive, and reduced-motion behavior;
- never expose private model reasoning as a Thinking component.

Public compound APIs must be tested from an external TypeScript consumer so documentation cannot advertise code that fails to compile. The examples import from `@lithium-design/ui` and are type-checked against the built package, and every example is rendered in tests.

## Documentation

The Next.js app uses Lithium components and variables throughout. A filterable sidebar covers getting started, eight foundation pages generated from the token data, every component grouped by category, and patterns.

Component pages combine the published registry with runnable examples: preview and code tabs, installation, Copy Prompt, extracted API, usage guidance, accessibility, related resources, full source and agent links.

Long-form prose may live in docs, but structured facts stay in the registry.

## Quality gates

The root commands are intentionally explicit:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run check
```

- ESLint scans the entire repository rather than only packages that opt in.
- Type checking builds required generated foundations first.
- Vitest covers token output and contrast, strict registry validation, contract extraction, intent discovery, component rendering and accessibility attributes, keyboard behaviour in jsdom, example coverage, and every MCP tool over an in-memory transport.
- The Next build verifies routes and production rendering.
- Commands must work from a clean checkout and may not rely on ignored stale output.
- Continuous integration runs `npm run check` on pushes to `main` and on pull requests.
- `npm run release` runs the same `check` gates before publishing.

## Free, Pro, and versioning

Registry lifecycle (`experimental`, `beta`, `stable`, `deprecated`) is separate from access (`free`, `pro`, `preview`). The current registry exposes only the public projection.

Registry schema versions use versioned URLs. Resource IDs are permanent, token paths are public API, and published packages use semantic versioning. Pro authentication, payment, and protected delivery are not implemented.

## Figma boundary

Tokens own values and generate a neutral Figma-variable interchange file. Figma owns its component construction and publication. React owns runtime behavior and accessibility. Registry records stable mapping identifiers and reports missing mappings.

No bidirectional Figma synchronization is claimed by the current implementation. Stable status requires a Figma mapping in each manifest.

## Deferred

The following remain intentionally unbuilt:

- a remote (HTTP) MCP endpoint;
- CLI until a tested source-install contract exists;
- Storybook and a separate playground;
- runtime patterns or template packages;
- a Lithium-owned icon package;
- vector search, databases, authentication, billing, and Pro enforcement;
- automatic Figma component synchronization.

## Adding a component

1. Write `packages/ui/src/components/<id>.tsx` exporting `<Export>` and `interface <Export>Props` with JSDoc and `@default` tags. Add it to `src/index.ts`.
2. Add its styles to `packages/ui/src/styles.css` using only `--li-*` variables.
3. Add at least one example in `packages/ui/examples/<id>/` and register it in `examples/index.ts`.
4. Add `packages/registry/src/resources/<id>.json` with `status` `beta` and the example IDs.
5. Add tests, then run `npm run check`.
