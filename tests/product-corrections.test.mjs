import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const data = await readFile(new URL('../src/data.ts', import.meta.url), 'utf8')
const app = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8')
const product = await readFile(new URL('../src/ProductSection.tsx', import.meta.url), 'utf8')
const bag = await readFile(new URL('../src/BagDrawer.tsx', import.meta.url), 'utf8')
const faq = await readFile(new URL('../src/FaqSection.tsx', import.meta.url), 'utf8')
const footer = await readFile(new URL('../src/SiteFooter.tsx', import.meta.url), 'utf8')
const strings = await readFile(new URL('../src/strings.ts', import.meta.url), 'utf8')
const index = await readFile(new URL('../index.html', import.meta.url), 'utf8')

function centralData() {
  assert.match(data, /price:\s*4/)
  assert.match(data, /price:\s*15/)
  assert.match(data, /originalPrice:\s*25/)
  assert.match(data, /40%|BOX_DISCOUNT/)
  for (const scent of ['Chamomile', 'Unscented', 'Lavender', 'Green Tea', 'Rose']) assert.match(data, new RegExp(scent))
  for (const asset of ['chamomile_steam_eye_mask_packaging.png', 'green_tea_steam_eye_mask_packaging.png', 'lavender_steam_eye_mask_packaging.png', 'rose_steam_eye_mask_packaging.png', 'unscented_steam_eye_mask_box.png']) assert.match(data, new RegExp(asset))
  assert.match(data, /sleeping-steam-eye-mask\.png/)
  assert.match(data, /screen-time\.png/)
  assert.match(data, /travel-flight\.png/)
  assert.match(data, /\+961 71 320500/)
  assert.match(data, /bagKey|parseBagKey/)
  assert.match(app, /out\[nextKey\].*\?\? 0|Math\.min\(MAX_QTY, \(out\[nextKey\]/s)
  assert.match(data, /title: 'Open'[\s\S]*title: 'Activate'[\s\S]*title: 'Warm'[\s\S]*title: 'Relax'[\s\S]*title: 'Dispose'/)
}

function collectionAndBag() {
  assert.match(product, /SINGLE|OFFERS/)
  assert.match(product, /offerId|offer/i)
  assert.match(product, /promo-price/)
  assert.match(product, /promo-exclusive/)
  assert.match(product, /promo-save/)
  assert.match(product, /toFixed\(2\)/)
  assert.match(bag, /parseBagKey|OFFERS/)
  assert.match(bag, /v\.name/)
  assert.match(bag, /offer\.price|price.*offer|offer.*price/)
}

function productInformationAndFooter() {
  assert.match(data, /Open the sealed pouch|sealed pouch/i)
  assert.match(data, /40.?°?C|automatically|20.?30|single-use/i)
  assert.match(`${faq}\n${data}`, /sensitive|children|eye condition|single-use/i)
  assert.doesNotMatch(strings, /cash on delivery or Whish/i)
  assert.match(footer, /WhatsApp|WHATSAPP|wa\.me/i)
}

function crawlerMetadata() {
  assert.match(index, /Aurelle.*Christmas Offer/i)
  assert.match(index, /single mask.*\$4|\$4.*single mask/i)
  assert.match(index, /box of 5.*\$15|\$15.*box of 5/i)
  assert.doesNotMatch(index, /\$20|76831948/)
  assert.match(index, /application\/ld\+json/)
}

centralData()
collectionAndBag()
productInformationAndFooter()
crawlerMetadata()
console.log('Aurelle product correction checks passed')
