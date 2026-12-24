import { Button, DownloadIcon, GeneratedImage } from '@lithium-design/ui'

/** Finished and in progress */
export default function GeneratedImageResultExample() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20, width: '100%', maxWidth: 560 }}>
      <GeneratedImage prompt="Calm hills at first light, flat shapes" alt="Layered blue hills under a pale sun" actions={<Button size="sm" variant="ghost" leadingIcon={<DownloadIcon />}>Save</Button>}>
        <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice"><rect width="200" height="200" fill="#dbeafe" /><circle cx="140" cy="62" r="22" fill="#fff" /><path d="M0 120q50-40 100 0t100-10v90H0z" fill="#93c5fd" /><path d="M0 150q60-40 110-5t90-15v70H0z" fill="#3b82f6" /><path d="M0 178q70-30 120-8t80-8v38H0z" fill="#1e40af" /></svg>
      </GeneratedImage>
      <GeneratedImage prompt="The same hills in winter" status="generating" progress={64} />
    </div>
  )
}
