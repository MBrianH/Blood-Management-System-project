import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => { if (user) navigate('/') }, [navigate, user])
  if (user) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      if (res.status === 401) { setError('Invalid email or password.'); setLoading(false); return }
      if (!res.ok) { setError('Something went wrong. Please try again.'); setLoading(false); return }
      const data = await res.json()
      localStorage.setItem('rbts_token', data.token)
      login({ name: data.name, email: data.email, role: data.role })
      navigate('/')
    } catch {
      setError('Unable to connect to server. Please try again.')
      setLoading(false)
    }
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
              <Heart size={26} />
            </div>
            <h1 style={{ margin: '0 0 4px', color: '#1F2937', fontSize: '1.4rem', fontWeight: 700 }}>Blood Bank Management</h1>
            <p style={{ margin: 0, color: '#6B7280', fontSize: '0.875rem' }}>Rwanda Blood Transfusion Service</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label className="label">Email Address</label>
              <input className="input" type="email" placeholder="Enter your email address" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div>
              <label className="label">Password</label>
              <input className="input" type="password" placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>

            {error && (
              <div style={{ background: '#FEE2E2', border: '1px solid #FECACA', borderRadius: '8px', padding: '10px 14px', color: '#991B1B', fontSize: '0.875rem' }}>
                {error}
              </div>
            )}

            <div style={{ textAlign: 'right', marginTop: '-4px' }}>
              <Link to="/forgot-password" style={{ color: '#C62828', fontSize: '13px', fontWeight: 500 }}>Forgot password?</Link>
            </div>

            <button className="btn btn-red" type="submit" style={{ width: '100%' }} disabled={loading}>
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>

          <p style={{ marginTop: '16px', color: '#6B7280', fontSize: '13px', textAlign: 'center' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#C62828', fontWeight: 600 }}>Register here</Link>
          </p>
          <p style={{ marginTop: '8px', color: '#9CA3AF', fontSize: '12px', textAlign: 'center' }}>
            © 2026 Rwanda Blood Transfusion Service
          </p>
        </div>
      </div>
    </div>
  )
}
