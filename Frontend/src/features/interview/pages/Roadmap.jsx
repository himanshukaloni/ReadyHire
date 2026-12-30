import { useState } from 'react'
import { Link } from 'react-router'
import { motion } from 'framer-motion'
import { getReport } from '../services/interview.service'
export default function Roadmap() {
  const plan = getReport()?.preparationPlan || []
  const sig = JSON.stringify(plan)
  const [done, setDone] = useState(() => { try { const s = JSON.parse(localStorage.getItem('rh_done')); return s?.sig === sig ? s.done : [] } catch { return [] } })
  if (!plan.length) return <><h1>No prep plan yet</h1><Link to="/">Generate a report to get one</Link></>
  const flip = (i) => {
    const next = done.includes(i) ? done.filter((x) => x !== i) : [...done, i]
    setDone(next); localStorage.setItem('rh_done', JSON.stringify({ sig, done: next }))
  }
  return (
    <>
      <h1>{done.length === plan.length ? 'You have arrived' : `Stops to go: ${plan.length - done.length}`}</h1>
      <div className="meter" role="progressbar" aria-valuenow={done.length} aria-valuemax={plan.length}><motion.i animate={{ width: `${(done.length / plan.length) * 100}%` }} /><span aria-hidden="true" style={{ left: `${(done.length / plan.length) * 90}%` }}>🚆</span></div>
      <ol className="metro">{plan.map((d, i) => (
        <motion.li key={i} className={done.includes(i) ? 'done' : ''} initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <button aria-pressed={done.includes(i)} aria-label={`Mark day ${d.day ?? i + 1} complete`} onClick={() => flip(i)}>{done.includes(i) ? '✓' : d.day ?? i + 1}</button>
          <h2>{d.focus}</h2><ul>{[].concat(d.tasks || []).map((t, j) => <li key={j}>{t}</li>)}</ul>
        </motion.li>
      ))}</ol>
    </>
  )
}
