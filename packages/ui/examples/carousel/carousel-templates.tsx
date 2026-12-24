import { Card, CardBody, Carousel } from '@lithium-design/ui'

const templates = [['Weekly report', 'Every Monday, from your own numbers'], ['Meeting notes', 'Decisions and who does what'], ['Launch plan', 'Dates, owners and risks'], ['Hiring brief', 'The job in one page']]

/** Two at a time */
export default function CarouselTemplatesExample() {
  return <div style={{ width: '100%', maxWidth: 560 }}><Carousel label="Templates" perView={2}>{templates.map(([title, text]) => <Card key={title}><CardBody><p className="li-strong" style={{ margin: 0 }}>{title}</p><p className="li-copy" style={{ margin: '4px 0 48px' }}>{text}</p></CardBody></Card>)}</Carousel></div>
}
