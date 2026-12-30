import Header from './Header'
import Footer from './Footer'

export default function Layout({ activePage, onNavigate, children }) {
  return (
    <div className="app-shell">
      <Header activePage={activePage} onNavigate={onNavigate} />
      <main className="app-main">{children}</main>
      <Footer />
    </div>
  )
}
