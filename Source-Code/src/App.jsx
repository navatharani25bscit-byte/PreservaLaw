import { useState } from 'react'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import TopicsPage from './pages/TopicsPage'
import ReferencePage from './pages/ReferencePage'
import { TOPICS } from './data/topics'

export default function App() {
  const [activePage, setActivePage] = useState('home')
  const [selectedTopicId, setSelectedTopicId] = useState(TOPICS[0].id)

  const handleSelectTopic = (id) => {
    setSelectedTopicId(id)
    setActivePage('topics')
  }

  return (
    <Layout activePage={activePage} onNavigate={setActivePage}>
      {activePage === 'home' && (
        <HomePage
          topics={TOPICS}
          onSelectTopic={handleSelectTopic}
          onNavigate={setActivePage}
        />
      )}
      {activePage === 'topics' && (
        <TopicsPage
          topics={TOPICS}
          selectedTopicId={selectedTopicId}
          onSelectTopic={handleSelectTopic}
        />
      )}
      {activePage === 'reference' && <ReferencePage topics={TOPICS} />}
    </Layout>
  )
}
