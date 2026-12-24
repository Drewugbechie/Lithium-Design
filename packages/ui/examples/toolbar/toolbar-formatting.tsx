import { CodeIcon, IconButton, LinkIcon, ListIcon, ToggleButton, Toolbar, ToolbarSeparator } from '@lithium-design/ui'

/** Text formatting */
export default function ToolbarFormattingExample() {
  return (
    <Toolbar aria-label="Text formatting" variant="floating">
      <ToggleButton aria-label="Bold" icon={<b>B</b>} defaultPressed /><ToggleButton aria-label="Italic" icon={<i>I</i>} /><ToggleButton aria-label="Underline" icon={<u>U</u>} />
      <ToolbarSeparator />
      <ToggleButton aria-label="List" icon={<ListIcon />} /><ToggleButton aria-label="Code" icon={<CodeIcon />} />
      <ToolbarSeparator />
      <IconButton variant="ghost" aria-label="Add a link" icon={<LinkIcon />} />
    </Toolbar>
  )
}
