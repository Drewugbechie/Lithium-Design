import { Lightbox } from '@lithium-design/ui'

const hills = (sky: string, near: string, far: string) => <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice"><rect width="160" height="120" fill={sky} /><path d="M0 70q40-30 80 0t80-8v58H0z" fill={far} /><path d="M0 92q50-26 90-4t70-10v42H0z" fill={near} /></svg>

/** Open a picture */
export default function LightboxPhotosExample() {
  return <div style={{ width: '100%', maxWidth: 440 }}><Lightbox label="Landscapes" images={[{ id: '1', alt: 'Blue hills', art: hills('#dbeafe', '#1d4ed8', '#60a5fa') }, { id: '2', alt: 'Green hills', art: hills('#ccfbf1', '#0f766e', '#2dd4bf') }, { id: '3', alt: 'Orange hills', art: hills('#ffedd5', '#c2410c', '#fb923c') }]} /></div>
}
