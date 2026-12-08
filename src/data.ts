// Store facts and owner-editable config. All user-facing copy lives in strings.ts.
// Rule: an empty string, empty array or null hides the UI that depends on it.
import { S } from './strings'

export const BRAND = 'Aurelle'
export const MAX_QTY = 20 // per item, in the bag and on the product picker

// ---- Known facts ----
export const BOX = { masks: 5, price: 20 } as const
export const PER_MASK = BOX.price / BOX.masks
export const fmt = (n: number) => '$' + (Number.isInteger(n) ? String(n) : n.toFixed(2))

export type ScentId = 'blue' | 'green' | 'pink' | 'lav' | 'yel'
export type Bag = Record<string, number>

// ---- Owner config: fill these in ----
export type Scent = { color: string; colorName: string; scentName: string; shortMood: string; notes?: string }
export type DeliveryArea = { name: string; fee: number }
export type Bundle = { label: string; boxes: number; price: number }
export type Review = { name: string; area: string; text: string; rating: 1 | 2 | 3 | 4 | 5 }

export type StoreConfig = {
  scents: Record<ScentId, Scent>
  discoveryBox: { enabled: boolean; price: number }
  warmingMinutes: number | null
  maskCountPerBox: number
  safetyNotes: string[]
  howToSteps: { title: string; text: string }[]
  whatsappNumber: string
  deliveryAreas: DeliveryArea[]
  freeDeliveryThreshold: number | null
  paymentMethods: string[]
  bundles: Bundle[]
  reviews: Review[]
  instagramUrl: string
  siteUrl: string
  ogImage: string
  metaPixelId: string
  analyticsId: string
  giftBanner: { enabled: boolean; text: string }
  wearingPhoto: string
}

export const STORE: StoreConfig = {
  // ASSUMPTION (confirm with owner): each color is a different scent, and a box holds 5 masks of that one scent.
  // TODO: scentName and shortMood for each color. Until set, the color name is shown instead.
  scents: {
    blue: { color: '#C8DCE9', colorName: 'Powder Blue', scentName: '', shortMood: '' },
    green: { color: '#C5D2BB', colorName: 'Botanical Sage', scentName: '', shortMood: '' },
    pink: { color: '#E6C3CD', colorName: 'Dusty Blush', scentName: '', shortMood: '' },
    lav: { color: '#CFC5E3', colorName: 'Soft Lavender', scentName: '', shortMood: '' },
    yel: { color: '#E6D49D', colorName: 'Golden Cream', scentName: '', shortMood: '' },
  },
  discoveryBox: { enabled: true, price: 20 }, // ASSUMPTION (confirm): one mask of each scent, $20. Shown from P1.
  warmingMinutes: null, // TODO: from packaging, e.g. 20
  maskCountPerBox: BOX.masks,
  safetyNotes: [], // TODO: from packaging
  howToSteps: [], // TODO: { title: 'Open', text: '...' } from packaging. The ritual section is hidden while empty.
  whatsappNumber: '+96176831948',
  deliveryAreas: [], // TODO: e.g. { name: 'Beirut', fee: 3 }. While empty, the delivery fee is confirmed on WhatsApp.
  freeDeliveryThreshold: null, // TODO: e.g. 40
  paymentMethods: [], // TODO: e.g. 'Cash on delivery', 'Whish', 'OMT'. Hidden while empty.
  bundles: [], // TODO: e.g. { label: '2 boxes', boxes: 2, price: 36 }
  reviews: [], // TODO: real customer reviews only
  instagramUrl: '', // TODO
  siteUrl: '', // TODO: e.g. 'https://aurelle.example'
  ogImage: '', // TODO: absolute URL to a 1200×630 image
  metaPixelId: '', // TODO
  analyticsId: '', // TODO: GA4 'G-…'
  giftBanner: { enabled: false, text: '' }, // TODO: seasonal gift banner
  wearingPhoto: '', // TODO: your own photo of someone wearing the Aurelle mask (URL). Replaces the stock photo in "The pause".
}

// Lifestyle photos from Unsplash, free for commercial use under the Unsplash License (no attribution required).
// They show the moments the mask is for, not the mask itself: swap in your own product photos when you have them.
export type Photo = { src: string; alt: string; credit: string; pos?: string }
export const PHOTOS = {
  screen: { src: 'https://images.unsplash.com/photo-1713947505871-01e74aca3015', alt: 'A woman focused on her laptop at a desk', credit: 'Vitaly Gariev', pos: '72% 40%' },
  sleep: { src: 'https://images.unsplash.com/photo-1758273239410-1c5b9e17679b', alt: 'A woman lying in bed, winding down for the night', credit: 'Vitaly Gariev', pos: '52% 45%' },
  travel: { src: 'https://images.unsplash.com/photo-1492134316208-56100325092e', alt: 'A woman resting by an airplane window', credit: 'Ethan Sykes', pos: '78% 50%' },
  pause: { src: 'https://images.unsplash.com/photo-1559812193-b183879f4ffc', alt: 'A woman resting with her eyes closed', credit: 'Houcine Ncib', pos: '40% 18%' },
} satisfies Record<string, Photo>
export const imgUrl = (src: string, w: number) => (src.includes('images.unsplash.com') ? `${src}?w=${w}&q=70&auto=format&fit=crop` : src)

// ---- Derived helpers ----
export const SCENT_IDS: ScentId[] = ['blue', 'green', 'pink', 'lav', 'yel']
export const VARIANTS = SCENT_IDS.map((id) => {
  const s = STORE.scents[id]
  return { id, color: s.color, colorName: s.colorName, scentName: s.scentName, name: s.scentName || s.colorName, mood: s.shortMood || S.colorMood[id] }
})
export type Variant = (typeof VARIANTS)[number]

export const WHATSAPP_DIGITS = STORE.whatsappNumber.replace(/\D/g, '')
export const HAS_RITUAL = STORE.howToSteps.length > 0

export const NAV_LINKS: [string, string][] = [
  ['#collection', S.nav.collection],
  ['#pause', S.nav.pause],
  ...(HAS_RITUAL ? [['#ritual', S.nav.ritual] as [string, string]] : []),
  ['#faq', S.nav.faq],
]

export const boxLine = (price = BOX.price) => S.price.boxLine(BOX.masks, fmt(price), fmt(price / BOX.masks))
