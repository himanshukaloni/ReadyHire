import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import RouteArt from '../components/RouteArt'
import { generateReport } from '../services/interview.service'

const steps = [
  'Reading your resume',
  'Writing your questions',
  'Finding skill gaps',
  'Laying out your plan',
]

export default function Dashboard() {
  const [file, setFile] = useState(null)
  const [over, setOver] = useState(false)
  const [busy, setBusy] = useState(false)
  const [step, setStep] = useState(0)
  const [error, setError] = useState('')
  const [page, setPage] = useState(0)
  const go = useNavigate()

  useEffect(() => {
    if (!busy) return
    const t = setInterval(
      () => setStep((s) => Math.min(s + 1, steps.length - 1)),
      3000
    )
    return () => clearInterval(t)
  }, [busy])

  const take = (f) => {
    const ok = f?.name.toLowerCase().endsWith('.pdf')
    setFile(ok ? f : null)
    setError(f && !ok ? 'Choose a PDF file.' : '')
  }

  const submit = async (e) => {
    e.preventDefault()
    const data = new FormData(e.target)
    const fail = (p, msg) => {
      setPage(p)
      setError(msg)
    }

    if (!data.get('jobDescribe')?.trim())
      return fail(0, 'Paste the job description first.')
    if (!file) return fail(1, 'Add your resume PDF first.')
    if (!data.get('selfDescribe')?.trim())
      return fail(2, 'Tell us about yourself first.')

    data.set('resume', file)
    setBusy(true)
    setStep(0)
    setError('')

    try {
      await generateReport(data)
      go('/report')
    } catch (err) {
      setError(
        err.response?.data?.message || 'No report was made. Try again.'
      )
      setBusy(false)
    }
  }

  return (
    <>
      <section className="hero">
        <div>
          <h1>Where are you headed?</h1>
          <p>
            Tell us the job. We map the way there: questions to expect, gaps to
            close and what to do each day.
          </p>
        </div>
        <RouteArt />
      </section>

      <div className="ticker" aria-hidden="true">
        <p>
          {'Read the job ● Spot the gaps ● Practise out loud ● Arrive ready ● '.repeat(
            4
          )}
        </p>
      </div>

      <form className={`ticket p${page}`} onSubmit={submit} noValidate>
        <div className="steps">
          {['Job', 'Resume', 'You'].map((n, i) => (
            <button
              type="button"
              key={n}
              aria-pressed={page === i}
              onClick={() => setPage(i)}
            >
              {i + 1}. {n}
            </button>
          ))}
        </div>

        <label className="s0">
          Job description
          <textarea
            name="jobDescribe"
            rows="10"
            placeholder="Paste the full job post"
          />
        </label>

        <div>
          <label
            className={`s1 drop ${over ? 'over' : ''}`}
            onDragOver={(e) => {
              e.preventDefault()
              setOver(true)
            }}
            onDragLeave={() => setOver(false)}
            onDrop={(e) => {
              e.preventDefault()
              setOver(false)
              take(e.dataTransfer.files[0])
            }}
          >
            <input
              className="sr"
              type="file"
              accept=".pdf"
              onChange={(e) => take(e.target.files[0])}
            />
            <span className="doc" aria-hidden="true">
              📄
            </span>
            {file ? `Loaded: ${file.name}` : 'Add your resume PDF'}
          </label>

          <label className="s2">
            About you
            <textarea
              name="selfDescribe"
              rows="5"
              placeholder="Experience, projects, goals"
            />
          </label>

          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}

          {busy ? (
            <div className="ride" role="status">
              <i
                style={{ width: `${((step + 1) / steps.length) * 100}%` }}
              />
              {steps[step]}
            </div>
          ) : (
            <button className="go s2">Generate report</button>
          )}

          {page < 2 && (
            <button
              type="button"
              className="go next"
              onClick={() => {
                setError('')
                setPage(page + 1)
              }}
            >
              Next
            </button>
          )}
        </div>
      </form>
    </>
  )
}