import type { Metadata } from 'next'
import Script from 'next/script'
import { Analytics } from '@vercel/analytics/next'
import './layers.css'
import '@lithium-design/tokens/theme.css'
import './lithium.generated.css'
import './styles.css'

export const metadata: Metadata = {
  title: { default: 'Lithium Design', template: '%s · Lithium Design' },
  description: 'A design system for people and AI agents. Copy components, read the registry, or connect over MCP.',
}

const themeScript = `try{const saved=localStorage.getItem('lithium-theme');const system=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=saved||system}catch{document.documentElement.dataset.theme='light'}`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body data-lithium-root>
        <Script id="lithium-theme" strategy="beforeInteractive">{themeScript}</Script>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
