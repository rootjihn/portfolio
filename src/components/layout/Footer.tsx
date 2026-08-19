import { profile } from '../../data/profile'

export function Footer() {
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} {profile.name}. Portfolio in progress.</p>
      <a href="#hero">Back to top</a>
    </footer>
  )
}
