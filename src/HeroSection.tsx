import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { SINGLE, STORE, VARIANTS, fmt } from './data'
import { S } from './strings'
import { Package, Sprig } from './Package'

const vars = (o: Record<string, string | number>) => o as CSSProperties
const HERO = [
  { v: 0, x: '-37%', w: 'clamp(86px,17vw,190px)', r: '-9deg', z: 1, d: '.1s', far: true },
  { v: 4, x: '37%', w: 'clamp(86px,17vw,190px)', r: '9deg', z: 1, d: '.2s', far: true },
  { v: 1, x: '-19%', w: 'clamp(100px,21vw,230px)', r: '-5deg', z: 2, d: '.3s', far: false },
  { v: 3, x: '19%', w: 'clamp(100px,21vw,230px)', r: '5deg', z: 2, d: '.4s', far: false },
  { v: 2, x: '0%', w: 'clamp(130px,28vw,320px)', r: '0deg', z: 3, d: '.5s', far: false },
]

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches || !matchMedia('(pointer:fine)').matches) return
    const h = heroRef.current, b = bgRef.current
    if (!h || !b) return
    let tx = 0, ty = 0, cx = 0, cy = 0, run = false
    const tick = () => {
      cx += (tx - cx) * 0.035; cy += (ty - cy) * 0.035
      b.style.setProperty('--mx', cx.toFixed(2) + 'px'); b.style.setProperty('--my', cy.toFixed(2) + 'px')
      if (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) requestAnimationFrame(tick); else run = false
    }
    const go = () => { if (!run) { run = true; requestAnimationFrame(tick) } }
    const move = (e: PointerEvent) => {
      const r = h.getBoundingClientRect()
      tx = ((e.clientX - r.left) / r.width - 0.5) * -70; ty = ((e.clientY - r.top) / r.height - 0.5) * -50; go()
    }
    const leave = () => { tx = 0; ty = 0; go() }
    h.addEventListener('pointermove', move); h.addEventListener('pointerleave', leave)
    return () => { h.removeEventListener('pointermove', move); h.removeEventListener('pointerleave', leave) }
  }, [])

  return (
    <section className="hero" ref={heroRef} style={{ paddingBottom: 0 }}>
      <div className="herobg" ref={bgRef} aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow rise" style={{ animationDelay: '.05s' }}>{S.hero.eyebrow}</p>
        <h1 className="rise" style={{ animationDelay: '.15s' }}>{S.hero.titleA}<em>{S.hero.titleEm}</em>{S.hero.titleB}</h1>
        <p className="lead rise" style={{ animationDelay: '.25s' }}>{S.hero.explain(STORE.warmingDuration)}</p>
        <a className="btn rise" style={{ animationDelay: '.35s' }} href="#collection">{S.hero.cta(fmt(SINGLE.price))}</a>
        <div className="stage" aria-label={S.hero.stage}>
          <div className="oval" />
          {HERO.map((h) => (
            <div key={h.v} className={'p' + (h.far ? ' far' : '')} style={vars({ '--x': h.x, '--w': h.w, '--r': h.r, '--z': h.z, '--d': h.d })}>
              <Package color={VARIANTS[h.v].color} />
            </div>
          ))}
          <Sprig style={{ left: '2%' }} /><Sprig style={{ right: '2%', transform: 'scaleX(-1)' }} />
        </div>
      </div>
    </section>
  )
}
