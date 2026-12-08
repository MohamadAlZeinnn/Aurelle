import { useEffect, useState } from 'react'
import { S } from './strings'

// Rotating line of calm, unwind-themed copy above the header.
// Pauses while hovered or focused; holds still when the visitor prefers reduced motion.
const EVERY = 4200

export function AnnounceBar() {
  const lines = S.announce
  const [i, setI] = useState(0)
  const [hold, setHold] = useState(false)

  useEffect(() => {
    if (hold || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => setI((n) => (n + 1) % lines.length), EVERY)
    return () => window.clearInterval(t)
  }, [hold, lines.length])

  return (
    <div className="annc" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <a className="annc-msg" href="#collection">
        <span className="annc-swap" key={i}>{lines[i]}</span>
      </a>
    </div>
  )
}
