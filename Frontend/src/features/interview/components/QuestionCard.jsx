import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
export default function QuestionCard({ item }) {
  const [open, setOpen] = useState(false)
  return (
    <article className="clay q">
      <button aria-expanded={open} onClick={() => setOpen(!open)}><span>{item.question}</span><b>{open ? '−' : '+'}</b></button>
      <AnimatePresence initial={false}>{open && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
          {item.intention && <><h4>Why they ask</h4><p>{item.intention}</p></>}
          {item.answer && <><h4>How to answer</h4><p>{item.answer}</p></>}
        </motion.div>
      )}</AnimatePresence>
    </article>
  )
}
