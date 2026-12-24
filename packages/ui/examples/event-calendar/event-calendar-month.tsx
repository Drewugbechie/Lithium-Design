import { EventCalendar } from '@lithium-design/ui'

/** A month of events */
export default function EventCalendarMonthExample() {
  return <EventCalendar defaultMonth="2026-12" today="2026-12-16" events={[{ id: '1', title: 'Stock count', date: '2026-12-03', color: 'teal' }, { id: '2', title: 'Design review', date: '2026-12-09', time: '10:00' }, { id: '3', title: 'Team lunch', date: '2026-12-16', time: '12:30', color: 'orange' }, { id: '4', title: 'Launch', date: '2026-12-16', time: '16:00', color: 'purple' }, { id: '5', title: 'Office closed', date: '2026-12-25', color: 'pink' }]} />
}
