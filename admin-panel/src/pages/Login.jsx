import { useState } from 'react'
import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth'
import { useNavigate } from 'react-router-dom'
import { auth } from '../lib/firebase'
import { Eye, EyeOff, Layers } from 'lucide-react'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [resetLoading, setResetLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  async function handleLogin(e) {
    e.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password)
      navigate('/', { replace: true })
    } catch (err) {
      const msgs = {
        'auth/invalid-email': 'Enter a valid email address.',
        'auth/invalid-credential': 'Invalid email or password.',
        'auth/user-not-found': 'No account was found for this email.',
        'auth/wrong-password': 'Invalid password.',
        'auth/too-many-requests': 'Too many attempts. Try again later.',
      }
      setError(msgs[err.code] || err.message)
    } finally {
      setLoading(false)
    }
  }

  async function handlePasswordReset() {
    setError('')
    setMessage('')

    if (!email.trim()) {
      setError('Enter your admin email first, then request a password reset.')
      return
    }

    setResetLoading(true)
    try {
      await sendPasswordResetEmail(auth, email.trim())
      setMessage('Password reset email sent. Check your inbox.')
    } catch (err) {
      const msgs = {
        'auth/invalid-email': 'Enter a valid email address.',
        'auth/user-not-found': 'No account was found for this email.',
        'auth/too-many-requests': 'Too many attempts. Try again later.',
      }
      setError(msgs[err.code] || err.message)
    } finally {
      setResetLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-[var(--accent)] flex items-center justify-center">
            <Layers size={18} className="text-[var(--bg)]" strokeWidth={2.5} />
          </div>
          <div>
            <span className="font-display text-3xl text-[var(--text)] leading-none block">ARCH</span>
            <span className="text-[10px] text-[var(--text-muted)] uppercase tracking-widest">Admin Panel</span>
          </div>
        </div>

        <h1 className="font-display text-4xl text-[var(--text)] mb-1">Log In</h1>
        <p className="text-sm text-[var(--text-muted)] mb-8">Sign in to access the admin panel.</p>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-widest">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              placeholder="admin@example.com"
              className="bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] px-3 py-2.5 text-sm outline-none focus:border-[var(--accent)] transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-widest">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                placeholder="********"
                className="w-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] px-3 py-2.5 pr-11 text-sm outline-none focus:border-[var(--accent)] transition-colors"
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                title={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword(value => !value)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-sm text-[var(--danger)] bg-[var(--danger)]/5 border border-[var(--danger)]/20 px-3 py-2">
              {error}
            </p>
          )}
          {message && (
            <p className="text-sm text-emerald-400 bg-emerald-500/5 border border-emerald-500/20 px-3 py-2">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || resetLoading}
            className="bg-[var(--accent)] text-[var(--bg)] py-3 font-medium text-sm hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
          >
            {loading && <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />}
            {loading ? 'Signing in...' : 'Log In'}
          </button>

          <button
            type="button"
            disabled={loading || resetLoading}
            onClick={handlePasswordReset}
            className="text-sm text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors disabled:opacity-50"
          >
            {resetLoading ? 'Sending reset email...' : 'Forgot password?'}
          </button>
        </form>
      </div>
    </div>
  )
}
