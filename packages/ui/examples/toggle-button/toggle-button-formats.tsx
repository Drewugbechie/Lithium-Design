import { StarIcon, ToggleButton } from '@lithium-design/ui'

/** On and off */
export default function ToggleButtonFormatsExample() {
  return <div style={{ display: 'flex', gap: 8 }}><ToggleButton icon={<StarIcon />} defaultPressed>Favourite</ToggleButton><ToggleButton icon={<StarIcon />} aria-label="Favourite" /><ToggleButton size="sm">Show grid</ToggleButton></div>
}
