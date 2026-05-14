import { useEffect, useState } from 'react'
import { Search, Filter } from 'lucide-react'

export default function InventoryPage() {
  const [unitId, setUnitId] = useState('')
  const [bloodGroup, setBloodGroup] = useState('')
  const [quantity, setQuantity] = useState('')
  const [expiryDate, setExpiryDate] = useState('')
  const [status, setStatus] = useState('Available')
  const [items, setItems] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')
  const [showFilter, setShowFilter] = useState(false)

  const load = () => { fetch('/api/inventory').then(r => r.json()).then(setItems).catch(() => {}) }
  useEffect(load, [])

  const clear = () => { setUnitId(''); setBloodGroup(''); setQuantity(''); setExpiryDate(''); setStatus('Available') }

  const handleSubmit = (e) => {
    e.preventDefault()
    fetch('/api/inventory', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ unitId, bloodGroup, quantity: Number(quantity), expiryDate, status })
    }).then(r => r.json()).then(() => { clear(); setShowForm(false); load() })
  }

  const remove = (id) => { fetch(`/api/inventory/${id}`, { method: 'DELETE' }).then(load) }

  const filtered = items.filter(i => {
    const matchesSearch =
      i.unitId?.toLowerCase().includes(search.toLowerCase()) ||
      i.bloodGroup?.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = filterStatus === 'All' || i.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const badgeClass = (s) => s === 'Available' ? 'badge-green' : s === 'Critical' ? 'badge-red' : s === 'Low Stock' ? 'badge-orange' : 'badge-yellow'

  const summary = [
    { label: 'Available', value: items.filter(i => i.status === 'Available').length, border: '#10B981' },
    { label: 'Expiring Soon', value: items.filter(i => i.status === 'Expiring Soon').length, border: '#F59E0B' },
    { label: 'Low Stock', value: items.filter(i => i.status === 'Low Stock').length, border: '#F57C00' },
    { label: 'Critical', value: items.filter(i => i.status === 'Critical').length, border: '#DC2626' }
  ]

  return (
    <div className="page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ margin: '0 0 8px', color: '#1F2937' }}>Blood Inventory</h1>
          <p style={{ margin: 0, color: '#6B7280' }}>Manage and track blood units in storage</p>
        </div>
        <button
          onClick={() => { setShowForm(!showForm); clear() }}
          className="btn btn-blue"
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          {showForm ? 'Cancel' : '+ Add Blood Unit'}
        </button>
      </div>

      {showForm && (
      <div className="card" style={{ marginTop: '24px' }}>
        <h2 style={{ margin: '0 0 20px', color: '#1F2937' }}>New Blood Unit</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-2" style={{ gap: '24px' }}>
          <div><label className="label">Unit ID</label><input className="input" value={unitId} onChange={e => setUnitId(e.target.value)} placeholder="Enter unit ID" /></div>
          <div>
            <label className="label">Blood Group</label>
            <select className="input" value={bloodGroup} onChange={e => setBloodGroup(e.target.value)}>
              <option value="">Select Blood Group</option>
              {['O+','A+','B+','AB+','O-','A-','B-','AB-'].map(g => <option key={g}>{g}</option>)}
            </select>
          </div>
          <div><label className="label">Quantity</label><input className="input" type="number" value={quantity} onChange={e => setQuantity(e.target.value)} placeholder="Enter units" /></div>
          <div><label className="label">Expiry Date</label><input className="input" type="date" value={expiryDate} onChange={e => setExpiryDate(e.target.value)} /></div>
          <div>
            <label className="label">Status</label>
            <select className="input" value={status} onChange={e => setStatus(e.target.value)}>
              {['Available','Expiring Soon','Low Stock','Critical'].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '16px' }}>
            <button className="btn btn-red" type="submit">Add Unit</button>
            <button className="btn btn-gray" type="button" onClick={() => { clear(); setShowForm(false) }}>Cancel</button>
          </div>
        </form>
      </div>
      )}

      <div className="card" style={{ marginTop: '24px' }}>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
            <input className="input" style={{ paddingLeft: '40px' }} placeholder="Search by unit ID or blood group..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div style={{ position: 'relative' }}>
            <button
              className={filterStatus !== 'All' ? 'btn btn-blue' : 'btn btn-gray'}
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              onClick={() => setShowFilter(!showFilter)}
            >
              <Filter size={16} />
              {filterStatus === 'All' ? 'Filter' : filterStatus}
            </button>
            {showFilter && (
              <div style={{ position: 'absolute', top: 'calc(100% + 8px)', right: 0, background: '#fff', border: '1px solid #E5E7EB', borderRadius: '12px', boxShadow: '0 8px 24px rgba(0,0,0,0.1)', zIndex: 30, minWidth: '180px', overflow: 'hidden' }}>
                {['All', 'Available', 'Expiring Soon', 'Low Stock', 'Critical'].map(opt => (
                  <button
                    key={opt}
                    onClick={() => { setFilterStatus(opt); setShowFilter(false) }}
                    style={{
                      display: 'block', width: '100%', padding: '10px 16px',
                      textAlign: 'left', border: 'none', cursor: 'pointer', fontSize: '14px',
                      background: filterStatus === opt ? '#EFF6FF' : '#fff',
                      color: filterStatus === opt ? '#1565C0' : '#374151',
                      fontWeight: filterStatus === opt ? 600 : 400
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        {filterStatus !== 'All' && (
          <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#6B7280' }}>
            Showing: <span style={{ color: '#1565C0', fontWeight: 600 }}>{filterStatus}</span>
            <button onClick={() => setFilterStatus('All')} style={{ border: 'none', background: 'none', color: '#DC2626', cursor: 'pointer', fontSize: '13px', padding: 0 }}>✕ Clear</button>
          </div>
        )}
      </div>

      <div className="table-wrap" style={{ marginTop: '24px' }}>
        <table>
          <thead>
            <tr><th>Unit ID</th><th>Blood Group</th><th>Quantity</th><th>Expiry Date</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map(item => (
              <tr key={item.id}>
                <td style={{ color: '#1F2937', fontWeight: 500 }}>{item.unitId}</td>
                <td><span className="blood-badge" style={{ fontSize: '13px' }}>{item.bloodGroup}</span></td>
                <td>{item.quantity}</td>
                <td>{item.expiryDate}</td>
                <td><span className={`badge ${badgeClass(item.status)}`}>{item.status}</span></td>
                <td>
                  <button className="btn btn-gray" style={{ color: '#DC2626', background: '#FEE2E2', padding: '8px 16px' }} onClick={() => remove(item.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-4" style={{ gap: '24px', marginTop: '24px' }}>
        {summary.map(s => (
          <div key={s.label} className="card" style={{ borderLeft: `4px solid ${s.border}` }}>
            <p style={{ margin: '0 0 8px', color: '#4B5563', fontSize: '14px' }}>{s.label}</p>
            <p style={{ margin: 0, color: '#1F2937', fontWeight: 700, fontSize: '1.5rem' }}>{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
