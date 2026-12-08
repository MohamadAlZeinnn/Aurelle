import { useEffect, useState } from 'react'
import { BRAND, NAV_LINKS } from './data'
import { Logo } from './Logo'
import { S } from './strings'

type Props = { count: number; onOpenBag: () => void }

export function SiteHeader({ count, onOpenBag }: Props) {
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : ''
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    document.addEventListener('keydown', k)
    return () => document.removeEventListener('keydown', k)
  }, [menu])

  return (
    <>
      <header className="top"><div className="wrap">
        <a className="logo" href="#top" aria-label={`${BRAND} home`}><Logo /></a>
        <nav className="d" aria-label={S.nav.primary}>{NAV_LINKS.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</nav>
        <div>
          <button className="ibtn bagbtn" aria-label={`Open bag, ${count} items`} aria-haspopup="dialog" onClick={onOpenBag}>
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5.2 8.5h13.6l-1 11.2a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9L5.2 8.5z" /><path d="M8.8 8.5V7a3.2 3.2 0 0 1 6.4 0v1.5" />
            </svg>
            <span key={count} className={'count bump' + (count ? '' : ' zero')} aria-hidden="true">{count}</span>
          </button>
          <button className="ibtn menu-btn" aria-expanded={menu} aria-controls="mnav" onClick={() => setMenu(!menu)}>{menu ? S.nav.close : S.nav.menu}</button>
        </div>
      </div></header>
      <nav className={'mnav' + (menu ? ' open' : '')} id="mnav" aria-label={S.nav.mobile}>
        {NAV_LINKS.map(([h, t]) => <a key={h} href={h} onClick={() => setMenu(false)}>{t}</a>)}
      </nav>
    </>
  )
}
