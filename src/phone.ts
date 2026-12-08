// Lebanese mobile numbers. Accepts "76 123 456", "076123456", "+961 76 123 456", "00961 3 123 456".
// Mobile prefixes: 3 (7 digits total), and 70, 71, 76, 78, 79, 81 (8 digits total).
const MOBILE = /^(3\d{6}|(70|71|76|78|79|81)\d{6})$/

export function parseLbMobile(raw: string): string | null {
  let d = raw.replace(/[\s\-().]/g, '')
  if (d.startsWith('+')) d = d.slice(1)
  else if (d.startsWith('00')) d = d.slice(2)
  if (d.startsWith('961')) d = d.slice(3)
  if (d.startsWith('0')) d = d.slice(1)
  return MOBILE.test(d) ? d : null
}

export function formatLb(local: string): string {
  return local.length === 7
    ? `+961 ${local[0]} ${local.slice(1, 4)} ${local.slice(4)}`
    : `+961 ${local.slice(0, 2)} ${local.slice(2, 5)} ${local.slice(5)}`
}
