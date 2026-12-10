import { useCallback, useEffect, useRef, useState } from 'react'
import { AnnounceBar } from './AnnounceBar'
import { BagDrawer } from './BagDrawer'
import { MAX_QTY, VARIANTS, bagKey, parseBagKey } from './data'
import type { Bag } from './data'
import { FaqSection } from './FaqSection'
import { HeroSection } from './HeroSection'
import { ProductSection } from './ProductSection'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'
import { UseMoments } from './UseMoments'
import { BrandStory, ClosingSection, RitualSection } from './StorySections'

function loadBag(): Bag {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem('bag') || '{}')
    const out: Bag = {}
    if (raw && typeof raw === 'object') {
      for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
        if (typeof value !== 'number' || value <= 0) continue
        const parsed = parseBagKey(key)
        if (!VARIANTS.some((v) => v.id === parsed.variantId)) continue
        const nextKey = bagKey(parsed.variantId, parsed.offerId)
        out[nextKey] = Math.min(MAX_QTY, (out[nextKey] ?? 0) + Math.floor(value))
      }
    }
    return out
  } catch { return {} }
}

export default function App() {
  const [bag, setBagState] = useState<Bag>(loadBag)
  const [bagOpen, setBagOpen] = useState(false)
  const progRef = useRef<HTMLDivElement>(null)

  const setBag = (b: Bag) => {
    setBagState(b)
    try { localStorage.setItem('bag', JSON.stringify(b)) } catch { /* storage unavailable */ }
  }
  const closeBag = useCallback(() => setBagOpen(false), [])
  const count = Object.values(bag).reduce((a, b) => a + b, 0)

  const add = (id: string, qty: number, offerId: 'single' | 'box') => {
    const key = bagKey(id, offerId)
    setBag({ ...bag, [key]: Math.min(MAX_QTY, (bag[key] ?? 0) + qty) })
    setBagOpen(true)
  }

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.12 })
    document.querySelectorAll('.rv, .pv').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      e.target.classList.toggle('idle', !e.isIntersecting)
    }))
    document.querySelectorAll('.hero, .fan').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const f = () => {
      const h = document.documentElement
      progRef.current?.style.setProperty('transform', `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`)
    }
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  return (
    <>
      <div className="prog" ref={progRef} aria-hidden="true" />
      <AnnounceBar />
      <SiteHeader count={count} onOpenBag={() => setBagOpen(true)} />
      <main id="top">
        <HeroSection />
        <UseMoments />
        <ProductSection onAdd={add} />
        <BrandStory />
        <RitualSection />
        <ClosingSection />
        <FaqSection />
      </main>
      <SiteFooter />
      <BagDrawer open={bagOpen} onClose={closeBag} bag={bag} setBag={setBag} />
    </>
  )
}
