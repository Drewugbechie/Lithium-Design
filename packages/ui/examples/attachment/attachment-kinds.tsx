import { Attachment } from '@lithium-design/ui'

/** Files, links and uploads */
export default function AttachmentKindsExample() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Attachment name="Northwind contract.pdf" meta="PDF · 2.4 MB" removable />
      <Attachment kind="link" name="Pricing page" meta="example.com" removable />
      <Attachment kind="code" name="checkout.ts" meta="Lines 40–62" removable />
      <Attachment name="call-recording.mp3" status="uploading" removable />
      <Attachment name="archive.zip" status="error" errorText="ZIP files can’t be read" removable />
    </div>
  )
}
