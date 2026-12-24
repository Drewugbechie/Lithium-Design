import { CalendarIcon, ToolCall } from '@lithium-design/ui'

/** Done, running and failed */
export default function ToolCallResultsExample() {
  return (
    <div style={{ width: '100%', maxWidth: 520 }}>
      <ToolCall title="Searched your calendar" tool="calendar.search" duration="0.6 s" icon={<CalendarIcon />} input={'{\n  "from": "2026-12-14",\n  "to": "2026-12-18"\n}'} output="4 events, 6 hours free" defaultOpen />
      <ToolCall title="Reading the guest list" tool="sheets.read" state="running" />
      <ToolCall title="Could not book the room" tool="rooms.book" state="failed" duration="1.4 s" input={'{ "room": "Oak", "at": "14:00" }'} output="Oak is taken from 13:30 to 15:00." />
    </div>
  )
}
