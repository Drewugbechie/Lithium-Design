'use client'

import { useEffect, useState } from 'react'
import { FileUpload, type UploadFile } from '@lithium-design/ui'

/** Brand assets */
export default function FileUploadBrandAssetsExample() {
  const [files, setFiles] = useState<UploadFile[]>([
    { id: 'reel', name: 'launch-reel.mp4', size: 128_000_000, progress: 64 },
    { id: 'guide', name: 'brand-guide.pdf', size: 2_400_000 },
  ])
  // Pretend upload: move every file in progress forward
  useEffect(() => {
    const timer = setInterval(() => {
      setFiles((list) => list.map((f) => (f.progress === undefined ? f : f.progress >= 100 ? { id: f.id, name: f.name, size: f.size } : { ...f, progress: Math.min(100, f.progress + 6) })))
    }, 400)
    return () => clearInterval(timer)
  }, [])
  return (
    <div style={{ maxWidth: '32rem' }}>
      <FileUpload
        label="Brand assets"
        files={files}
        accept=".png,.jpg,.jpeg,.mp4,.pdf"
        maxSize={200_000_000}
        hint="PNG, JPG, PDF or MP4, up to 200 MB each"
        onAdd={(added) => setFiles((list) => [...list, ...added.map((f, i) => ({ id: `${f.name}-${Date.now()}-${i}`, name: f.name, size: f.size, progress: 0 }))])}
        onRemove={(id) => setFiles((list) => list.filter((f) => f.id !== id))}
        onCancel={(id) => setFiles((list) => list.filter((f) => f.id !== id))}
      />
    </div>
  )
}
