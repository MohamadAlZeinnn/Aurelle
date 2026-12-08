import type { CSSProperties } from 'react'
import { imgUrl } from './data'
import type { Photo as P } from './data'

type Props = { photo: P; sizes: string; className?: string; eager?: boolean }

// Responsive, lazy-loaded photo. Width/height keep layout stable while it loads.
export function Photo({ photo, sizes, className, eager }: Props) {
  const ws = [400, 700, 1000, 1400]
  return (
    <img
      className={className}
      src={imgUrl(photo.src, 800)}
      srcSet={photo.src.includes('images.unsplash.com') ? ws.map((w) => `${imgUrl(photo.src, w)} ${w}w`).join(', ') : undefined}
      sizes={sizes}
      alt={photo.alt}
      width={800}
      height={1000}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={{ objectPosition: photo.pos ?? 'center' } as CSSProperties}
    />
  )
}
