import { TransferList } from '@lithium-design/ui'

/** Choose report columns */
export default function TransferListColumnsExample() {
  return <div style={{ width: '100%', maxWidth: 520 }}><TransferList availableLabel="Available columns" chosenLabel="In the report" defaultValue={['date', 'total']} options={[{ value: 'date', label: 'Date' }, { value: 'customer', label: 'Customer' }, { value: 'total', label: 'Total' }, { value: 'tax', label: 'Tax' }, { value: 'channel', label: 'Channel' }]} /></div>
}
