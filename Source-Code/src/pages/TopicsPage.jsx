import Badge from '../components/Badge'
import Card from '../components/Card'
import TopicCard from '../components/TopicCard'

export default function TopicsPage({ topics, selectedTopicId, onSelectTopic }) {
  const selected = topics.find((t) => t.id === selectedTopicId) || topics[0]

  return (
    <div className="page container section">
      <div className="section__heading">
        <h1>Preservation Topics</h1>
        <p>Select a topic for a concise explanation, example, and references.</p>
      </div>

      <div className="topics-layout">
        <div className="grid grid--1">
          {topics.map((topic) => (
            <div
              key={topic.id}
              className={`topics-layout__item ${selected?.id === topic.id ? 'is-active' : ''}`}
            >
              <TopicCard topic={topic} onSelect={onSelectTopic} />
            </div>
          ))}
        </div>

        {selected && (
          <div className="topics-layout__detail">
            <Card title={selected.title} subtitle={selected.category}>
              <div className="detail-block">
                <h4>Concise explanation</h4>
                {selected.explanation.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="detail-block">
                <h4>Practical example</h4>
                <p className="example-box">{selected.example}</p>
              </div>
              <div className="detail-block">
                <h4>Topic-specific references</h4>
                <ul className="ref-list">
                  {selected.references.map((ref) => (
                    <li key={ref}>
                      <Badge variant="outline">{ref}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
