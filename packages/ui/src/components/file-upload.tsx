'use client'

import { useId, useRef, useState, type DragEvent, type ReactNode } from 'react'
import { cx } from '../cx.js'
import { CloseIcon, FileIcon, TrashIcon, UploadIcon, WarningIcon } from '../icons.js'

export interface UploadFile {
  id: string
  name: string
  /** Size in bytes. */
  size: number
  /** Upload progress, 0 to 100. Leave undefined once uploaded. */
  progress?: number
  /** Why the upload failed, in plain words. */
  error?: string
}

export interface FileUploadProps {
  /** Visible label above the drop zone. */
  label: ReactNode
  /** The files in the list, with their progress or error. You own uploading; the component owns picking and checking. */
  files: UploadFile[]
  /** Called with the files that passed the type and size checks. */
  onAdd: (files: File[]) => void
  /** Called when people remove an uploaded or failed file. */
  onRemove?: (id: string) => void
  /** Called when people cancel a file that is still uploading. */
  onCancel?: (id: string) => void
  /** Allowed types, as for the input accept attribute: ".png,.jpg,video/mp4". */
  accept?: string
  /** Largest allowed file in bytes. */
  maxSize?: number
  /** The rules in words, shown in the drop zone: "PNG, JPG or MP4, up to 200 MB each". */
  hint?: ReactNode
  /**
   * Allows several files at once.
   * @default true
   */
  multiple?: boolean
  disabled?: boolean
  /**
   * `compact` is one row with the hint beside a Choose file button, for a single file inside a dense form.
   * @default 'md'
   */
  size?: 'md' | 'compact'
  className?: string
}

const sizeText = (bytes: number) => (bytes >= 1e6 ? `${(bytes / 1e6).toFixed(bytes >= 1e8 ? 0 : 1)} MB` : `${Math.max(1, Math.round(bytes / 1e3))} KB`)

function matches(file: File, accept?: string) {
  if (!accept) return true
  return accept.split(',').map((x) => x.trim().toLowerCase()).some((rule) =>
    rule.startsWith('.') ? file.name.toLowerCase().endsWith(rule) : rule.endsWith('/*') ? file.type.startsWith(rule.slice(0, -1)) : file.type === rule)
}

/** A drop zone with a real Choose files button, and one row per file: uploading, uploaded, or failed with a reason. Files are checked before uploading starts. */
export function FileUpload({ label, files, onAdd, onRemove, onCancel, accept, maxSize, hint, multiple = true, disabled = false, size = 'md', className }: FileUploadProps) {
  const id = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [rejected, setRejected] = useState<UploadFile[]>([])

  const take = (list: FileList | null) => {
    if (!list || disabled) return
    const ok: File[] = []
    const bad: UploadFile[] = []
    for (const file of Array.from(list)) {
      const ext = file.name.includes('.') ? file.name.split('.').pop()!.toUpperCase() : 'This type'
      if (!matches(file, accept)) bad.push({ id: `${id}-${file.name}-${bad.length}`, name: file.name, size: file.size, error: `${ext} files can't be uploaded here.` })
      else if (maxSize && file.size > maxSize) bad.push({ id: `${id}-${file.name}-${bad.length}`, name: file.name, size: file.size, error: `Too large. The limit is ${sizeText(maxSize)}.` })
      else ok.push(file)
    }
    setRejected((previous) => [...previous, ...bad])
    if (ok.length) onAdd(ok)
  }
  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setDragging(false)
    take(event.dataTransfer.files)
  }

  const rows = [...files, ...rejected]
  return (
    <div className={cx('li-field li-file-upload', className)}>
      <span id={`${id}-label`} className="li-field-label">{label}</span>
      <div
        className="li-dropzone"
        data-dragging={dragging || undefined}
        data-disabled={disabled || undefined}
        data-size={size}
        onDragOver={(event) => {
          event.preventDefault()
          if (!disabled) setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        <span className="li-dropzone-icon"><UploadIcon size={18} /></span>
        {size === 'compact' ? (
          <>
            <span id={`${id}-hint`} className="li-dropzone-hint">{dragging ? 'Drop to upload' : hint}</span>
            <button type="button" className="li-button" data-variant="secondary" data-size="sm" disabled={disabled} aria-describedby={hint ? `${id}-hint` : undefined} onClick={() => inputRef.current?.click()}>
              {multiple ? 'Choose files' : 'Choose file'}
            </button>
          </>
        ) : (
        <div className="li-dropzone-line">
          {dragging ? <span>Drop to upload</span> : (
            <>
              <button type="button" className="li-button" data-variant="secondary" data-size="sm" disabled={disabled} aria-describedby={hint ? `${id}-hint` : undefined} onClick={() => inputRef.current?.click()}>
                Choose files
              </button>
              <span>or drag them here</span>
            </>
          )}
        </div>
        )}
        {hint && size !== 'compact' ? <span id={`${id}-hint`} className="li-dropzone-hint">{hint}</span> : null}
        <input
          ref={inputRef}
          type="file"
          className="li-visually-hidden"
          tabIndex={-1}
          aria-labelledby={`${id}-label`}
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={(event) => {
            take(event.target.files)
            event.target.value = ''
          }}
        />
      </div>
      {rows.length ? (
        <ul className="li-file-list" aria-label="Files">
          {rows.map((file) => {
            const failed = !!file.error
            const uploading = !failed && file.progress !== undefined
            return (
              <li key={file.id} className="li-file-row" data-state={failed ? 'error' : uploading ? 'uploading' : 'done'}>
                <span className="li-file-tile">{failed ? <WarningIcon /> : <FileIcon />}</span>
                {uploading ? (
                  <div className="li-file-body">
                    <div className="li-file-meta"><span className="li-file-name">{file.name}</span><span>{Math.round(file.progress!)}% · {sizeText((file.size * file.progress!) / 100)} of {sizeText(file.size)}</span></div>
                    <span role="progressbar" aria-label={`Uploading ${file.name}`} aria-valuenow={Math.round(file.progress!)} aria-valuemin={0} aria-valuemax={100} className="li-file-progress">
                      <span style={{ width: `${file.progress}%` }} />
                    </span>
                  </div>
                ) : (
                  <div className="li-file-body">
                    <span className="li-file-name">{file.name}</span>
                    {failed ? <span role="alert" className="li-file-error">{file.error}</span> : <span className="li-file-note">{sizeText(file.size)} · Uploaded</span>}
                  </div>
                )}
                {uploading ? (
                  <button type="button" className="li-file-action" aria-label={`Cancel upload of ${file.name}`} onClick={() => onCancel?.(file.id)}><CloseIcon size={14} /></button>
                ) : failed ? (
                  <button
                    type="button"
                    className="li-button"
                    data-variant="secondary"
                    data-size="sm"
                    aria-label={`Remove ${file.name}`}
                    onClick={() => (rejected.some((r) => r.id === file.id) ? setRejected((list) => list.filter((r) => r.id !== file.id)) : onRemove?.(file.id))}
                  >
                    Remove
                  </button>
                ) : (
                  <button type="button" className="li-file-action" aria-label={`Remove ${file.name}`} onClick={() => onRemove?.(file.id)}><TrashIcon size={14} /></button>
                )}
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}
