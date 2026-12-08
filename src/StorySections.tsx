import type { CSSProperties } from 'react'
import { PHOTOS, STORE, VARIANTS } from './data'
import { Package } from './Package'
import { Photo } from './Photo'
import { S } from './strings'

const vars = (o: Record<string, string | number>) => o as CSSProperties
// Step icons, used in order: open, rest, release.
const STEP_ICONS = [
  'M18 40h60v36H18zM18 40l30-18 30 18M48 40v36',
  'M14 54c10-14 22-14 34 0s24 14 34 0M20 68c8-8 18-8 28 0s20 8 28 0M30 36c4-6 8-6 12 0',
  'M48 18v44M30 46l18 18 18-18M24 78h48',
]

export function BrandStory() {
  return (
    <section className="brand" id="pause"><div className="wrap">
      <p className="eyebrow rv">{S.story.eyebrow}</p>
      <h2 className="rv">{S.story.titleA}<em>{S.story.titleEm}</em><br />{S.story.titleB}</h2>
      <div className="bgrid">
        <figure className="ph pausephoto pv">
          <Photo photo={STORE.wearingPhoto ? { src: STORE.wearingPhoto, alt: S.story.wearingAlt, credit: '' } : PHOTOS.pause} sizes="(max-width: 860px) 92vw, 45vw" />
        </figure>
        <div className="rv">
          <p>{S.story.p1}</p>
          <p style={{ marginTop: 20 }}>{S.story.p2}</p>
        </div>
      </div>
    </div></section>
  )
}

export function RitualSection() {
  const steps = STORE.howToSteps
  if (!steps.length) return null
  return (
    <section className="ritual" id="ritual"><div className="wrap">
      <p className="eyebrow rv">{S.ritual.eyebrow}</p><h2 className="rv">{S.ritual.title(steps.length)}</h2>
      <ol className="steps">
        {steps.map((s, i) => (
          <li className="rv" key={s.title}>
            <svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="44" opacity=".35" /><path d={STEP_ICONS[i % STEP_ICONS.length]} /></svg>
            <b>{String(i + 1).padStart(2, '0')}</b><h3>{s.title}</h3><p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div></section>
  )
}

export function ClosingSection() {
  return (
    <section className="closing"><div className="wrap">
      <div className="fan rv" aria-hidden="true">
        {VARIANTS.map((x, i) => (
          <div key={x.id} style={vars({ '--i': i, '--r': `${(i - 2) * 7}deg`, '--y': `${Math.abs(i - 2) * 10}px`, zIndex: 5 - Math.abs(i - 2) })}>
            <Package color={x.color} />
          </div>
        ))}
      </div>
      <h2 className="rv">{S.closing.titleA}<br />{S.closing.titleB}</h2>
      <a className="btn rv" href="#collection">{S.closing.cta}</a>
    </div></section>
  )
}
