import { TimePicker } from '@lithium-design/ui'

/** Working hours */
export default function TimePickerMeetingExample() {
  return <div style={{ width: 240, minHeight: 300 }}><TimePicker label="Start time" min="09:00" max="17:30" defaultValue="14:30" /></div>
}
