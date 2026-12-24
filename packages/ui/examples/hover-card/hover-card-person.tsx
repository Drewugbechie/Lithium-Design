import { Avatar, HoverCard, Link } from '@lithium-design/ui'

/** Preview a person */
export default function HoverCardPersonExample() {
  return <div style={{ minHeight: 130, display: 'flex', alignItems: 'end' }}><span>Assigned to <HoverCard content={<span className="li-row"><Avatar name="Dana Hughes" /><span className="li-stack-xs"><span className="li-strong">Dana Hughes</span><span className="li-note">Design lead, London</span></span></span>}><Link href="#dana">Dana Hughes</Link></HoverCard></span></div>
}
