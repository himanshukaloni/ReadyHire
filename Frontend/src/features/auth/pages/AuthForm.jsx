import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { useAuth } from '../Hooks/useAuth'
import RouteArt from '../../interview/components/RouteArt'
export default function AuthForm({ mode }) {
  const isNew = mode === 'register'
  const { user, signIn } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  if (user) return <Navigate to="/" replace />
  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setError('')
    try { await signIn(mode, Object.fromEntries(new FormData(e.target))); navigate('/', { replace: true }) }
    catch (err) { setError(err.response?.data?.message || 'Could not reach the server. Check that it is running.'); setBusy(false) }
  }
  return (
    <div className="auth">
      <section><h1>Know your route before the interview</h1><p>Bring your resume and a job post. Leave with likely questions, your weak spots and a daily plan.</p><RouteArt /></section>
      <form onSubmit={submit}>
        <h2>{isNew ? 'Get your pass' : 'Board again'}</h2>
        {isNew && <label>Username<input name="username" required /></label>}
        <label>Email<input name="email" type="email" required /></label>
        <label>Password<input name="password" type="password" required /></label>
        {error && <p role="alert" className="error">{error}</p>}
        <button className="go" disabled={busy}>{busy ? 'Please wait…' : isNew ? 'Create account' : 'Log in'}</button>
        <Link to={isNew ? '/login' : '/register'}>{isNew ? 'I already have an account' : 'Create an account'}</Link>
      </form>
    </div>
  )
}
