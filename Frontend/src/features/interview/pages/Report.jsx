import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import SplitFlap from '../components/SplitFlap'
import useMobile from '../../../useMobile'
import { getReport } from '../services/interview.service'
function Card({ q }) {
  const [open, setOpen] = useState(false)
  const [left, setLeft] = useState(null)
  useEffect(() => {
    if (!left) return
    const t = setTimeout(() => setLeft(left - 1), 1000)
    return () => clearTimeout(t)
  }, [left])
  return (
    <motion.article layout className="q">
      <h3>{q.question}</h3>
      <button onClick={() => setLeft(left ? null : 90)}>{left ? `Stop (${left}s)` : left === 0 ? 'Time is up. Go again' : 'Practise for 90s'}</button>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide guidance' : 'Show guidance'}</button>
      <AnimatePresence>{open && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} style={{ overflow: 'hidden' }}>
        <p><b>Why they ask: </b>{q.intention}</p><p><b>How to answer: </b>{q.answer}</p>
      </motion.div>}</AnimatePresence>
    </motion.article>
  )
}
function Deck({ list }) {
  const [i, setI] = useState(0)
  const move = (d) => setI((v) => Math.max(0, Math.min(list.length - 1, v + d)))
  if (!list.length) return <p>No questions in this set.</p>
  return (
    <div className="deck">
      <motion.div key={i} drag="x" dragSnapToOrigin initial={{ x: 80, opacity: 0, rotate: 3 }} animate={{ x: 0, opacity: 1, rotate: 0 }} onDragEnd={(e, info) => { if (Math.abs(info.offset.x) > 70) move(info.offset.x < 0 ? 1 : -1) }}><Card q={list[i]} /></motion.div>
      <div className="pager"><button disabled={!i} onClick={() => move(-1)}>Back</button><span>{i + 1} of {list.length}</span><button disabled={i === list.length - 1} onClick={() => move(1)}>Next</button></div>
    </div>
  )
}
export default function Report() {
  const mobile = useMobile()
  const r = getReport()
  const [tab, setTab] = useState('technicalQuestions')
  if (!r) return <><h1>No report yet</h1><Link to="/">Enter a job to get your first one</Link></>
  return (
    <>
      <section className="board"><h1>Match score</h1><SplitFlap value={Math.round(Number(r.matchScore) || 0)} /></section>
      <h2>Skill gaps</h2>
      <ul className="gaps">{r.skillGaps?.map((g, i) => <motion.li key={i} className={g.severity?.toLowerCase()} initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.08 }}><span>{g.skill}</span><b>{g.severity} priority</b></motion.li>)}</ul>
      <div>{[['technicalQuestions', 'Technical'], ['behavioralQuestions', 'Behavioral']].map(([k, n]) => <button key={k} aria-pressed={tab === k} onClick={() => setTab(k)}>{n} questions</button>)}</div>
      {mobile ? <Deck key={tab} list={r[tab] || []} /> : r[tab]?.map((q, i) => <Card key={tab + i} q={q} />)}
    </>
  )
}
