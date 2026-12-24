import type { NextConfig } from 'next'
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants'
import { watchLithiumCss, writeLithiumCss } from './lib/lithium-css'

const config: NextConfig = {
  // A separate output folder lets a production build run beside `next dev`
  distDir: process.env.NEXT_DIST_DIR ?? '.next',
  eslint: { ignoreDuringBuilds: true },
  // In development, keep pages compiled for an hour. Next drops them after a minute by default, and the next click waits for a recompile
  onDemandEntries: { maxInactiveAge: 60 * 60 * 1000, pagesBufferLength: 50 },
  transpilePackages: ['@lithium-design/registry', '@lithium-design/tokens', '@lithium-design/ui'],
  async rewrites() {
    return [{ source: '/registry/v1/resources/:id.json', destination: '/registry/v1/resources/:id' }]
  },
}

export default function nextConfig(phase: string): NextConfig {
  // The docs show components in forced states with a generated copy of the library stylesheet
  writeLithiumCss()
  if (phase === PHASE_DEVELOPMENT_SERVER) watchLithiumCss()
  return config
}
