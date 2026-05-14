import { useNavigate } from 'react-router-dom'
import { AlertTriangle, Home, Users, Droplet, ClipboardList } from 'lucide-react'

export default function NotFoundPage() {
  const navigate = useNavigate()
  return (
    <div className="page" style={{ display: 'grid', placeItems: 'center', minHeight: 'calc(100vh - 64px)' }}>
      <div style={{ maxWidth: '600px', width: '100%', textAlign: 'center' }}>
        <div style={{ width: '80px', height: '80px', borderRadius: '999px', background: '#FEE2E2', margin: '0 auto 24px', display: 'grid', placeItems: 'center', color: '#B91C1C' }}>
          <AlertTriangle size={40} />
        </div>
        <h1 style={{ margin: '0 0 16px', color: '#1F2937' }}>404 - Page Not Found</h1>
        <p style={{ margin: '0 0 24px', color: '#6B7280' }}>The page you are looking for does not exist. Choose a section below to continue.</p>
        <button className="btn btn-red" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '32px' }} onClick={() => navigate('/')}>
          <Home size={18} /> Go Home
        </button>

        <div className="grid grid-cols-3" style={{ gap: '16px' }}>
          {[
            { label: 'Donors', path: '/donors', icon: Users },
            { label: 'Inventory', path: '/inventory', icon: Droplet },
            { label: 'Requests', path: '/requests', icon: ClipboardList }
          ].map(link => {
            const Icon = link.icon
            return (
              <div key={link.path} className="card" style={{ cursor: 'pointer', transition: 'box-shadow .2s' }}
                onClick={() => navigate(link.path)}
                onMouseEnter={e => e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)'}
                onMouseLeave={e => e.currentTarget.style.boxShadow = ''}>
                <Icon size={24} style={{ color: '#C62828', marginBottom: '8px' }} />
                <p style={{ margin: 0, fontWeight: 600, color: '#1F2937' }}>{link.label}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
