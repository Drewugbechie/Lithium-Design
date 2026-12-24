import { Button, Comment } from '@lithium-design/ui'

/** With a reply */
export default function CommentThreadExample() {
  return (
    <div style={{ width: '100%', maxWidth: 440 }}>
      <Comment author={{ name: 'Dana Hughes' }} time="2 h ago" actions={<><Button size="sm" variant="ghost">Reply</Button><Button size="sm" variant="ghost">Resolve</Button></>} replies={<Comment author={{ name: 'Sam Reyes' }} time="1 h ago">Done. It now says 30 days in both places.</Comment>}>
        The returns page says 14 days but the email says 30. Which is right?
      </Comment>
    </div>
  )
}
