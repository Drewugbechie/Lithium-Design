import { ContextMenu, CopyIcon, EditIcon, MenuItem, MenuSeparator, TrashIcon } from '@lithium-design/ui'

/** Right-click the card */
export default function ContextMenuFileExample() {
  return (
    <ContextMenu label="Actions for report.pdf" items={<><MenuItem icon={<EditIcon />}>Rename</MenuItem><MenuItem icon={<CopyIcon />} shortcut="⌘D">Duplicate</MenuItem><MenuSeparator /><MenuItem icon={<TrashIcon />} danger>Delete</MenuItem></>}>
      <div className="li-panel" style={{ width: 300, maxWidth: '100%', textAlign: 'center' }}><span className="li-strong">report.pdf</span><span className="li-note">Right-click, or press Shift and F10</span></div>
    </ContextMenu>
  )
}
