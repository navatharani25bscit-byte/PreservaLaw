import Badge from './Badge'

export default function TopicCard({ topic, onSelect }) {
  return (
    <article className="topic-card">
      <div className="topic-card__top">
        <Badge variant="accent">{topic.category}</Badge>
      </div>
      <h3 className="topic-card__title">{topic.title}</h3>
      <p className="topic-card__summary">{topic.summary}</p>
      <button type="button" className="topic-card__link" onClick={() => onSelect(topic.id)}>
        Read concise explanation →
      </button>
    </article>
  )
}
