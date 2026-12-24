import { SplitView } from '@lithium-design/ui'

/** List and detail */
export default function SplitViewListAndDetailExample() {
  return <SplitView label="Message list" height={220} defaultValue={36} start={<div className="li-stack-sm"><span className="li-strong">Inbox</span><span>Dana Hughes</span><span>Sam Reyes</span></div>} end={<div className="li-stack-xs"><span className="li-strong">Returns page</span><span className="li-copy">The page says 14 days but the email says 30. Which is right?</span></div>} />
}
