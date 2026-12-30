const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'topics', label: 'Topics' },
  { id: 'reference', label: 'Quick Reference' },
]

export default function Header({ activePage, onNavigate }) {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <button type="button" className="brand" onClick={() => onNavigate('home')}>
          <span className="brand__mark">PL</span>
          <span className="brand__text">PreservaLaw</span>
        </button>
        <nav className="nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav__link ${activePage === item.id ? 'nav__link--active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
