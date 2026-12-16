interface HeaderProps {
  studentCount: number
}

function Header({ studentCount }: HeaderProps) {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Northstar University home">
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none">
            <path d="M16 3.5 19.2 12.8 28.5 16l-9.3 3.2L16 28.5l-3.2-9.3L3.5 16l9.3-3.2L16 3.5Z" />
            <circle cx="16" cy="16" r="2.3" />
          </svg>
        </span>
        <span className="brand-name">
          NORTHSTAR <span>UNIVERSITY</span>
        </span>
      </a>
      <nav className="header-nav" aria-label="Main navigation">
        <span className="nav-current">Directory</span>
        <span className="nav-count">{studentCount} profiles</span>
      </nav>
    </header>
  )
}

export default Header
