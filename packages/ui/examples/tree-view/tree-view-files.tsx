import { TreeView } from '@lithium-design/ui'

/** Project files */
export default function TreeViewFilesExample() {
  return <div style={{ width: 280, maxWidth: '100%' }}><TreeView label="Project files" defaultExpanded={['src', 'pages']} defaultValue="checkout" nodes={[{ id: 'src', label: 'src', children: [{ id: 'pages', label: 'pages', children: [{ id: 'home', label: 'home.tsx' }, { id: 'checkout', label: 'checkout.tsx' }] }, { id: 'styles', label: 'styles.css' }] }, { id: 'tests', label: 'tests', children: [{ id: 'basket', label: 'basket.test.ts' }] }, { id: 'readme', label: 'README.md' }]} /></div>
}
