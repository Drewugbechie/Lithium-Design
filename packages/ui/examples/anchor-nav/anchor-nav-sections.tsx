import { AnchorNav } from '@lithium-design/ui'

/** Sections of a page */
export default function AnchorNavSectionsExample() {
  return <div style={{ width: 220 }}><AnchorNav value="limits" items={[{ id: 'overview', label: 'Overview' }, { id: 'limits', label: 'Limits' }, { id: 'per-minute', label: 'Per minute', level: 2 }, { id: 'per-day', label: 'Per day', level: 2 }, { id: 'errors', label: 'Errors' }]} /></div>
}
