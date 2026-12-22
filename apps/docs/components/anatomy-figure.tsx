/* eslint-disable @next/next/no-img-element -- pre-sized WebP drawn on the design canvas */
import { anatomy } from '../lib/anatomy'

// The widest drawing that still fits at full size beside its list of parts
const SIDE_BY_SIDE = 440

/** The component's anatomy drawing from the design canvas, with its numbered parts as text. */
export function AnatomyFigure({ id, title }: { id: string; title: string }) {
  const entry = anatomy[id]
  if (!entry) return null
  return (
    <figure className="anatomy" data-layout={entry.width > SIDE_BY_SIDE ? 'stacked' : undefined}>
      <div className="anatomy-drawing">
        <img src={`/anatomy/${id}.webp`} width={entry.width} height={entry.height} alt={`${title} with its parts numbered 1 to ${entry.parts.length}`} loading="lazy" decoding="async" />
      </div>
      <figcaption>
        <ol className="anatomy-parts">
          {entry.parts.map((part, index) => (
            <li key={part.name}>
              <span className="anatomy-marker" aria-hidden="true">{index + 1}</span>
              <span><span className="anatomy-name">{part.name}</span> <span className="anatomy-desc">{part.desc}</span></span>
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  )
}
