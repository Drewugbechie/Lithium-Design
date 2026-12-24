import { Footer, SparkleIcon } from '@lithium-design/ui'

/** Site footer */
export default function FooterSiteExample() {
  return <Footer brand={<><SparkleIcon size={20} />Northwind</>} description="Agents that do the paperwork." groups={[{ title: 'Product', links: [{ label: 'Agents', href: '#agents' }, { label: 'Connectors', href: '#connectors' }, { label: 'Pricing', href: '#pricing' }] }, { title: 'Help', links: [{ label: 'Docs', href: '#docs' }, { label: 'Status', href: '#status' }, { label: 'Contact', href: '#contact' }] }]} legal={<><span>© 2026 Northwind</span><span>Privacy and terms</span></>} />
}
