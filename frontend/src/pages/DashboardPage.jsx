import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Users, Droplet, ClipboardList, AlertTriangle, Activity, ArrowRight } from 'lucide-react'

export default function DashboardPage() {
  const [donors, setDonors] = useState([])
  const [inventory, setInventory] = useState([])
  const [requests, setRequests] = useState([])
  const navigate = useNavigate()

  useEffect(() => { fetch('/api/donors').then(r => r.json()).then(setDonors).catch(() => {}) }, [])
  useEffect(() => { fetch('/api/inventory').then(r => r.json()).then(setInventory).catch(() => {}) }, [])
  useEffect(() => { fetch('/api/requests').then(r => r.json()).then(setRequests).catch(() => {}) }, [])

  const stats = [
    { label: 'Total Donors', value: donors.length, delta: '+12%', icon: Users, bg: '#DBEAFE', color: '#1565C0', path: '/donors' },
    { label: 'Blood Units Available', value: inventory.reduce((s, i) => s + (i.quantity || 0), 0), delta: '+8%', icon: Droplet, bg: '#FEE2E2', color: '#C62828', path: '/inventory' },
    { label: 'Pending Requests', value: requests.filter(r => r.status === 'Pending').length, delta: '-5%', icon: ClipboardList, bg: '#FEF3C7', color: '#D97706', path: '/requests' },
    { label: 'Critical Alerts', value: inventory.filter(i => i.status === 'Critical').length, delta: '+2%', icon: AlertTriangle, bg: '#FFEDD5', color: '#F57C00', path: '/inventory' }
  ]

  const criticalItems = inventory.filter(i => i.status === 'Critical' || i.status === 'Low Stock').slice(0, 5)
  const recentActivity = requests.slice(-5).reverse()

  return (
    <div className="page">
      <div>
        <h1 style={{ margin: '0 0 8px', color: '#1F2937' }}>Dashboard</h1>
        <p style={{ margin: 0, color: '#6B7280' }}>Welcome to Rwanda Blood Transfusion Service Management System</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginTop: '24px' }}>
        {stats.map(card => {
          const Icon = card.icon
          return (
            <div
              key={card.label}
              className="card"
              onClick={() => navigate(card.path)}
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', transition: 'box-shadow .2s, transform .2s' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.12)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = ''; e.currentTarget.style.transform = '' }}
            >
              <div>
                <p style={{ margin: '0 0 8px', color: '#6B7280', fontSize: '14px' }}>{card.label}</p>
                <h2 style={{ margin: 0, color: '#111827', fontSize: '2rem' }}>{card.value}</h2>
                <p style={{ margin: '8px 0 0', color: '#10B981', fontSize: '14px' }}>↑ {card.delta}</p>
              </div>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: card.bg, display: 'grid', placeItems: 'center', color: card.color, flexShrink: 0 }}>
                <Icon size={22} />
              </div>
            </div>
          )
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px', marginTop: '24px' }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #E5E7EB' }}>
            <h2 style={{ margin: 0, color: '#1F2937' }}>Critical Blood Stock Alerts</h2>
            <button
              onClick={() => navigate('/inventory')}
              style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'none', border: 'none', color: '#C62828', fontWeight: 600, fontSize: '14px', cursor: 'pointer', padding: '4px 8px', borderRadius: '8px' }}
              onMouseEnter={e => e.currentTarget.style.background = '#FEE2E2'}
              onMouseLeave={e => e.currentTarget.style.background = 'none'}
            >
              View All <ArrowRight size={14} />
            </button>
          </div>
          {criticalItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '32px 0' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '999px', background: '#DCFCE7', display: 'grid', placeItems: 'center', margin: '0 auto 12px', color: '#16A34A' }}>✓</div>
              <p style={{ color: '#6B7280', margin: 0 }}>No critical alerts at this time.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {criticalItems.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #E5E7EB', borderRadius: '12px', padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div className="blood-badge" style={{ flexShrink: 0, fontSize: '13px' }}>{item.bloodGroup}</div>
                    <div>
                      <p style={{ margin: 0, fontWeight: 600, color: '#1F2937' }}>Unit {item.unitId}</p>
                      <p style={{ margin: 0, fontSize: '14px', color: '#6B7280' }}>{item.quantity} units remaining</p>
                    </div>
                  </div>
                  <span className={`badge ${item.status === 'Critical' ? 'badge-red' : 'badge-orange'}`}>{item.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #E5E7EB' }}>
            <h2 style={{ margin: 0, color: '#1F2937' }}>Recent Activity</h2>
            <button
              onClick={() => navigate('/requests')}
              style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'none', border: 'none', color: '#1565C0', fontWeight: 600, fontSize: '14px', cursor: 'pointer', padding: '4px 8px', borderRadius: '8px' }}
              onMouseEnter={e => e.currentTarget.style.background = '#DBEAFE'}
              onMouseLeave={e => e.currentTarget.style.background = 'none'}
            >
              View All <ArrowRight size={14} />
            </button>
          </div>
          {recentActivity.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '32px 0' }}>
              <p style={{ color: '#6B7280', margin: 0 }}>No recent activity.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {recentActivity.map(item => (
                <div
                  key={item.id}
                  onClick={() => navigate('/requests')}
                  style={{ display: 'flex', gap: '12px', borderLeft: '4px solid #1565C0', background: '#EFF6FF', borderRadius: '0 8px 8px 0', padding: '12px', cursor: 'pointer', transition: 'background .15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#DBEAFE'}
                  onMouseLeave={e => e.currentTarget.style.background = '#EFF6FF'}
                >
                  <Activity size={18} style={{ color: '#1565C0', flexShrink: 0, marginTop: '2px' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <p style={{ margin: 0, fontWeight: 500, color: '#1F2937', fontSize: '14px' }}>
                        {item.hospitalName}
                      </p>
                      <span className={`badge ${item.status === 'Approved' ? 'badge-green' : item.status === 'Pending' ? 'badge-yellow' : 'badge-red'}`} style={{ fontSize: '11px', padding: '2px 8px' }}>
                        {item.status}
                      </span>
                    </div>
                    <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#6B7280' }}>
                      {item.bloodGroup} — {item.quantity} units · {item.requestDate}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
