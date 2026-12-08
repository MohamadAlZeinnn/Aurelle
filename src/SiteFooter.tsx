import { BRAND, NAV_LINKS } from './data'
import { Logo } from './Logo'
import { S } from './strings'

export function SiteFooter() {
  return (
    <footer><div className="wrap">
      <Logo size="lg" />
      <nav aria-label={S.nav.footer}>{NAV_LINKS.slice(0, 3).map(([h, t]) => <a key={h} href={h}>{t}</a>)}</nav>
      <span>{S.footer.rights(BRAND)}</span>
    </div></footer>
  )
}
