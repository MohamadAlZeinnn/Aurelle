// Store facts and owner-editable config. All user-facing copy lives in strings.ts.
// Rule: an empty string, empty array or null hides the UI that depends on it.
import { S } from './strings'
import sleepingMaskPhoto from './assets/sleeping-steam-eye-mask.png'
import screenTimePhoto from './assets/screen-time.png'
import travelFlightPhoto from './assets/travel-flight.png'
import chamomileImage from './assets/products/chamomile_steam_eye_mask_packaging.png'
import greenTeaImage from './assets/products/green_tea_steam_eye_mask_packaging.png'
import lavenderImage from './assets/products/lavender_steam_eye_mask_packaging.png'
import roseImage from './assets/products/rose_steam_eye_mask_packaging.png'
import unscentedImage from './assets/products/unscented_steam_eye_mask_box.png'

export const BRAND = 'Aurelle'
export const MAX_QTY = 20 // per item, in the bag and on the product picker

// ---- Known facts ----
export const SINGLE = { id: 'single', masks: 1, price: 4 } as const
export const BOX = { id: 'box', masks: 5, price: 15, originalPrice: 25 } as const
export const OFFERS = [SINGLE, BOX] as const
export type OfferId = (typeof OFFERS)[number]['id']
export const PROMOTION = 'Christmas Offer'
export const BOX_DISCOUNT = Math.round((1 - BOX.price / BOX.originalPrice) * 100)
export const PER_MASK = BOX.price / BOX.masks
export const fmt = (n: number) => '$' + (Number.isInteger(n) ? String(n) : n.toFixed(2))

export type ScentId = 'blue' | 'green' | 'pink' | 'lav' | 'yel'
export type Bag = Record<string, number>

// ---- Owner config: fill these in ----
export type Scent = { color: string; colorName: string; scentName: string; shortMood: string; notes?: string; image?: string }
export type DeliveryArea = { name: string; fee: number }
export type Bundle = { label: string; boxes: number; price: number }
export type Review = { name: string; area: string; text: string; rating: 1 | 2 | 3 | 4 | 5 }

export type StoreConfig = {
  scents: Record<ScentId, Scent>
  discoveryBox: { enabled: boolean; price: number }
  warmingDuration: string | null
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
  // Each color is a confirmed scent from the supplied packaging references.
  scents: {
    blue: { color: '#C8DCE9', colorName: 'Unscented', scentName: 'Unscented', shortMood: 'Clean and simple, for a quiet reset.', image: unscentedImage },
    green: { color: '#C5D2BB', colorName: 'Green Tea', scentName: 'Green Tea', shortMood: 'Green and grounded, for a slower breath.', image: greenTeaImage },
    pink: { color: '#E6C3CD', colorName: 'Rose', scentName: 'Rose', shortMood: 'Gentle and warm, for an evening wind-down.', image: roseImage },
    lav: { color: '#CFC5E3', colorName: 'Lavender', scentName: 'Lavender', shortMood: 'Hushed and dreamy, for the end of a long one.', image: lavenderImage },
    yel: { color: '#E6D49D', colorName: 'Chamomile', scentName: 'Chamomile', shortMood: 'Soft and easy, for a bright little reset.', image: chamomileImage },
  },
  discoveryBox: { enabled: false, price: BOX.price },
  warmingDuration: '20–30 minutes',
  maskCountPerBox: BOX.masks,
  safetyNotes: [
    'If you have sensitive eyes or an eye condition, check the manufacturer warnings and ask a healthcare professional before use.',
    'Stop using the mask if you experience discomfort or irritation.',
    'Keep the product away from children.',
    'The mask is single-use; dispose of it after use.',
  ],
  howToSteps: [
    { title: 'Open', text: 'Open the sealed pouch.' },
    { title: 'Activate', text: 'The mask activates automatically when exposed to air.' },
    { title: 'Warm', text: 'It warms to approximately 40°C.' },
    { title: 'Relax', text: 'Place it over closed eyes and relax for approximately 20–30 minutes.' },
    { title: 'Dispose', text: 'Remove the mask and dispose of it after use.' },
  ],
  whatsappNumber: '+961 71 320500',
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
  screen: { src: screenTimePhoto, alt: 'A woman focused on her laptop at a desk', credit: '', pos: '72% 40%' },
  sleep: { src: sleepingMaskPhoto, alt: 'A woman relaxing in bed wearing a steam eye mask', credit: '', pos: '52% 45%' },
  travel: { src: travelFlightPhoto, alt: 'A woman relaxing beside an airplane window', credit: '', pos: '78% 50%' },
  pause: { src: 'https://images.unsplash.com/photo-1559812193-b183879f4ffc', alt: 'A woman resting with her eyes closed', credit: 'Houcine Ncib', pos: '40% 18%' },
} satisfies Record<string, Photo>
export const imgUrl = (src: string, w: number) => (src.includes('images.unsplash.com') ? `${src}?w=${w}&q=70&auto=format&fit=crop` : src)

// ---- Derived helpers ----
export const SCENT_IDS: ScentId[] = ['blue', 'green', 'pink', 'lav', 'yel']
export const VARIANTS = SCENT_IDS.map((id) => {
  const s = STORE.scents[id]
  return { id, color: s.color, colorName: s.colorName, scentName: s.scentName, name: s.scentName || s.colorName, mood: s.shortMood || S.colorMood[id], image: s.image || '' }
})
export type Variant = (typeof VARIANTS)[number]

export const WHATSAPP_DIGITS = STORE.whatsappNumber.replace(/\D/g, '')
export const HAS_RITUAL = STORE.howToSteps.length > 0

export const bagKey = (variantId: string, offerId: OfferId) => `${variantId}:${offerId}`
export const parseBagKey = (key: string): { variantId: string; offerId: OfferId } => {
  const [variantId, offerId] = key.split(':')
  return { variantId, offerId: offerId === SINGLE.id ? SINGLE.id : BOX.id }
}
export const offerFor = (offerId: OfferId) => offerId === SINGLE.id ? SINGLE : BOX

export const NAV_LINKS: [string, string][] = [
  ['#collection', S.nav.collection],
  ['#pause', S.nav.pause],
  ...(HAS_RITUAL ? [['#ritual', S.nav.ritual] as [string, string]] : []),
  ['#faq', S.nav.faq],
]

export const boxLine = (price = BOX.price) => S.price.boxLine(BOX.masks, fmt(price), fmt(price / BOX.masks))
