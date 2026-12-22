import type { Metadata } from 'next'
import Script from 'next/script'
import './layers.css'
import '@lithium/tokens/theme.css'
import './lithium.generated.css'
import './styles.css'

export const metadata: Metadata = {
  title: { default: 'LithiumUI', template: '%s · LithiumUI' },
  description: 'A design system for people and AI agents. Copy components, read the registry, or connect over MCP.',
}

const themeScript = `try{const saved=localStorage.getItem('lithium-theme');const system=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=saved||system}catch{document.documentElement.dataset.theme='light'}`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* The library stylesheet plus attribute twins of its hover, focus and pressed rules, for the States grids */}
      </head>
      <body data-lithium-root>
        <Script id="lithium-theme" strategy="beforeInteractive">{themeScript}</Script>
        {children}
      </body>
    </html>
  )
}
