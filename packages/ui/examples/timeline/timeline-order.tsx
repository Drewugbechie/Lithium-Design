import { CheckIcon, FileIcon, Timeline, UploadIcon } from '@lithium-design/ui'

/** Order history */
export default function TimelineOrderExample() {
  return <div style={{ width: '100%', maxWidth: 440 }}><Timeline label="Order 1182" events={[{ id: '1', title: 'Delivered', time: '18 Dec, 11:20', detail: 'Left with a neighbour at number 14.', tone: 'success', icon: <CheckIcon size={14} /> }, { id: '2', title: 'Shipped', time: '16 Dec, 16:05', tone: 'info', icon: <UploadIcon size={14} /> }, { id: '3', title: 'Order placed', time: '15 Dec, 09:41', detail: '3 items, £84.00', icon: <FileIcon size={14} /> }]} /></div>
}
