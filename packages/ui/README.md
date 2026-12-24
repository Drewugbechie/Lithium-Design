# @lithium-design/ui

React components for [Lithium Design](https://github.com/Drewugbechie/Lithium-Design), a design system for humans and AI. It includes a full set for AI products: conversations, agent workflows, human approvals and generated outputs.

```bash
npm install @lithium-design/ui @lithium-design/tokens
```

Needs React 19. Import the styles once at the root of your app, and put `data-lithium-root` on the element that holds it.

```tsx
import '@lithium-design/tokens/theme.css'
import '@lithium-design/ui/styles.css'
import { Button } from '@lithium-design/ui'

export function App() {
  return (
    <div data-lithium-root="">
      <Button>Review applications</Button>
    </div>
  )
}
```

Set `data-theme="dark"` on `<html>` for dark mode.
