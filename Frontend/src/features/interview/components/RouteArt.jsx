const line = 'M20 330 H140 L250 220 V110 L310 50 H460'
const stops = [[30, 330, 'Resume'], [140, 330, 'Questions'], [250, 170, 'Practice'], [450, 50, 'Offer']]
export default function RouteArt() {
  return (
    <svg className="art" viewBox="0 0 500 380" role="img" aria-label="A train line running from Resume to Offer">
      <path d="M20 90 H120 L330 300 H480" stroke="#e0402a" />
      <path d="M90 20 V240 L150 300 H420" stroke="#00785a" />
      <path className="draw" d={line} pathLength="1" stroke="#f4c20d" />
      {stops.map(([x, y, t]) => <g key={t}><circle cx={x} cy={y} r="11" /><text x={x} y={y + 36}>{t}</text></g>)}
      <rect x="-18" y="-10" width="36" height="20" rx="8"><animateMotion dur="7s" repeatCount="indefinite" rotate="auto" path={line} /></rect>
    </svg>
  )
}
