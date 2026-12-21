import React, { useCallback, useEffect, useState } from 'react'
import { Eye, EyeOff, LockKeyhole, ArrowRight } from 'lucide-react'
import App, { Mark } from './App'

export default function AuthGate() {
  const [status, setStatus] = useState('loading')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const checkSession = useCallback(async () => {
    try {
      const response = await fetch('/api/session', { cache: 'no-store' })
      if (!response.ok) throw new Error()
      const data = await response.json()
      setStatus(data.signedIn ? 'signed-in' : 'signed-out')
    } catch {
      setStatus('signed-out')
      setError('Sign-in service is unavailable. Please try again.')
    }
  }, [])

  useEffect(() => { checkSession() }, [checkSession])
  useEffect(() => {
    if (status !== 'signed-in') return
    const checkVisible = () => { if (document.visibilityState === 'visible') checkSession() }
    const interval = window.setInterval(checkSession, 60_000)
    document.addEventListener('visibilitychange', checkVisible)
    return () => {
      window.clearInterval(interval)
      document.removeEventListener('visibilitychange', checkVisible)
    }
  }, [status, checkSession])

  async function signIn(event) {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      const response = await fetch('/api/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ account: username, password }),
      })
      const data = await response.json()
      if (!response.ok) {
        setError(data.error || 'Sign-in failed.')
        return
      }
      setPassword('')
      setVisible(false)
      setStatus('signed-in')
    } catch {
      setError('Sign-in service is unavailable. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  async function signOut() {
    const response = await fetch('/api/session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'logout' }) })
    if (!response.ok) throw new Error('Could not sign out. Please try again.')
    setUsername('')
    setPassword('')
    setError('')
    setStatus('signed-out')
    history.replaceState(null, '', location.pathname + location.search)
    window.scrollTo(0, 0)
  }

  if (status === 'signed-in') return <App onSignOut={signOut} />

  return (
    <main className="auth-screen">
      <div className="auth-brand"><Mark /><span>SONORA</span></div>
      {status === 'loading' ? <p className="auth-loading" role="status">Checking session…</p> : (
        <div className="auth-content">
          <div className="auth-icon"><LockKeyhole size={22} /></div>
          <p className="auth-kicker">SONORA S1 · Wireless audio</p>
          <h1>Sign in.</h1>
          <p className="auth-description">Enter your account details to open SONORA.</p>
          <form className="auth-form" onSubmit={signIn}>
            <label htmlFor="auth-user">Account</label>
            <input id="auth-user" name="username" autoComplete="username" required value={username}
              onChange={event => setUsername(event.target.value)} maxLength={128} />
            <label htmlFor="auth-password">Password</label>
            <div className="password-field">
              <input id="auth-password" name="password" type={visible ? 'text' : 'password'} autoComplete="current-password"
                required value={password} onChange={event => setPassword(event.target.value)} maxLength={128} />
              <button type="button" aria-label={visible ? 'Hide password' : 'Show password'} aria-pressed={visible}
                onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={19} /> : <Eye size={19} />}</button>
            </div>
            {error && <p className="auth-error" role="alert">{error}</p>}
            <button className="auth-submit" type="submit" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'} <ArrowRight size={18} /></button>
          </form>
        </div>
      )}
    </main>
  )
}
