import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Heart, UserCog, Beaker, Droplet, Building2 } from 'lucide-react'

const roles = [
  { value: 'admin', label: 'Admin', icon: UserCog, desc: 'Manage users, inventory & reports' },
  { value: 'lab_technician', label: 'Lab Technician', icon: Beaker, desc: 'Handle lab tests & results' },
  { value: 'donor', label: 'Donor', icon: Droplet, desc: 'Register & track donations' },
  { value: 'requester', label: 'Hospital / Requester', icon: Building2, desc: 'Submit blood requests' },
]

export default function RegisterPage() {
  const [step, setStep] = useState(1)
  const [role, setRole] = useState('')
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const navigate = useNavigate()

  const handleRegister = async (e) => {
    e.preventDefault()
    if (form.password !== form.confirm) return setError('Passwords do not match')
    if (form.password.length < 6) return setError('Password must be at least 6 characters')
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, password: form.password, role })
      })
      const data = await res.json()
      if (!res.ok) return setError(data.error || 'Registration failed.')
      setSuccess(true)
      setTimeout(() => navigate('/login'), 2000)
    } catch {
      setError('Unable to connect to server. Please try again.')
    }
  }

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value })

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
          <h2 style={{ margin: '0 0 16px', fontSize: '2rem' }}>Join & Save Lives</h2>
          <p style={{ margin: 0, fontSize: '1.1rem', opacity: 0.9 }}>
            Create your account and be part of Rwanda Blood Transfusion Service.
          </p>
        </div>
      </div>

      <div style={{
        flex: 1, background: '#F9FAFB', display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        padding: '24px', height: '100vh', overflowY: 'auto'
      }}>
        <div className="card" style={{ maxWidth: '420px', width: '100%', padding: '24px 28px', boxShadow: '0 20px 60px rgba(0,0,0,0.15)', margin: 'auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '16px' }}>
            <div style={{
              width: '48px', height: '48px', borderRadius: '999px', background: '#C62828',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 10px', color: '#fff'
            }}>
              <Heart size={24} />
            </div>
            <h1 style={{ margin: '0 0 2px', color: '#1F2937', fontSize: '1.3rem' }}>Create Account</h1>
            <p style={{ margin: 0, color: '#6B7280', fontSize: '0.82rem' }}>
              Step {step} of 2 — {step === 1 ? 'Select your role' : 'Fill in your details'}
            </p>
          </div>

          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {roles.map((r) => {
                const Icon = r.icon
                return (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setRole(r.value)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '12px',
                      padding: '10px 12px', borderRadius: '10px', border: '2px solid',
                      borderColor: role === r.value ? '#C62828' : '#E5E7EB',
                      background: role === r.value ? '#FEF2F2' : '#fff',
                      cursor: 'pointer', textAlign: 'left', transition: 'all .2s'
                    }}
                  >
                    <div style={{
                      width: '34px', height: '34px', borderRadius: '8px', flexShrink: 0,
                      background: role === r.value ? '#C62828' : '#F3F4F6',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: role === r.value ? '#fff' : '#6B7280'
                    }}>
                      <Icon size={17} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, color: '#1F2937', fontSize: '0.875rem' }}>{r.label}</div>
                      <div style={{ fontSize: '0.75rem', color: '#6B7280' }}>{r.desc}</div>
                    </div>
                  </button>
                )
              })}
              <button
                className="btn btn-red"
                style={{ width: '100%', marginTop: '6px', padding: '10px' }}
                disabled={!role}
                onClick={() => setStep(2)}
              >
                Continue
              </button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label className="label" style={{ fontSize: '0.875rem', marginBottom: '6px' }}>Full Name</label>
                <input className="input" style={{ padding: '10px 14px' }} placeholder="Enter your full name" value={form.name} onChange={set('name')} required />
              </div>
              <div>
                <label className="label" style={{ fontSize: '0.875rem', marginBottom: '6px' }}>Email Address</label>
                <input className="input" style={{ padding: '10px 14px' }} type="email" placeholder="Enter your email" value={form.email} onChange={set('email')} required />
              </div>
              <div>
                <label className="label" style={{ fontSize: '0.875rem', marginBottom: '6px' }}>Password</label>
                <input className="input" style={{ padding: '10px 14px' }} type="password" placeholder="Min. 6 characters" value={form.password} onChange={set('password')} required />
              </div>
              <div>
                <label className="label" style={{ fontSize: '0.875rem', marginBottom: '6px' }}>Confirm Password</label>
                <input className="input" style={{ padding: '10px 14px' }} type="password" placeholder="Repeat your password" value={form.confirm} onChange={set('confirm')} required />
              </div>
              {error && <p style={{ margin: 0, color: '#C62828', fontSize: '0.8rem' }}>{error}</p>}
              {success && (
                <p style={{ margin: 0, color: '#16A34A', fontSize: '0.8rem', fontWeight: 500 }}>
                  ✓ Account created! Redirecting to sign in...
                </p>
              )}
              <div style={{ display: 'flex', gap: '12px' }}>
                <button type="button" className="btn btn-gray" style={{ flex: 1, padding: '10px' }} onClick={() => { setStep(1); setError('') }}>Back</button>
                <button type="submit" className="btn btn-red" style={{ flex: 2, padding: '10px' }} disabled={success}>Create Account</button>
              </div>
            </form>
          )}

          <p style={{ marginTop: '12px', color: '#6B7280', fontSize: '13px', textAlign: 'center' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#C62828', fontWeight: 600 }}>Sign In</Link>
          </p>
        </div>
      </div>

      <style>{`@media(min-width:768px){.login-left{display:flex!important}}`}</style>
    </div>
  )
}
