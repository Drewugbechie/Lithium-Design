import { ConsentBanner, Link } from '@lithium-design/ui'

/** Equal choices */
export default function ConsentBannerCookiesExample() {
  return <ConsentBanner choices={[{ id: 'stats', label: 'Statistics', description: 'Which pages people use' }, { id: 'chat', label: 'Chat history', description: 'Keeps your chat open between visits' }]}>We need a few cookies to keep you signed in. The rest are up to you. <Link href="#cookies">Read more</Link></ConsentBanner>
}
