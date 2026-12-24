import { ColorPicker } from '@lithium-design/ui'

/** Swatches and any colour */
export default function ColorPickerBrandExample() {
  return <ColorPicker label="Label colour" swatches={[{ name: 'Blue', value: '#2563EB' }, { name: 'Teal', value: '#0D9488' }, { name: 'Orange', value: '#EA580C' }, { name: 'Purple', value: '#7C3AED' }, { name: 'Pink', value: '#DB2777' }, { name: 'Sand', value: '#E7D8B1' }]} />
}
