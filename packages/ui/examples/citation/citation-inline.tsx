import { Citation, SourceList } from '@lithium-design/ui'

const sources = [
  { title: 'Working time rules', href: '#hours', site: 'gov.uk', excerpt: 'Workers have the right to one uninterrupted 20 minute rest break.' },
  { title: 'Staff handbook, section 4', href: '#handbook', site: 'Handbook', excerpt: 'Breaks over 20 minutes are paid.' },
]

/** In a sentence, with the full list */
export default function CitationInlineExample() {
  return (
    <div className="li-prose" style={{ width: '100%', maxWidth: 480 }}>
      <p>Anyone working more than six hours gets a 20 minute break <Citation index={1} source={sources[0]!} />, and yours is paid <Citation index={2} source={sources[1]!} />.</p>
      <SourceList sources={sources} />
    </div>
  )
}
