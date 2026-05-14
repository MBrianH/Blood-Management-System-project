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

  const handleEmailSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })
      const data = await res.json()
      if (!res.ok) return setError(data.error || 'No account found with this email address.')
      setError('')
      setStep(2)
    } catch {
      setError('Unable to connect to server. Please try again.')
    }
  }

  const handleReset = async (e) => {
    e.preventDefault()
    if (newPassword.length < 6) return setError('Password must be at least 6 characters.')
    if (newPassword !== confirmPassword) return setError('Passwords do not match.')
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, newPassword })
      })
      if (!res.ok) return setError('Failed to reset password. Please try again.')
      setDone(true)
    } catch {
      setError('Unable to connect to server. Please try again.')
    }
  }

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <div style={{
        flex: 1, display: 'none',
        backgroundImage: 'url(/image.jpg)', backgroundSize: 'cover', backgroundPosition: 'center',
        position: 'relative', alignItems: 'center', justifyContent: 'center', flexDirection: 'column',
        color: '#fff', padding: '48px', textAlign: 'center', flexShrink: 0
      }} className="login-left">
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.55)' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <Heart size={80} style={{ marginBottom: '24px' }} />
          <h2 style={{ margin: '0 0 16px', fontSize: '2rem' }}>Save Lives Today</h2>
          <p style={{ margin: 0, fontSize: '1.1rem', opacity: 0.9 }}>
            Rwanda Blood Transfusion Service — connecting donors with those in need across the country.
          </p>
        </div>
      </div>

      <div style={{ flex: 1, background: '#F9FAFB', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', height: '100vh', overflowY: 'auto' }}>
        <div className="card" style={{ maxWidth: '420px', width: '100%', padding: '24px 28px', boxShadow: '0 20px 60px rgba(0,0,0,0.15)', margin: 'auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div style={{
              width: '48px', height: '48px', borderRadius: '999px', background: '#C62828',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 10px', color: '#fff'
            }}>
              <KeyRound size={22} />
            </div>
            <h1 style={{ margin: '0 0 4px', color: '#1F2937', fontSize: '1.3rem' }}>Reset Password</h1>
            <p style={{ margin: 0, color: '#6B7280', fontSize: '0.82rem' }}>
              {done ? 'Your password has been reset.' : step === 1 ? 'Enter your registered email to continue.' : 'Set your new password.'}
            </p>
          </div>

          {done ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
              <CheckCircle size={40} style={{ color: '#16A34A' }} />
              <p style={{ margin: 0, color: '#374151', textAlign: 'center', fontSize: '0.875rem' }}>Password reset successfully. You can now sign in with your new password.</p>
              <Link to="/login" className="btn btn-red" style={{ width: '100%', textAlign: 'center', textDecoration: 'none', padding: '10px' }}>Back to Sign In</Link>
            </div>
          ) : step === 1 ? (
            <form onSubmit={handleEmailSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label className="label" style={{ fontSize: '0.875rem', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}><Mail size={13} /> Email Address</label>
                <input className="input" style={{ padding: '10px 14px' }} type="email" placeholder="Enter your registered email" value={email} onChange={e => { setEmail(e.target.value); setError('') }} required />
              </div>
              {error && <p style={{ margin: 0, color: '#C62828', fontSize: '0.8rem' }}>{error}</p>}
              <button className="btn btn-red" type="submit" style={{ width: '100%', padding: '10px' }}>Continue</button>
            </form>
          ) : (
            <form onSubmit={handleReset} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label className="label" style={{ fontSize: '0.875rem', marginBottom: '6px' }}>New Password</label>
                <input className="input" style={{ padding: '10px 14px' }} type="password" placeholder="Min. 6 characters" value={newPassword} onChange={e => { setNewPassword(e.target.value); setError('') }} required />
              </div>
              <div>
                <label className="label" style={{ fontSize: '0.875rem', marginBottom: '6px' }}>Confirm New Password</label>
                <input className="input" style={{ padding: '10px 14px' }} type="password" placeholder="Repeat new password" value={confirmPassword} onChange={e => { setConfirmPassword(e.target.value); setError('') }} required />
                {newPassword && confirmPassword && newPassword === confirmPassword && (
                  <p style={{ margin: '4px 0 0', fontSize: '12px', color: '#16A34A' }}>✓ Passwords match</p>
                )}
              </div>
              {error && <p style={{ margin: 0, color: '#C62828', fontSize: '0.8rem' }}>{error}</p>}
              <div style={{ display: 'flex', gap: '12px' }}>
                <button type="button" className="btn btn-gray" style={{ flex: 1, padding: '10px' }} onClick={() => { setStep(1); setError('') }}>Back</button>
                <button type="submit" className="btn btn-red" style={{ flex: 2, padding: '10px' }}>Reset Password</button>
              </div>
            </form>
          )}

          {!done && (
            <p style={{ marginTop: '12px', color: '#6B7280', fontSize: '13px', textAlign: 'center' }}>
              Remember your password?{' '}
              <Link to="/login" style={{ color: '#C62828', fontWeight: 600 }}>Sign In</Link>
            </p>
          )}
        </div>
      </div>

      <style>{`@media(min-width:768px){.login-left{display:flex!important}}`}</style>
    </div>
  )
}
