import { useState } from 'react'
import { STORE, VARIANTS, fmt } from './data'
import { S } from './strings'

function FaqItem({ q, a, i }: { q: string; a: string; i: number }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="q rv">
      <button type="button" id={`b${i}`} aria-expanded={open} aria-controls={`a${i}`} onClick={() => setOpen(!open)}>{q}</button>
      <div className="a" id={`a${i}`} role="region" aria-labelledby={`b${i}`}><div><p>{a}</p></div></div>
    </div>
  )
}

// Questions whose answer depends on missing config are left out.
export function faqItems(): [string, string][] {
  const out: [string, string][] = [[S.faq.inBox.q, S.faq.inBox.a(STORE.maskCountPerBox)]]
  if (STORE.warmingDuration) out.push([S.faq.warmthDuration.q, S.faq.warmthDuration.a(STORE.warmingDuration)])
  const named = VARIANTS.filter((v) => v.scentName).map((v) => `${v.scentName} (${v.colorName})`)
  out.push([S.faq.pick.q, S.faq.pick.a(named.length === VARIANTS.length ? named.join(', ') : '')])
  if (STORE.deliveryAreas.length) {
    const list = STORE.deliveryAreas.map((a) => `${a.name}: ${fmt(a.fee)}`).join(', ')
    out.push([S.faq.delivery.q, S.faq.delivery.a(list, STORE.freeDeliveryThreshold ? S.faq.delivery.free(fmt(STORE.freeDeliveryThreshold)) : '')])
  } else out.push([S.faq.delivery.q, S.faq.deliveryPending])
  if (STORE.paymentMethods.length) out.push([S.faq.pay.q, S.faq.pay.a(STORE.paymentMethods.join(', '))])
  else out.push([S.faq.payPending.q, S.faq.payPending.a])
  if (STORE.safetyNotes.length) out.push([S.faq.precautions.q, S.faq.precautions.a(STORE.safetyNotes)])
  return out
}

export function FaqSection() {
  return <div className="faq" id="faq"><h2 className="rv">{S.faq.title}</h2>{faqItems().map(([q, a], i) => <FaqItem key={q} q={q} a={a} i={i} />)}</div>
}
