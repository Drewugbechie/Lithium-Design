import { Avatar, List, ListItem, StatusChip } from '@lithium-design/ui'

/** People, with links */
export default function ListPeopleExample() {
  return (
    <div style={{ width: '100%', maxWidth: 440 }}>
      <List aria-label="Team">
        <ListItem href="#dana" leading={<Avatar name="Dana Hughes" />} title="Dana Hughes" detail="Design lead" trailing={<StatusChip status="success" size="xs">Active</StatusChip>} />
        <ListItem href="#sam" leading={<Avatar name="Sam Reyes" tone="teal" />} title="Sam Reyes" detail="Engineer" trailing={<StatusChip status="success" size="xs">Active</StatusChip>} />
        <ListItem href="#priya" leading={<Avatar name="Priya Nair" tone="orange" />} title="Priya Nair" detail="Invited yesterday" trailing={<StatusChip status="warning" size="xs">Invited</StatusChip>} />
      </List>
    </div>
  )
}
