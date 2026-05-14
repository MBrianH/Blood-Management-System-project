import { useEffect, useState } from 'react'
import { Activity, Clock, User } from 'lucide-react'

export default function ActivityLogsPage() {
  const [logs, setLogs] = useState([])

  useEffect(() => {
    fetch('/api/activity-logs')
      .then(r => r.json())
      .then(setLogs)
      .catch(() => {})
  }, [])

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getActionColor = (action) => {
    if (action === 'LOGIN') return '#10B981'
    if (action === 'LOGOUT') return '#6B7280'
    if (action.includes('APPROVE')) return '#1565C0'
    if (action.includes('REJECT')) return '#DC2626'
    return '#F59E0B'
  }

  return (
    <div className="page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ margin: '0 0 8px', color: '#1F2937' }}>Activity Logs</h1>
          <p style={{ margin: 0, color: '#6B7280' }}>Track all user actions and system events</p>
        </div>
        <Activity size={32} style={{ color: '#1565C0' }} />
      </div>

      <div className="card" style={{ marginTop: '24px' }}>
        {logs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 0' }}>
            <Activity size={48} style={{ color: '#D1D5DB', margin: '0 auto 16px' }} />
            <p style={{ color: '#6B7280', margin: 0 }}>No activity logs yet</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {logs.map(log => (
              <div key={log.id} style={{
                display: 'flex',
                gap: '16px',
                padding: '16px',
                border: '1px solid #E5E7EB',
                borderRadius: '12px',
                borderLeft: `4px solid ${getActionColor(log.action)}`
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '999px',
                  background: '#F3F4F6',
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                  color: getActionColor(log.action)
                }}>
                  <User size={20} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                    <p style={{ margin: 0, fontWeight: 600, color: '#1F2937', fontSize: '14px' }}>
                      {log.userEmail}
                    </p>
                    <span className="badge" style={{
                      background: `${getActionColor(log.action)}20`,
                      color: getActionColor(log.action),
                      fontSize: '11px',
                      padding: '4px 10px'
                    }}>
                      {log.action}
                    </span>
                  </div>
                  <p style={{ margin: '0 0 6px', fontSize: '13px', color: '#374151' }}>
                    {log.description}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#9CA3AF' }}>
                    <Clock size={12} />
                    {formatTimestamp(log.timestamp)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
