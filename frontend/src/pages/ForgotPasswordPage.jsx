import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Mail, KeyRound, CheckCircle } from 'lucide-react'

export default function ForgotPasswordPage() {
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleEmailSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error || 'No account found with this email address.'); setLoading(false); return }
      setError('')
      setStep(2)
    } catch {
      setError('Unable to connect to server. Please try again.')
    }
    setLoading(false)
  }

  const handleReset = async (e) => {
    e.preventDefault()
    if (newPassword.length < 6) return setError('Password must be at least 6 characters.')
    if (newPassword !== confirmPassword) return setError('Passwords do not match.')
    setLoading(true)
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, newPassword })
      })
      if (!res.ok) { setError('Failed to reset password. Please try again.'); setLoading(false); return }
      setDone(true)
    } catch {
      setError('Unable to connect to server. Please try again.')
    }
    setLoading(false)
  }

  return (
    <div className="auth-page">
      {/* Left panel */}
      <div className="auth-left" style={{ backgroundImage: 'url(/image.jpg)' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.55)' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <Heart size={72} style={{ marginBottom: '20px' }} />
          <h2 style={{ margin: '0 0 12px', fontSize: '1.8rem', fontWeight: 700 }}>Save Lives Today</h2>
          <p style={{ margin: 0, fontSize: '1rem', opacity: 0.9, lineHeight: 1.6 }}>
            Rwanda Blood Transfusion Service — connecting donors with those in need across the country.
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div className="auth-right">
        <div className="auth-card">
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div style={{ width: '52px', height: '52px', borderRadius: '999px', background: '#C62828', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', color: '#fff' }}>
              <KeyRound size={24} />
            </div>
            <h1 style={{ margin: '0 0 4px', color: '#1F2937', fontSize: '1.3rem', fontWeight: 700 }}>Reset Password</h1>
            <p style={{ margin: 0, color: '#6B7280', fontSize: '0.82rem' }}>
              {done ? 'Your password has been reset.' : step === 1 ? 'Enter your registered email to continue.' : 'Set your new password.'}
            </p>
          </div>

          {done ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <CheckCircle size={48} style={{ color: '#16A34A' }} />
              <p style={{ margin: 0, color: '#374151', textAlign: 'center', fontSize: '0.875rem', lineHeight: 1.6 }}>
                Password reset successfully. You can now sign in with your new password.
              </p>
              <Link to="/login" className="btn btn-red" style={{ width: '100%', textAlign: 'center', display: 'block' }}>
                Back to Sign In
              </Link>
            </div>
          ) : step === 1 ? (
            <form onSubmit={handleEmailSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label className="label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Mail size={14} /> Email Address
                </label>
                <input className="input" type="email" placeholder="Enter your registered email" value={email} onChange={e => { setEmail(e.target.value); setError('') }} required />
              </div>
              {error && (
                <div style={{ background: '#FEE2E2', border: '1px solid #FECACA', borderRadius: '8px', padding: '10px 14px', color: '#991B1B', fontSize: '0.875rem' }}>
                  {error}
                </div>
              )}
              <button className="btn btn-red" type="submit" style={{ width: '100%' }} disabled={loading}>
                {loading ? 'Checking…' : 'Continue'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleReset} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label className="label">New Password</label>
                <input className="input" type="password" placeholder="Min. 6 characters" value={newPassword} onChange={e => { setNewPassword(e.target.value); setError('') }} required />
              </div>
              <div>
                <label className="label">Confirm New Password</label>
                <input className="input" type="password" placeholder="Repeat new password" value={confirmPassword} onChange={e => { setConfirmPassword(e.target.value); setError('') }} required />
                {newPassword && confirmPassword && newPassword === confirmPassword && (
                  <p style={{ margin: '4px 0 0', fontSize: '12px', color: '#16A34A' }}>✓ Passwords match</p>
                )}
              </div>
              {error && (
                <div style={{ background: '#FEE2E2', border: '1px solid #FECACA', borderRadius: '8px', padding: '10px 14px', color: '#991B1B', fontSize: '0.875rem' }}>
                  {error}
                </div>
              )}
              <div style={{ display: 'flex', gap: '12px' }}>
                <button type="button" className="btn btn-gray" style={{ flex: 1 }} onClick={() => { setStep(1); setError('') }}>Back</button>
                <button type="submit" className="btn btn-red" style={{ flex: 2 }} disabled={loading}>
                  {loading ? 'Resetting…' : 'Reset Password'}
                </button>
              </div>
            </form>
          )}

          {!done && (
            <p style={{ marginTop: '16px', color: '#6B7280', fontSize: '13px', textAlign: 'center' }}>
              Remember your password?{' '}
              <Link to="/login" style={{ color: '#C62828', fontWeight: 600 }}>Sign In</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
