import { profile } from '../../data/profile'

export function Footer() {
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} {profile.name}. 포트폴리오 업데이트 중.</p>
      <a href="#hero">맨 위로</a>
    </footer>
  )
}
