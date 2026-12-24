import { Rating } from '@lithium-design/ui'

/** Give one, show an average */
export default function RatingGiveAndShowExample() {
  return <div style={{ display: 'grid', gap: 24 }}><Rating label="How was this answer?" defaultValue={4} /><Rating label="Average rating" readOnly value={4.6} text="4.6 from 212 reviews" /></div>
}
