'use client'

import { useState } from 'react'
import { Avatar, Button, CommandMenu, MegaphoneIcon, PlusIcon, SearchIcon, UsersIcon, type CommandGroup } from '@lithium-design/ui'

const tile = (letter: string, color: string) => (
  <span aria-hidden="true" style={{ width: '1.375rem', height: '1.375rem', borderRadius: '0.375rem', background: color, color: '#fff', fontSize: '0.6875rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{letter}</span>
)

/** Workspace search */
export default function CommandMenuWorkspaceExample() {
  const [open, setOpen] = useState(false)
  const [picked, setPicked] = useState('Nothing yet')
  const go = (label: string) => () => setPicked(label)
  const groups: CommandGroup[] = [
    { label: 'Campaigns', items: [
      { id: 'summer', label: 'Summer hydration', icon: tile('S', '#2A9A80'), onSelect: go('Summer hydration') },
      { id: 'stir', label: 'Stir in strength', icon: tile('S', '#2C5E9E'), onSelect: go('Stir in strength') },
      { id: 'iron', label: 'Iron boost Q3', icon: tile('I', '#E8A464'), onSelect: go('Iron boost Q3') },
    ] },
    { label: 'Creators', items: [
      { id: 'sam', label: 'Sam Reyes', icon: <Avatar name="Sam Reyes" size="sm" tone="teal" />, keywords: ['tiktok'], onSelect: go('Sam Reyes') },
      { id: 'dana', label: 'Dana Hughes', icon: <Avatar name="Dana Hughes" size="sm" tone="blue" />, keywords: ['instagram'], onSelect: go('Dana Hughes') },
    ] },
    { label: 'Go to', items: [
      { id: 'campaigns', label: 'Campaigns', icon: <MegaphoneIcon />, shortcut: ['G', 'C'], onSelect: go('Campaigns') },
      { id: 'creators', label: 'Creators', icon: <UsersIcon />, shortcut: ['G', 'R'], onSelect: go('Creators') },
    ] },
    { label: 'Actions', items: [
      { id: 'new', label: 'New campaign', icon: <PlusIcon />, shortcut: ['N'], keywords: ['create'], onSelect: go('New campaign') },
      { id: 'invite', label: 'Invite creators', icon: <UsersIcon />, keywords: ['add'], onSelect: go('Invite creators') },
    ] },
  ]
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
      <Button variant="secondary" leadingIcon={<SearchIcon />} onClick={() => setOpen(true)}>
        Search <kbd style={{ marginLeft: '0.5rem', font: 'inherit', fontSize: '0.75rem', color: 'var(--li-color-text-tertiary)' }}>⌘K</kbd>
      </Button>
      <span style={{ fontSize: '0.8125rem', color: 'var(--li-color-text-secondary)' }}>Opened: {picked}</span>
      <CommandMenu open={open} onOpenChange={setOpen} groups={groups} placeholder="Search campaigns, creators and actions" />
    </div>
  )
}
