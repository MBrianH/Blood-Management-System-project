import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login, user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (user) navigate('/')
  }, [navigate, user])

  if (user) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      if (res.status === 401) return setError('Invalid email or password.')
      if (!res.ok) return setError('Something went wrong. Please try again.')
      const data = await res.json()
      localStorage.setItem('rbts_token', data.token)
      login({ name: data.name, email: data.email, role: data.role })
      navigate('/')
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

      <div style={{
        flex: 1, background: '#F9FAFB', display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        padding: '24px', height: '100vh', overflowY: 'auto'
      }}>
        <div className="card" style={{ maxWidth: '420px', width: '100%', padding: '24px 28px', boxShadow: '0 20px 60px rgba(0,0,0,0.15)', margin: 'auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div style={{
              width: '48px', height: '48px', borderRadius: '999px', background: '#C62828',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 12px', color: '#fff'
            }}>
              <Heart size={24} />
            </div>
            <h1 style={{ margin: '0 0 4px', color: '#1F2937', fontSize: '1.4rem' }}>Blood Bank Management</h1>
            <p style={{ margin: 0, color: '#6B7280', fontSize: '0.875rem' }}>Rwanda Blood Transfusion Service</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label className="label" style={{ fontSize: '0.875rem', marginBottom: '6px' }}>Email Address</label>
              <input className="input" style={{ padding: '10px 14px' }} type="email" placeholder="Enter your email address" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div>
              <label className="label" style={{ fontSize: '0.875rem', marginBottom: '6px' }}>Password</label>
              <input className="input" style={{ padding: '10px 14px' }} type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            {error && <p style={{ margin: 0, color: '#C62828', fontSize: '0.8rem' }}>{error}</p>}
            <div style={{ textAlign: 'right' }}>
              <Link to="/forgot-password" style={{ color: '#C62828', fontSize: '13px', fontWeight: 500 }}>Forgot password?</Link>
            </div>
            <button className="btn btn-red" type="submit" style={{ width: '100%', padding: '10px' }}>Sign In</button>
          </form>

          <p style={{ marginTop: '14px', color: '#6B7280', fontSize: '13px', textAlign: 'center' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#C62828', fontWeight: 600 }}>Register here</Link>
          </p>

          <p style={{ marginTop: '8px', color: '#9CA3AF', fontSize: '12px', textAlign: 'center' }}>
            © 2026 Rwanda Blood Transfusion Service
          </p>
        </div>
      </div>

      <style>{`@media(min-width:768px){.login-left{display:flex!important}}`}</style>
    </div>
  )
}
