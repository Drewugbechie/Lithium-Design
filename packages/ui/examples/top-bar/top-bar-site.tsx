import { Button, SparkleIcon, TopBar } from '@lithium-design/ui'

/** Site header */
export default function TopBarSiteExample() {
  return <TopBar brand={<><SparkleIcon size={20} />Northwind</>} links={[{ label: 'Product', href: '#product', current: true }, { label: 'Pricing', href: '#pricing' }, { label: 'Docs', href: '#docs' }]} actions={<Button size="sm" variant="ink">Sign in</Button>} />
}
