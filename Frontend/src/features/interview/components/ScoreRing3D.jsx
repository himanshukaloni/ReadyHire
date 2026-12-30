import { useEffect, useState } from 'react'
import { animate } from 'framer-motion'
export default function ScoreRing3D({ score = 0 }) {
  const [n, setN] = useState(0)
  useEffect(() => animate(0, score, { duration: 1.3, onUpdate: setN }).stop, [score])
  const ring = { cx: 100, cy: 100, r: 80, fill: 'none', strokeWidth: 20 }
  return (
    <svg className="ring" viewBox="0 0 200 200" role="img" aria-label={`Match score ${score} out of 100`}>
      <circle {...ring} stroke="#dfd7c7" />
      {['#a66914', '#d48c28'].map((c, i) => (
        <circle key={c} {...ring} stroke={c} strokeLinecap="round" pathLength="100" strokeDasharray="100"
          strokeDashoffset={100 - n} transform={`translate(0 ${i ? 0 : 4}) rotate(-90 100 100)`} />
      ))}
      <text x="100" y="115" textAnchor="middle">{Math.round(n)}</text>
    </svg>
  )
}
