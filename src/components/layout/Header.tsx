import { navigationItems } from '../../data/navigation'
import { profile } from '../../data/profile'

export function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#hero" aria-label="Go to top">
        <span className="brand-mark">PJW</span>
        <span>{profile.name}</span>
      </a>
      <nav className="site-nav" aria-label="Primary navigation">
        {navigationItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
