import { PHOTOS } from './data'
import { Photo } from './Photo'
import { S } from './strings'

const MOMENT_PHOTOS = [PHOTOS.screen, PHOTOS.sleep, PHOTOS.travel]

export function UseMoments() {
  return (
    <section className="moments" aria-labelledby="moments-t"><div className="wrap">
      <p className="eyebrow">{S.moments.eyebrow}</p>
      <h2 id="moments-t">{S.moments.title}</h2>
      <ul>
        {S.moments.items.map((m, i) => (
          <li key={m.t} className="pv" style={{ transitionDelay: `${i * 0.08}s` }}>
            <figure className="ph"><Photo photo={MOMENT_PHOTOS[i]} sizes="(max-width: 700px) 92vw, 33vw" /></figure>
            <h3>{m.t}</h3>
            <p>{m.d}</p>
          </li>
        ))}
      </ul>
    </div></section>
  )
}
