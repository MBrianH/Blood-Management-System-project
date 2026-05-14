import { useEffect, useState } from 'react'
import { UserPlus, Search, Eye, Edit2, Trash2, X, Check } from 'lucide-react'

export default function UsersPage() {
  const [showForm, setShowForm] = useState(false)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('Administrator')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState('')
  const [viewUser, setViewUser] = useState(null)
  const [editUser, setEditUser] = useState(null)
  const [editName, setEditName] = useState('')
  const [editEmail, setEditEmail] = useState('')
  const [editRole, setEditRole] = useState('')
  const [editPhone, setEditPhone] = useState('')
  const [editStatus, setEditStatus] = useState('')
  const [deleteId, setDeleteId] = useState(null)
  const [toast, setToast] = useState('')

  const load = () => { fetch('/api/users').then(r => r.json()).then(setUsers).catch(() => {}) }
  useEffect(load, [])

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000) }

  const handleAdd = (e) => {
    e.preventDefault()
    fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, email, role, phoneNumber, status: 'Active' })
    }).then(r => r.json()).then(() => {
      setFullName(''); setEmail(''); setRole('Administrator'); setPhoneNumber('')
      setShowForm(false); load(); showToast('User added successfully')
    })
  }

  const openEdit = (user) => {
    setEditUser(user)
    setEditName(user.fullName)
    setEditEmail(user.email)
    setEditRole(user.role)
    setEditPhone(user.phoneNumber)
    setEditStatus(user.status)
    setViewUser(null)
  }

  const handleEdit = (e) => {
    e.preventDefault()
    fetch(`/api/users/${editUser.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName: editName, email: editEmail, role: editRole, phoneNumber: editPhone, status: editStatus })
    }).then(r => r.json()).then(() => {
      setEditUser(null); load(); showToast('User updated successfully')
    })
  }

  const confirmDelete = (id) => setDeleteId(id)

  const handleDelete = () => {
    fetch(`/api/users/${deleteId}`, { method: 'DELETE' }).then(() => {
      setDeleteId(null); setViewUser(null); load(); showToast('User deleted successfully')
    })
  }

  const filtered = users.filter(u =>
    u.fullName?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  )

  const initials = (name) => name ? name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : '?'

  const roleOptions = ['Administrator', 'Lab Technician', 'Blood Bank Manager', 'Receptionist']

  return (
    <div className="page">
      {toast && (
        <div style={{ position: 'fixed', top: '80px', right: '24px', background: '#1F2937', color: '#fff', padding: '12px 20px', borderRadius: '10px', zIndex: 100, display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}>
          <Check size={16} style={{ color: '#10B981' }} /> {toast}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ margin: '0 0 8px', color: '#1F2937' }}>User Management</h1>
          <p style={{ margin: 0, color: '#6B7280' }}>Manage system users and their roles</p>
        </div>
        <button className="btn btn-blue" style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 14px', fontSize: '14px' }} onClick={() => setShowForm(!showForm)}>
          <UserPlus size={15} /> Add New User
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginTop: '24px' }}>
          <h2 style={{ margin: '0 0 20px', color: '#1F2937' }}>Add New User</h2>
          <form onSubmit={handleAdd} className="grid grid-cols-2" style={{ gap: '24px' }}>
            <div><label className="label">Full Name *</label><input className="input" value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Enter full name" required /></div>
            <div><label className="label">Email Address *</label><input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter email address" required /></div>
            <div>
              <label className="label">Role *</label>
              <select className="input" value={role} onChange={e => setRole(e.target.value)}>
                {roleOptions.map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div><label className="label">Phone Number *</label><input className="input" value={phoneNumber} onChange={e => setPhoneNumber(e.target.value)} placeholder="Enter phone number" required /></div>
            <div style={{ display: 'flex', gap: '16px' }}>
              <button className="btn btn-blue" type="submit">Add User</button>
              <button className="btn btn-gray" type="button" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="card" style={{ marginTop: '24px' }}>
        <div style={{ position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
          <input className="input" style={{ paddingLeft: '40px' }} placeholder="Search users by name or email..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="table-wrap" style={{ marginTop: '24px' }}>
        <table>
          <thead>
            <tr><th>User ID</th><th>Name</th><th>Role</th><th>Status</th><th style={{ textAlign: 'center' }}>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map(user => (
              <tr key={user.id}>
                <td style={{ color: '#1F2937', fontWeight: 500 }}>{user.userId || `USR-${user.id}`}</td>
                <td>{user.fullName}</td>
                <td><span className="badge badge-blue">{user.role}</span></td>
                <td>
                  <span className={`badge ${user.status === 'Active' ? 'badge-green' : ''}`}
                    style={user.status !== 'Active' ? { background: '#F3F4F6', color: '#6B7280' } : {}}>
                    {user.status}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '4px' }}>
                    <button onClick={() => setViewUser(user)} title="View Details"
                      style={{ padding: '8px', borderRadius: '8px', border: 'none', background: 'transparent', cursor: 'pointer', color: '#6B7280' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#F3F4F6'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      <Eye size={16} />
                    </button>
                    <button onClick={() => openEdit(user)} title="Edit User"
                      style={{ padding: '8px', borderRadius: '8px', border: 'none', background: 'transparent', cursor: 'pointer', color: '#1565C0' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#DBEAFE'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      <Edit2 size={16} />
                    </button>
                    <button onClick={() => confirmDelete(user.id)} title="Delete User"
                      style={{ padding: '8px', borderRadius: '8px', border: 'none', background: 'transparent', cursor: 'pointer', color: '#DC2626' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#FEE2E2'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {viewUser && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, padding: '16px' }}>
          <div style={{ background: '#fff', borderRadius: '16px', boxShadow: '0 25px 60px rgba(0,0,0,0.25)', maxWidth: '560px', width: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #E5E7EB', position: 'sticky', top: 0, background: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0, color: '#1F2937' }}>User Details</h2>
              <button onClick={() => setViewUser(null)} style={{ padding: '6px', borderRadius: '8px', border: 'none', background: '#F3F4F6', cursor: 'pointer' }}><X size={18} /></button>
            </div>
            <div style={{ padding: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '24px' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '999px', background: 'linear-gradient(135deg,#C62828,#1565C0)', display: 'grid', placeItems: 'center', color: '#fff', fontSize: '24px', fontWeight: 700, marginBottom: '12px' }}>
                  {initials(viewUser.fullName)}
                </div>
                <h2 style={{ margin: '0 0 6px', color: '#1F2937' }}>{viewUser.fullName}</h2>
                <span className="badge badge-blue">{viewUser.role}</span>
              </div>
              <div className="grid grid-cols-2" style={{ gap: '12px' }}>
                {[['User ID', viewUser.userId || `USR-${viewUser.id}`], ['Email', viewUser.email], ['Phone', viewUser.phoneNumber], ['Status', viewUser.status]].map(([label, value]) => (
                  <div key={label} style={{ background: '#F9FAFB', borderRadius: '10px', padding: '14px' }}>
                    <p style={{ margin: '0 0 4px', fontSize: '12px', color: '#6B7280' }}>{label}</p>
                    <p style={{ margin: 0, fontWeight: 600, color: '#1F2937', fontSize: '14px' }}>{value}</p>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                <button className="btn btn-blue" onClick={() => openEdit(viewUser)}>Edit User</button>
                <button className="btn btn-red" onClick={() => { setViewUser(null); confirmDelete(viewUser.id) }}>Delete User</button>
                <button className="btn btn-gray" onClick={() => setViewUser(null)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {editUser && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, padding: '16px' }}>
          <div style={{ background: '#fff', borderRadius: '16px', boxShadow: '0 25px 60px rgba(0,0,0,0.25)', maxWidth: '560px', width: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #E5E7EB', position: 'sticky', top: 0, background: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0, color: '#1F2937' }}>Edit User</h2>
              <button onClick={() => setEditUser(null)} style={{ padding: '6px', borderRadius: '8px', border: 'none', background: '#F3F4F6', cursor: 'pointer' }}><X size={18} /></button>
            </div>
            <div style={{ padding: '24px' }}>
              <form onSubmit={handleEdit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div><label className="label">Full Name *</label><input className="input" value={editName} onChange={e => setEditName(e.target.value)} required /></div>
                <div><label className="label">Email Address *</label><input className="input" type="email" value={editEmail} onChange={e => setEditEmail(e.target.value)} required /></div>
                <div>
                  <label className="label">Role *</label>
                  <select className="input" value={editRole} onChange={e => setEditRole(e.target.value)}>
                    {roleOptions.map(r => <option key={r}>{r}</option>)}
                  </select>
                </div>
                <div><label className="label">Phone Number</label><input className="input" value={editPhone} onChange={e => setEditPhone(e.target.value)} /></div>
                <div>
                  <label className="label">Status</label>
                  <select className="input" value={editStatus} onChange={e => setEditStatus(e.target.value)}>
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>
                <div style={{ display: 'flex', gap: '12px', paddingTop: '4px' }}>
                  <button className="btn btn-blue" type="submit">Save Changes</button>
                  <button className="btn btn-gray" type="button" onClick={() => setEditUser(null)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {deleteId && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, padding: '16px' }}>
          <div style={{ background: '#fff', borderRadius: '16px', boxShadow: '0 25px 60px rgba(0,0,0,0.25)', maxWidth: '400px', width: '100%', padding: '32px', textAlign: 'center' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '999px', background: '#FEE2E2', display: 'grid', placeItems: 'center', margin: '0 auto 16px', color: '#DC2626' }}>
              <Trash2 size={24} />
            </div>
            <h2 style={{ margin: '0 0 8px', color: '#1F2937' }}>Delete User?</h2>
            <p style={{ margin: '0 0 24px', color: '#6B7280' }}>This action cannot be undone. The user will be permanently removed from the system.</p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button className="btn btn-red" onClick={handleDelete}>Yes, Delete</button>
              <button className="btn btn-gray" onClick={() => setDeleteId(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
