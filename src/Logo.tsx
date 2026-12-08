import { BRAND } from './data'
import mark from './assets/mark.png'

// Brand lockup: the leaf-and-face mark to the left of the wordmark.
export function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  return (
    <span className={'lockup ' + size}>
      <img src={mark} alt="" width={640} height={770} aria-hidden="true" />
      <span className="word">{BRAND}</span>
    </span>
  )
}
