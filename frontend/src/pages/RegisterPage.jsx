import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Heart, UserCog, Beaker, Droplet, Building2 } from 'lucide-react'

const roles = [
  { value: 'admin',          label: 'Admin',              icon: UserCog,   desc: 'Manage users, inventory & reports' },
  { value: 'lab_technician', label: 'Lab Technician',     icon: Beaker,    desc: 'Handle lab tests & results' },
  { value: 'donor',          label: 'Donor',              icon: Droplet,   desc: 'Register & track donations' },
  { value: 'requester',      label: 'Hospital / Requester', icon: Building2, desc: 'Submit blood requests' },
]

export default function RegisterPage() {
  const [step, setStep] = useState(1)
  const [role, setRole] = useState('')
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleRegister = async (e) => {
    e.preventDefault()
    if (form.password !== form.confirm) return setError('Passwords do not match')
    if (form.password.length < 6) return setError('Password must be at least 6 characters')
    setLoading(true)
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, password: form.password, role })
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error || 'Registration failed.'); setLoading(false); return }
      setSuccess(true)
      setTimeout(() => navigate('/login'), 2000)
    } catch {
      setError('Unable to connect to server. Please try again.')
      setLoading(false)
    }
  }

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  return (
    <div className="auth-page">
      {/* Left panel */}
      <div className="auth-left" style={{ backgroundImage: 'url(/image.jpg)' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.55)' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <Heart size={72} style={{ marginBottom: '20px' }} />
          <h2 style={{ margin: '0 0 12px', fontSize: '1.8rem', fontWeight: 700 }}>Join & Save Lives</h2>
          <p style={{ margin: 0, fontSize: '1rem', opacity: 0.9, lineHeight: 1.6 }}>
            Create your account and be part of Rwanda Blood Transfusion Service.
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div className="auth-right">
        <div className="auth-card">
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div style={{ width: '52px', height: '52px', borderRadius: '999px', background: '#C62828', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', color: '#fff' }}>
              <Heart size={26} />
            </div>
            <h1 style={{ margin: '0 0 4px', color: '#1F2937', fontSize: '1.3rem', fontWeight: 700 }}>Create Account</h1>
            <p style={{ margin: 0, color: '#6B7280', fontSize: '0.82rem' }}>
              Step {step} of 2 — {step === 1 ? 'Select your role' : 'Fill in your details'}
            </p>
          </div>

          {/* Step 1 — Role selection */}
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {roles.map((r) => {
                const Icon = r.icon
                return (
                  <button key={r.value} type="button" onClick={() => setRole(r.value)} style={{
                    display: 'flex', alignItems: 'center', gap: '12px',
                    padding: '10px 12px', borderRadius: '10px', border: '2px solid',
                    borderColor: role === r.value ? '#C62828' : '#E5E7EB',
                    background: role === r.value ? '#FEF2F2' : '#fff',
                    cursor: 'pointer', textAlign: 'left', transition: 'all .2s'
                  }}>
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
              <button className="btn btn-red" style={{ width: '100%', marginTop: '8px' }} disabled={!role} onClick={() => setStep(2)}>
                Continue
              </button>
            </div>
          )}

          {/* Step 2 — Details form */}
          {step === 2 && (
            <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label className="label">Full Name</label>
                <input className="input" placeholder="Enter your full name" value={form.name} onChange={set('name')} required />
              </div>
              <div>
                <label className="label">Email Address</label>
                <input className="input" type="email" placeholder="Enter your email" value={form.email} onChange={set('email')} required />
              </div>
              <div>
                <label className="label">Password</label>
                <input className="input" type="password" placeholder="Min. 6 characters" value={form.password} onChange={set('password')} required />
              </div>
              <div>
                <label className="label">Confirm Password</label>
                <input className="input" type="password" placeholder="Repeat your password" value={form.confirm} onChange={set('confirm')} required />
              </div>

              {error && (
                <div style={{ background: '#FEE2E2', border: '1px solid #FECACA', borderRadius: '8px', padding: '10px 14px', color: '#991B1B', fontSize: '0.875rem' }}>
                  {error}
                </div>
              )}
              {success && (
                <div style={{ background: '#DCFCE7', border: '1px solid #BBF7D0', borderRadius: '8px', padding: '10px 14px', color: '#166534', fontSize: '0.875rem', fontWeight: 500 }}>
                  ✓ Account created! Redirecting to sign in…
                </div>
              )}

              <div style={{ display: 'flex', gap: '12px' }}>
                <button type="button" className="btn btn-gray" style={{ flex: 1 }} onClick={() => { setStep(1); setError('') }}>Back</button>
                <button type="submit" className="btn btn-red" style={{ flex: 2 }} disabled={success || loading}>
                  {loading ? 'Creating…' : 'Create Account'}
                </button>
              </div>
            </form>
          )}

          <p style={{ marginTop: '14px', color: '#6B7280', fontSize: '13px', textAlign: 'center' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#C62828', fontWeight: 600 }}>Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
