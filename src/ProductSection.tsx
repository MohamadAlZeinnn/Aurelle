import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { BOX, BOX_DISCOUNT, MAX_QTY, OFFERS, PROMOTION, SINGLE, VARIANTS, fmt } from './data'
import { Package } from './Package'
import { S } from './strings'

const vars = (o: Record<string, string | number>) => o as CSSProperties

type Props = { onAdd: (variantId: string, quantity: number, offerId: 'single' | 'box') => void }

export function ProductSection({ onAdd }: Props) {
  const [sel, setSel] = useState(0)
  const [cur, setCur] = useState(0)
  const [out, setOut] = useState(false)
  const [qty, setQty] = useState(1)
  const [offerId, setOfferId] = useState<'single' | 'box'>(BOX.id)
  const [added, setAdded] = useState(false)

  useEffect(() => { document.documentElement.style.setProperty('--accent', VARIANTS[cur].color) }, [cur])

  const pick = (i: number) => {
    setSel(i); setOut(true)
    setTimeout(() => { setCur(i); setOut(false) }, 220)
  }

  const add = () => {
    onAdd(VARIANTS[cur].id, qty, offerId)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  const v = VARIANTS[cur]
  const offer = OFFERS.find((x) => x.id === offerId) ?? BOX
  return (
    <section className="collect" id="collection"><div className="wrap buy">
      <div className="showcase rv"><div className={'big' + (out ? ' out' : '')}>{v.image ? <img src={v.image} alt={`${v.name} steam eye mask box`} /> : <Package color={v.color} />}</div></div>
      <div className="rv">
        <p className="eyebrow">{v.name}</p>
        <h2>{S.productName}</h2>
        <p style={{ color: 'var(--mute)', maxWidth: '28em', minHeight: '3.2em' }}>{v.mood}</p>
        <fieldset className="swatches">
          <legend>{S.product.chooseOffer}</legend>
          {OFFERS.map((x) => (
            <label className="sw" key={x.id}>
              <input type="radio" name="offer" value={x.id} checked={offerId === x.id} onChange={() => setOfferId(x.id)} />
              <span><i style={vars({ '--c': v.color })} />{x.id === SINGLE.id ? S.product.single : S.product.box}</span>
            </label>
          ))}
        </fieldset>
        <fieldset className="swatches">
          <legend>{S.product.chooseColor}</legend>
          {VARIANTS.map((x, i) => (
            <label className="sw" key={x.id}>
              <input type="radio" name="v" value={i} checked={sel === i} onChange={() => pick(i)}
                aria-label={x.scentName ? `${x.scentName} (${x.colorName})` : x.colorName} />
              <span><i style={vars({ '--c': x.color })} />{x.name}</span>
            </label>
          ))}
        </fieldset>
        {offer.id === SINGLE.id ? (
          <p className="price">{S.price.single(fmt(SINGLE.price))} · {PROMOTION}</p>
        ) : (
          <div className="promo-price" aria-label={`${S.product.box} ${fmt(BOX.price)}`}>
            <span className="promo-exclusive">{S.price.exclusive}</span>
            <div className="promo-price-row">
              <strong className="promo-current">${BOX.price.toFixed(2)}</strong>
              <del className="promo-original">${BOX.originalPrice.toFixed(2)}</del>
              <span className="promo-save">{S.price.save(BOX_DISCOUNT)}</span>
            </div>
            <p className="promo-info">{S.price.masks(BOX.masks)}</p>
            <p className="promo-calm">{S.price.calm(fmt(BOX.price / BOX.masks))}</p>
          </div>
        )}
        <div className="row">
          <div className="qty" role="group" aria-label={S.product.qty}>
            <button type="button" aria-label={S.product.dec} onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
            <output aria-live="polite">{qty}</output>
            <button type="button" aria-label={S.product.inc} disabled={qty >= MAX_QTY} onClick={() => setQty(Math.min(MAX_QTY, qty + 1))}>+</button>
          </div>
          <button type="button" className="btn" onClick={add}>{added ? S.product.added : S.product.add}</button>
        </div>
      </div>
    </div></section>
  )
}
