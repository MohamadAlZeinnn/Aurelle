import { useId } from 'react'

export function Package({ color }: { color: string }) {
  const id = 'g' + useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 200 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Package">
      <defs>
        <linearGradient id={id} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".45" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#25251F" stopOpacity=".08" />
        </linearGradient>
      </defs>
      <polygon points="176,10 192,22 192,258 176,262" fill={color} />
      <polygon points="176,10 192,22 192,258 176,262" fill="#25251F" opacity=".14" />
      <rect x="8" y="10" width="168" height="252" rx="7" fill={color} />
      <rect x="8" y="10" width="168" height="252" rx="7" fill={`url(#${id})`} />
      <rect x="8" y="10" width="168" height="5" rx="3" fill="#fff" opacity=".5" />
      <g fill="none" stroke="#25251F" strokeWidth="1.1" strokeLinecap="round" opacity=".55">
        <path d="M92 250C90 200 96 160 92 120" />
        <path d="M92 210c-18-4-26-16-26-30 16 2 26 14 26 30zM92 180c16-4 24-14 24-28-15 2-24 12-24 28zM92 150c-12-4-18-12-18-24 12 2 18 10 18 24z" />
        <path d="M40 250c4-30 12-50 30-62M146 250c-4-26-14-44-30-54" />
      </g>
      <text x="92" y="58" textAnchor="middle" fontFamily="Fraunces,Georgia,serif" fontSize="15" letterSpacing="3.5" fill="#25251F">AURELLE</text>
      <text x="92" y="76" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="7" letterSpacing="2" fill="#25251F" opacity=".7">STEAM EYE MASK</text>
    </svg>
  )
}

export function Sprig({ style }: { style: React.CSSProperties }) {
  return (
    <svg className="botan" viewBox="0 0 120 220" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" style={style} aria-hidden="true">
      <path d="M60 220C58 160 66 110 58 40" />
      <path d="M60 170c-24-6-34-22-34-40 22 3 34 18 34 40zM60 120c22-6 30-20 30-36-20 3-30 16-30 36zM58 80c-16-4-24-14-24-28 16 2 24 12 24 28z" />
    </svg>
  )
}
