import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
export default function SplitFlap({ value }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setN((v) => Math.min(v + 3, value)), 70)
    return () => clearInterval(t)
  }, [value])
  return (
    <div className="flaps" role="img" aria-label={`${value} out of 100`}>
      {String(n).padStart(2, '0').split('').map((d, i) => <motion.span key={`${i}-${n}`} initial={{ rotateX: -80 }} animate={{ rotateX: 0 }} transition={{ duration: 0.07 }}>{d}</motion.span>)}
    </div>
  )
}
