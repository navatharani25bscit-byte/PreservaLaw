import Card from '../components/Card'

export default function ReferencePage({ topics }) {
  return (
    <div className="page container section">
      <div className="section__heading">
        <h1>Quick Reference</h1>
        <p>A concise lookup of key digital preservation concepts and standards.</p>
      </div>

      <div className="grid grid--2">
        {topics.map((topic) => (
          <Card key={topic.id} title={topic.title} subtitle={topic.category}>
            <p>{topic.summary}</p>
            <p className="ref-muted">{topic.references.join(' • ')}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
