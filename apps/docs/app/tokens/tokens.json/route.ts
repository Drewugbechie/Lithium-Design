import tokens from '@lithium-design/tokens/tokens.json'

export const dynamic = 'force-static'

export function GET() {
  return Response.json(tokens, { headers: { 'cache-control': 'public, max-age=300, stale-while-revalidate=86400' } })
}
