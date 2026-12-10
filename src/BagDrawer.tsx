import { useEffect, useId, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { BRAND, MAX_QTY, SINGLE, STORE, VARIANTS, WHATSAPP_DIGITS, boxLine, offerFor, parseBagKey, fmt } from './data'
import type { Bag } from './data'
import { Package } from './Package'
import { formatLb, parseLbMobile } from './phone'
import { S } from './strings'

const X = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
)

type Props = { open: boolean; onClose: () => void; bag: Bag; setBag: (b: Bag) => void }
type Details = { name: string; phone: string; area: string; addr: string; pay: string }
type Field = keyof Details

// Delivery details are remembered on this device only (never put in a URL except the wa.me order link).
const DETAILS_KEY = 'aurelle-details'
const EMPTY: Details = { name: '', phone: '', area: '', addr: '', pay: '' }
function loadDetails(): Details {
  try {
    const d = { ...EMPTY, ...JSON.parse(localStorage.getItem(DETAILS_KEY) || '{}') } as Details
    if (!STORE.deliveryAreas.some((a) => a.name === d.area)) d.area = ''
    if (!STORE.paymentMethods.includes(d.pay)) d.pay = ''
    return d
  } catch { return EMPTY }
}

const HAS_AREAS = STORE.deliveryAreas.length > 0
const HAS_PAY = STORE.paymentMethods.length > 0

export function BagDrawer({ open, onClose, bag, setBag }: Props) {
  const [d, setD] = useState<Details>(loadDetails)
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({})
  const [sent, setSent] = useState(false)
  const drawerRef = useRef<HTMLElement>(null)
  const modalRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const sentTitleRef = useRef<HTMLHeadingElement>(null)
  const orderBtnRef = useRef<HTMLButtonElement>(null)
  const uid = useId()

  const lines = Object.entries(bag).map(([key, quantity]) => {
    const parsed = parseBagKey(key)
    const variant = VARIANTS.find((v) => v.id === parsed.variantId)
    return variant ? { ...variant, id: key, offer: offerFor(parsed.offerId), quantity } : null
  }).filter((line): line is (typeof VARIANTS)[number] & { offer: ReturnType<typeof offerFor>; quantity: number } => !!line && line.quantity > 0)
  const items = lines.reduce((t, line) => t + line.quantity, 0)
  const subtotal = lines.reduce((t, line) => t + line.quantity * line.offer.price, 0)
  const area = STORE.deliveryAreas.find((a) => a.name === d.area)
  const free = STORE.freeDeliveryThreshold != null && subtotal >= STORE.freeDeliveryThreshold
  const fee = area ? (free ? 0 : area.fee) : null
  const total = subtotal + (fee ?? 0)
  const phone = parseLbMobile(d.phone)

  const errors: Partial<Record<Field, string>> = {}
  if (!d.name.trim()) errors.name = S.bag.nameErr
  if (!phone) errors.phone = S.bag.phoneErr
  if (HAS_AREAS && !area) errors.area = S.bag.areaErr
  if (!d.addr.trim()) errors.addr = S.bag.addressErr
  if (HAS_PAY && !d.pay) errors.pay = S.bag.paymentErr
  const valid = Object.keys(errors).length === 0
  const label: Record<Field, string> = { name: S.bag.name, phone: S.bag.phone, area: S.bag.area, addr: S.bag.address, pay: S.bag.payment }
  const err = (f: Field) => (touched[f] ? errors[f] : undefined)

  const deliveryText = !HAS_AREAS ? S.bag.deliveryChat : fee == null ? S.bag.deliveryPickArea : fee === 0 ? S.bag.deliveryFree : fmt(fee)

  const message = () => [
    S.wa.hello(BRAND),
    ...lines.map((line) => S.wa.orderLine(line.quantity, `${S.productName}, ${line.name}`, line.offer.id === SINGLE.id ? S.product.single : S.product.box, fmt(line.quantity * line.offer.price))),
    '',
    `${S.wa.subtotal}: ${fmt(subtotal)}`,
    `${S.wa.delivery}${area ? ` (${area.name})` : ''}: ${fee == null ? S.wa.deliveryChat : fee === 0 ? S.wa.free : fmt(fee)}`,
    `${S.wa.total}: ${fmt(total)}${fee == null ? ` ${S.bag.plusDelivery}` : ''}`,
    '',
    `${S.wa.name}: ${d.name.trim()}`,
    `${S.wa.phone}: ${phone ? formatLb(phone) : ''}`,
    ...(area ? [`${S.wa.area}: ${area.name}`] : []),
    `${S.wa.address}: ${d.addr.trim()}`,
    ...(d.pay ? [`${S.wa.payment}: ${d.pay}`] : []),
  ].join('\n')
  const waUrl = () => `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(message())}`

  useEffect(() => {
    try { localStorage.setItem(DETAILS_KEY, JSON.stringify(d)) } catch { /* storage unavailable */ }
  }, [d])

  const set = (f: Field, v: string) => setD((p) => ({ ...p, [f]: v }))
  const blur = (f: Field) => () => setTouched((t) => ({ ...t, [f]: true }))

  const setQty = (id: string, q: number) => {
    const next = { ...bag, [id]: Math.min(MAX_QTY, q) }
    if (next[id] < 1) delete next[id]
    setBag(next)
  }

  // Latest values for the key handler, so the open/close effect only runs when `open` changes.
  const live = useRef({ sent, onClose })
  live.current = { sent, onClose }

  useEffect(() => {
    if (!open) { setSent(false); return }
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      const modal = live.current.sent
      if (e.key === 'Escape') { modal ? setSent(false) : live.current.onClose(); return }
      if (e.key !== 'Tab') return
      const root = modal ? modalRef.current : drawerRef.current
      const f = root?.querySelectorAll<HTMLElement>('button:not([disabled]),a[href],input,textarea,select')
      if (!f || !f.length) return
      const a = f[0], z = f[f.length - 1]
      if (!root?.contains(document.activeElement)) { e.preventDefault(); a.focus() }
      else if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; prev?.focus() }
  }, [open])

  const wasSent = useRef(false)
  useEffect(() => {
    if (!open) { wasSent.current = false; return }
    if (sent) sentTitleRef.current?.focus()
    else if (wasSent.current) (orderBtnRef.current ?? closeRef.current)?.focus()
    wasSent.current = sent
  }, [sent, open])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!valid) { setTouched({ name: true, phone: true, area: true, addr: true, pay: true }); return }
    window.open(waUrl(), '_blank', 'noopener')
    setSent(true)
  }

  const finish = () => { setBag({}); setTouched({}); setSent(false); onClose() }

  const fieldProps = (f: Field) => ({
    id: uid + f,
    value: d[f],
    onBlur: blur(f),
    'aria-invalid': !!err(f),
    'aria-describedby': err(f) ? uid + f + 'e' : undefined,
  })
  const errMsg = (f: Field) => err(f) && <p className="err" id={uid + f + 'e'}>{err(f)}</p>

  return (
    <>
      <div className={'scrim' + (open ? ' open' : '')} onClick={onClose} />
      <aside ref={drawerRef} className={'drawer' + (open ? ' open' : '')} role="dialog" aria-modal="true" aria-labelledby="dt" aria-hidden={!open || sent}>
        <header>
          <h2 id="dt">{S.bag.title}{items > 0 && <span className="dcount"> ({items})</span>}</h2>
          <button ref={closeRef} className="xb" type="button" aria-label={S.bag.close} onClick={onClose}>{X}</button>
        </header>

        {lines.length === 0 ? (
          <div className="empty">
            <svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="currentColor" strokeWidth=".8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5.2 8.5h13.6l-1 11.2a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9L5.2 8.5z" />
              <path d="M8.8 8.5V7a3.2 3.2 0 0 1 6.4 0v1.5" />
              <path d="M12 17.5c-2-.4-3-1.8-3-3.5 2 .2 3 1.6 3 3.5zM12 17.5c2-.4 3-1.8 3-3.5-2 .2-3 1.6-3 3.5z" />
            </svg>
            <h3>{S.bag.emptyTitle}</h3>
            <p>{S.bag.emptyText}</p>
            <a className="btn ghost" href="#collection" onClick={onClose}>{S.bag.emptyCta}</a>
          </div>
        ) : (
          <form className="dform" onSubmit={submit} noValidate>
            <div className="dbody">
              <ul className="items">
                {lines.map((v) => (
                  <li className="it" key={v.id}>
                    <div><Package color={v.color} /></div>
                    <div>
                      {S.productName} · {v.name}
                      <small>{v.offer.id === SINGLE.id ? S.price.single(fmt(SINGLE.price)) : boxLine()}</small>
                      <div className="qty" role="group" aria-label={S.bag.qtyFor(v.name)}>
                        <button type="button" aria-label={bag[v.id] === 1 ? S.bag.remove(v.name) : S.bag.dec(v.name)} onClick={() => setQty(v.id, bag[v.id] - 1)}>−</button>
                        <output aria-live="polite">{bag[v.id]}</output>
                        <button type="button" aria-label={S.bag.inc(v.name)} disabled={bag[v.id] >= MAX_QTY} onClick={() => setQty(v.id, bag[v.id] + 1)}>+</button>
                      </div>
                    </div>
                    <div className="it-end">
                      <span className="lt">{fmt(bag[v.id] * v.offer.price)}</span>
                      <button type="button" className="rm" aria-label={S.bag.remove(v.name)} onClick={() => setQty(v.id, 0)}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l.8 12.5h9.4L17.5 7M10 11v5.5M14 11v5.5" /></svg>
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="f">
                <label htmlFor={uid + 'name'}>{S.bag.name}</label>
                <input {...fieldProps('name')} autoComplete="name" required onChange={(e) => set('name', e.target.value)} />
                {errMsg('name')}

                <label htmlFor={uid + 'phone'}>{S.bag.phone}</label>
                <div className="phone">
                  <span aria-hidden="true">+961</span>
                  <input {...fieldProps('phone')} type="tel" inputMode="tel" autoComplete="tel-national" required placeholder={S.bag.phonePlaceholder}
                    aria-describedby={err('phone') ? uid + 'phonee' : uid + 'phoneh'} onChange={(e) => set('phone', e.target.value)} />
                </div>
                <span id={uid + 'phoneh'} className="fhint">{S.bag.phoneHint}</span>
                {errMsg('phone')}

                {HAS_AREAS && <>
                  <label htmlFor={uid + 'area'}>{S.bag.area}</label>
                  <select {...fieldProps('area')} required onChange={(e) => { set('area', e.target.value); setTouched((t) => ({ ...t, area: true })) }}>
                    <option value="">{S.bag.areaPick}</option>
                    {STORE.deliveryAreas.map((a) => <option key={a.name} value={a.name}>{a.name} · {fmt(a.fee)}</option>)}
                  </select>
                  {errMsg('area')}
                </>}

                <label htmlFor={uid + 'addr'}>{S.bag.address}</label>
                <textarea {...fieldProps('addr')} rows={2} autoComplete="street-address" required placeholder={S.bag.addressHint} onChange={(e) => set('addr', e.target.value)} />
                {errMsg('addr')}

                {HAS_PAY && (
                  <fieldset className="pay" aria-describedby={err('pay') ? uid + 'paye' : undefined}>
                    <legend>{S.bag.payment}</legend>
                    {STORE.paymentMethods.map((m) => (
                      <label key={m}><input type="radio" name="pay" value={m} checked={d.pay === m} onChange={() => { set('pay', m); setTouched((t) => ({ ...t, pay: true })) }} /> {m}</label>
                    ))}
                    {errMsg('pay')}
                  </fieldset>
                )}

              </div>
            </div>

            <div className="dfoot">
              <dl className="sums">
                <div><dt>{S.bag.subtotal}</dt><dd>{fmt(subtotal)}</dd></div>
                <div><dt>{S.bag.delivery}{area ? ` · ${area.name}` : ''}</dt><dd>{deliveryText}</dd></div>
                <div className="grand"><dt>{S.bag.total}</dt><dd>{fmt(total)}{fee == null && <small> {S.bag.plusDelivery}</small>}</dd></div>
              </dl>
              <button ref={orderBtnRef} className="btn" type="submit" style={{ width: '100%' }} disabled={!valid} aria-describedby={valid ? undefined : uid + 'miss'}>{S.bag.order}</button>
              {!valid && <p className="hint" id={uid + 'miss'}>{S.bag.missing((Object.keys(errors) as Field[]).map((f) => label[f].toLowerCase()))}</p>}
            </div>
          </form>
        )}
      </aside>

      <div ref={modalRef} className={'modal' + (open && sent ? ' open' : '')} role="dialog" aria-modal="true" aria-labelledby="mt" onClick={(e) => e.target === e.currentTarget && setSent(false)}>
        <div className="mcard">
          <button className="mx" type="button" aria-label={S.bag.closeModal} onClick={() => setSent(false)}>{X}</button>
          <h2 id="mt" tabIndex={-1} ref={sentTitleRef}>{S.bag.sentTitle}</h2>
          <p className="mlead">{S.bag.sentText}</p>
          <p className="note" style={{ marginTop: 0, marginBottom: 20 }}>{S.bag.sentRetryA}<a href={sent ? waUrl() : undefined} target="_blank" rel="noopener">{S.bag.sentRetry}</a>.</p>
          <div className="mbtns">
            <button className="btn ghost" type="button" onClick={() => setSent(false)}>{S.bag.keep}</button>
            <button className="btn" type="button" onClick={finish}>{S.bag.clear}</button>
          </div>
        </div>
      </div>
    </>
  )
}
