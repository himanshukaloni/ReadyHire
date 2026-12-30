import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
const spring = { stiffness: 350, damping: 20, mass: 0.5 }
export default function MagneticButton({ tone = 'amber', children, ...props }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, spring), sy = useSpring(y, spring)
  const still = useReducedMotion()
  const move = (e) => {
    if (still || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.18)
    y.set((e.clientY - r.top - r.height / 2) * 0.25)
  }
  return (
    <motion.span className="magnet" style={{ x: sx, y: sy }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0) }}>
      <button className={`btn ${tone}`} {...props}>{children}</button>
    </motion.span>
  )
}
