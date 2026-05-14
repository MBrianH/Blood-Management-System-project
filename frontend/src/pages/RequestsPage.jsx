import { useEffect, useState } from 'react'
import { Building2, Droplet, Calendar, CheckCircle, XCircle, Eye, X, Check } from 'lucide-react'

export default function RequestsPage() {
  const [hospitalId, setHospitalId] = useState('')
  const [hospitalName, setHospitalName] = useState('')
  const [bloodGroup, setBloodGroup] = useState('')
  const [quantity, setQuantity] = useState('')
  const [urgencyLevel, setUrgencyLevel] = useState('Routine')
  const [requestDate, setRequestDate] = useState('')
  const [notes, setNotes] = useState('')
  const [requests, setRequests] = useState([])
  const [viewItem, setViewItem] = useState(null)
  const [rejectItem, setRejectItem] = useState(null)
  const [rejectReason, setRejectReason] = useState('')
  const [toast, setToast] = useState('')
  const [filter, setFilter] = useState('All')
  const [showGuide, setShowGuide] = useState(true)

  const [error, setError] = useState('')

  const load = () => {
    fetch('/api/requests')
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json() })
      .then(data => { setRequests(data); setError('') })
      .catch(() => setError('Cannot connect to server. Make sure the backend is running on port 8080.'))
  }
  useEffect(load, [])

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000) }

  const clear = () => {
    setHospitalId(''); setHospitalName(''); setBloodGroup('')
    setQuantity(''); setUrgencyLevel('Routine'); setRequestDate(''); setNotes('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    fetch('/api/requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ hospitalId, hospitalName, bloodGroup, quantity: Number(quantity), urgencyLevel, requestDate, notes, status: 'Pending' })
    })
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json() })
      .then(() => { clear(); load(); showToast('Request submitted successfully') })
      .catch(() => setError('Failed to submit request. Make sure the backend is running.'))
  }

  const approve = (id) => {
    fetch(`/api/requests/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'Approved', notes: 'Approved by administrator' })
    }).then(r => r.json()).then(() => { load(); showToast('Request approved successfully') })
  }

  const openReject = (item) => { setRejectItem(item); setRejectReason('') }

  const handleReject = (e) => {
    e.preventDefault()
    fetch(`/api/requests/${rejectItem.id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'Rejected', notes: rejectReason })
    }).then(r => r.json()).then(() => { setRejectItem(null); load(); showToast('Request rejected') })
  }

  const remove = (id) => { fetch(`/api/requests/${id}`, { method: 'DELETE' }).then(() => { setViewItem(null); load() }) }

  const badgeClass = (s) => s === 'Approved' ? 'badge-green' : s === 'Pending' ? 'badge-yellow' : 'badge-red'
  const urgencyClass = (u) => u === 'Critical' ? 'badge-red' : u === 'Urgent' ? 'badge-orange' : 'badge-yellow'

  const filtered = filter === 'All' ? requests : requests.filter(r => r.status === filter)

  const counts = {
    All: requests.length,
    Pending: requests.filter(r => r.status === 'Pending').length,
    Approved: requests.filter(r => r.status === 'Approved').length,
    Rejected: requests.filter(r => r.status === 'Rejected').length
  }

  return (
    <div className="page">
      {toast && (
        <div style={{ position: 'fixed', top: '80px', right: '24px', background: '#1F2937', color: '#fff', padding: '12px 20px', borderRadius: '10px', zIndex: 100, display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}>
          <Check size={16} style={{ color: '#10B981' }} /> {toast}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ margin: '0 0 8px', color: '#1F2937' }}>Blood Request Management</h1>
          <p style={{ margin: 0, color: '#6B7280' }}>Submit and approve blood requests from hospitals</p>
        </div>
        <Building2 size={32} style={{ color: '#1565C0' }} />
      </div>

      {error && (
        <div style={{ marginTop: '16px', background: '#FEE2E2', border: '1px solid #FECACA', borderRadius: '12px', padding: '14px 18px', color: '#991B1B', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          ⚠ {error}
        </div>
      )}

      {showGuide && (
      <div style={{ marginTop: '16px', background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: '12px', padding: '16px 20px', position: 'relative' }}>
        <button
          onClick={() => setShowGuide(false)}
          title="Dismiss"
          style={{ position: 'absolute', top: '10px', right: '10px', border: 'none', background: 'transparent', cursor: 'pointer', color: '#6B7280', padding: '4px', borderRadius: '6px', display: 'flex', alignItems: 'center' }}
          onMouseEnter={e => e.currentTarget.style.background = '#DBEAFE'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <X size={15} />
        </button>
        <p style={{ margin: '0 0 10px', fontWeight: 600, color: '#1E40AF', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <CheckCircle size={15} /> How to approve or reject a request
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {[
            { icon: <Eye size={14} />, text: 'Scroll down to the requests table and find a row with a yellow Pending badge.' },
            { icon: <CheckCircle size={14} style={{ color: '#16A34A' }} />, text: 'Click the green checkmark button on that row to approve the request.' },
            { icon: <XCircle size={14} style={{ color: '#DC2626' }} />, text: 'Click the red X button to reject and provide a reason.' },
            { icon: <Eye size={14} style={{ color: '#6B7280' }} />, text: 'Or click the eye icon to view full details, then approve or reject from inside.' },
          ].map(({ icon, text }, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '13px', color: '#1E40AF' }}>
              <span style={{ marginTop: '1px', flexShrink: 0 }}>{icon}</span>
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
      )}

      <div className="card" style={{ marginTop: '24px' }}>
        <h2 style={{ margin: '0 0 24px', color: '#1F2937' }}>New Blood Request</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="grid grid-cols-2" style={{ gap: '20px' }}>
            <div><label className="label">Hospital ID *</label><input className="input" value={hospitalId} onChange={e => setHospitalId(e.target.value)} placeholder="e.g. HOSP-KGL-001" required /></div>
            <div><label className="label">Hospital Name *</label><input className="input" value={hospitalName} onChange={e => setHospitalName(e.target.value)} placeholder="e.g. CHUK Kigali" required /></div>
            <div>
              <label className="label">Blood Group *</label>
              <div style={{ position: 'relative' }}>
                <Droplet size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
                <select className="input" style={{ paddingLeft: '40px' }} value={bloodGroup} onChange={e => setBloodGroup(e.target.value)} required>
                  <option value="">Select Blood Group</option>
                  {['O+','A+','B+','AB+','O-','A-','B-','AB-'].map(g => <option key={g}>{g}</option>)}
                </select>
              </div>
            </div>
            <div><label className="label">Quantity (units) *</label><input className="input" type="number" min="1" value={quantity} onChange={e => setQuantity(e.target.value)} placeholder="e.g. 5" required /></div>
            <div>
              <label className="label">Urgency Level *</label>
              <select className="input" value={urgencyLevel} onChange={e => setUrgencyLevel(e.target.value)}>
                {['Routine','Urgent','Critical'].map(u => <option key={u}>{u}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Request Date *</label>
              <div style={{ position: 'relative' }}>
                <Calendar size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
                <input className="input" style={{ paddingLeft: '40px' }} type="date" value={requestDate} onChange={e => setRequestDate(e.target.value)} required />
              </div>
            </div>
          </div>

          <div>
            <label className="label">Additional Notes <span style={{ color: '#9CA3AF', fontWeight: 400, fontSize: '0.85rem' }}>(optional)</span></label>
            <textarea
              className="input"
              rows={3}
              style={{ resize: 'none' }}
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Enter any special requirements or patient details"
            />
          </div>

          <div style={{ display: 'flex', gap: '16px' }}>
            <button className="btn btn-blue" type="submit">Submit Request</button>
            <button className="btn btn-gray" type="button" onClick={clear}>Clear Form</button>
          </div>
        </form>
      </div>

      <div style={{ marginTop: '24px' }}>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
          {['All','Pending','Approved','Rejected'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{
                padding: '8px 18px', borderRadius: '999px', border: '2px solid',
                borderColor: filter === f ? '#1565C0' : '#E5E7EB',
                background: filter === f ? '#1565C0' : '#fff',
                color: filter === f ? '#fff' : '#374151',
                fontWeight: 600, fontSize: '14px', cursor: 'pointer', transition: 'all .15s'
              }}>
              {f} <span style={{ opacity: 0.8 }}>({counts[f]})</span>
            </button>
          ))}
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Hospital</th>
                <th>Blood Group</th>
                <th>Qty</th>
                <th>Date</th>
                <th>Urgency</th>
                <th>Status</th>
                <th style={{ textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={8} style={{ textAlign: 'center', color: '#6B7280', padding: '32px' }}>No requests found</td></tr>
              )}
              {filtered.map(item => (
                <tr key={item.id}>
                  <td style={{ color: '#1F2937', fontWeight: 600 }}>{item.requestId || `REQ-${item.id}`}</td>
                  <td>{item.hospitalName}</td>
                  <td><span className="blood-badge" style={{ fontSize: '12px', width: '36px', height: '36px' }}>{item.bloodGroup}</span></td>
                  <td>{item.quantity} units</td>
                  <td>{item.requestDate}</td>
                  <td><span className={`badge ${urgencyClass(item.urgencyLevel)}`}>{item.urgencyLevel}</span></td>
                  <td><span className={`badge ${badgeClass(item.status)}`}>{item.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '4px' }}>
                      <button onClick={() => setViewItem(item)} title="View Details"
                        style={{ padding: '7px', borderRadius: '8px', border: 'none', background: 'transparent', cursor: 'pointer', color: '#6B7280' }}
                        onMouseEnter={e => e.currentTarget.style.background = '#F3F4F6'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                        <Eye size={15} />
                      </button>
                      {item.status === 'Pending' && (
                        <>
                          <button onClick={() => approve(item.id)} title="Approve"
                            style={{ padding: '7px', borderRadius: '8px', border: 'none', background: 'transparent', cursor: 'pointer', color: '#16A34A' }}
                            onMouseEnter={e => e.currentTarget.style.background = '#DCFCE7'}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                            <CheckCircle size={15} />
                          </button>
                          <button onClick={() => openReject(item)} title="Reject"
                            style={{ padding: '7px', borderRadius: '8px', border: 'none', background: 'transparent', cursor: 'pointer', color: '#DC2626' }}
                            onMouseEnter={e => e.currentTarget.style.background = '#FEE2E2'}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                            <XCircle size={15} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {viewItem && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, padding: '16px' }}>
          <div style={{ background: '#fff', borderRadius: '16px', boxShadow: '0 25px 60px rgba(0,0,0,0.25)', maxWidth: '560px', width: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #E5E7EB', position: 'sticky', top: 0, background: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0, color: '#1F2937' }}>Request Details</h2>
              <button onClick={() => setViewItem(null)} style={{ padding: '6px', borderRadius: '8px', border: 'none', background: '#F3F4F6', cursor: 'pointer' }}><X size={18} /></button>
            </div>
            <div style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div>
                  <p style={{ margin: '0 0 4px', fontSize: '13px', color: '#6B7280' }}>Request ID</p>
                  <p style={{ margin: 0, fontWeight: 700, color: '#1F2937', fontSize: '18px' }}>{viewItem.requestId || `REQ-${viewItem.id}`}</p>
                </div>
                <span className={`badge ${badgeClass(viewItem.status)}`} style={{ fontSize: '14px', padding: '8px 16px' }}>{viewItem.status}</span>
              </div>
              <div className="grid grid-cols-2" style={{ gap: '12px' }}>
                {[
                  ['Hospital ID', viewItem.hospitalId],
                  ['Hospital Name', viewItem.hospitalName],
                  ['Blood Group', viewItem.bloodGroup],
                  ['Quantity', `${viewItem.quantity} units`],
                  ['Urgency', viewItem.urgencyLevel],
                  ['Request Date', viewItem.requestDate]
                ].map(([label, value]) => (
                  <div key={label} style={{ background: '#F9FAFB', borderRadius: '10px', padding: '14px' }}>
                    <p style={{ margin: '0 0 4px', fontSize: '12px', color: '#6B7280' }}>{label}</p>
                    <p style={{ margin: 0, fontWeight: 600, color: '#1F2937', fontSize: '14px' }}>{value}</p>
                  </div>
                ))}
              </div>
              {viewItem.notes && (
                <div style={{ marginTop: '12px', background: '#F9FAFB', borderRadius: '10px', padding: '14px' }}>
                  <p style={{ margin: '0 0 4px', fontSize: '12px', color: '#6B7280' }}>Notes</p>
                  <p style={{ margin: 0, color: '#374151', fontSize: '14px' }}>{viewItem.notes}</p>
                </div>
              )}
              {viewItem.status === 'Pending' && (
                <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                  <button className="btn btn-blue" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                    onClick={() => { approve(viewItem.id); setViewItem(null) }}>
                    <CheckCircle size={16} /> Approve
                  </button>
                  <button className="btn btn-red" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                    onClick={() => { setViewItem(null); openReject(viewItem) }}>
                    <XCircle size={16} /> Reject
                  </button>
                  <button className="btn btn-gray" onClick={() => setViewItem(null)}>Close</button>
                </div>
              )}
              {viewItem.status !== 'Pending' && (
                <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                  <button className="btn btn-gray" style={{ color: '#DC2626', background: '#FEE2E2' }} onClick={() => remove(viewItem.id)}>Delete</button>
                  <button className="btn btn-gray" onClick={() => setViewItem(null)}>Close</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {rejectItem && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, padding: '16px' }}>
          <div style={{ background: '#fff', borderRadius: '16px', boxShadow: '0 25px 60px rgba(0,0,0,0.25)', maxWidth: '440px', width: '100%' }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0, color: '#1F2937' }}>Reject Request</h2>
              <button onClick={() => setRejectItem(null)} style={{ padding: '6px', borderRadius: '8px', border: 'none', background: '#F3F4F6', cursor: 'pointer' }}><X size={18} /></button>
            </div>
            <div style={{ padding: '24px' }}>
              <div style={{ background: '#FEF3C7', borderRadius: '10px', padding: '14px', marginBottom: '20px' }}>
                <p style={{ margin: '0 0 4px', fontWeight: 600, color: '#92400E' }}>{rejectItem.hospitalName}</p>
                <p style={{ margin: 0, fontSize: '13px', color: '#92400E' }}>{rejectItem.bloodGroup} — {rejectItem.quantity} units</p>
              </div>
              <form onSubmit={handleReject} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label className="label">Reason for Rejection *</label>
                  <textarea className="input" rows={4} style={{ resize: 'none' }} value={rejectReason}
                    onChange={e => setRejectReason(e.target.value)}
                    placeholder="e.g. Insufficient stock of requested blood group, please resubmit in 3 days"
                    required />
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button className="btn btn-red" type="submit" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <XCircle size={16} /> Confirm Rejection
                  </button>
                  <button className="btn btn-gray" type="button" onClick={() => setRejectItem(null)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
