import { useState } from 'react'
import { Mail, Phone, Shield, Calendar, Check, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
export default function ProfilePage() {
  const { user, login, getToken } = useAuth()
  const stored = JSON.parse(localStorage.getItem('rbts_profile') || '{}')

  const [editing, setEditing] = useState(false)
  const [fullName, setFullName] = useState(stored.fullName || user?.name || '')
  const [email, setEmail] = useState(stored.email || user?.email || '')
  const [phoneNumber, setPhoneNumber] = useState(stored.phoneNumber || '')
  const [department, setDepartment] = useState(stored.department || '')
  const [address, setAddress] = useState(stored.address || '')
  const [joinDate, setJoinDate] = useState(stored.joinDate || '')

  const [savedName, setSavedName] = useState(fullName)
  const [savedEmail, setSavedEmail] = useState(email)
  const [savedPhone, setSavedPhone] = useState(phoneNumber)
  const [savedDept, setSavedDept] = useState(department)

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [pwMsg, setPwMsg] = useState(null)
  const [profileMsg, setProfileMsg] = useState(null)

  const initials = fullName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()

  const handleSave = () => {
    const profile = { fullName, email, phoneNumber, department, address, joinDate }
    localStorage.setItem('rbts_profile', JSON.stringify(profile))
    const updatedSession = { ...user, name: fullName, email }
    localStorage.setItem('rbts_session', JSON.stringify(updatedSession))
    login(updatedSession)
    setSavedName(fullName)
    setSavedEmail(email)
    setSavedPhone(phoneNumber)
    setSavedDept(department)
    setEditing(false)
    setProfileMsg({ type: 'success', text: 'Profile updated successfully' })
    setTimeout(() => setProfileMsg(null), 3000)
  }

  const handleCancel = () => {
    setFullName(savedName)
    setEmail(savedEmail)
    setPhoneNumber(savedPhone)
    setDepartment(savedDept)
    setEditing(false)
  }

  const handlePasswordChange = async (e) => {
    e.preventDefault()
    if (newPassword.length < 6) {
      setPwMsg({ type: 'error', text: 'New password must be at least 6 characters.' })
      return
    }
    if (newPassword !== confirmPassword) {
      setPwMsg({ type: 'error', text: 'New passwords do not match.' })
      return
    }
    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}` },
        body: JSON.stringify({ currentPassword, newPassword })
      })
      const data = await res.json()
      if (!res.ok) return setPwMsg({ type: 'error', text: data.error || 'Failed to change password.' })
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
      setPwMsg({ type: 'success', text: 'Password changed successfully.' })
      setTimeout(() => setPwMsg(null), 3000)
    } catch {
      setPwMsg({ type: 'error', text: 'Unable to connect to server.' })
    }
  }

  const msgBox = (msg) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 16px', borderRadius: '10px', fontSize: '14px', background: msg.type === 'success' ? '#DCFCE7' : '#FEE2E2', color: msg.type === 'success' ? '#166534' : '#991B1B' }}>
      {msg.type === 'success' ? <Check size={16} /> : <X size={16} />} {msg.text}
    </div>
  )

  return (
    <div className="page">
      <div className="grid grid-cols-3" style={{ gap: '24px', alignItems: 'start' }}>
        <div className="card">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '96px', height: '96px', borderRadius: '999px', background: 'linear-gradient(135deg,#C62828,#1565C0)', display: 'grid', placeItems: 'center', color: '#fff', fontSize: '28px', fontWeight: 700 }}>
              {initials}
            </div>
            <div style={{ textAlign: 'center' }}>
              <h2 style={{ margin: '0 0 4px', color: '#1F2937' }}>{fullName}</h2>
              <p style={{ margin: 0, color: '#6B7280' }}>Administrator</p>
            </div>
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { icon: Mail, label: 'Email', value: email },
                { icon: Phone, label: 'Phone', value: phoneNumber },
                { icon: Shield, label: 'Department', value: department },
                { icon: Calendar, label: 'Joined', value: joinDate }
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Icon size={16} style={{ color: '#9CA3AF', flexShrink: 0 }} />
                  <div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#9CA3AF' }}>{label}</p>
                    <p style={{ margin: 0, fontSize: '14px', color: '#374151' }}>{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card" style={{ gridColumn: 'span 2' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <div>
              <h1 style={{ margin: '0 0 4px', color: '#1F2937' }}>Profile Information</h1>
              <p style={{ margin: 0, color: '#6B7280' }}>Manage your account information</p>
            </div>
            {!editing && (
              <button className="btn btn-blue" onClick={() => setEditing(true)}>Edit Profile</button>
            )}
          </div>

          {profileMsg && <div style={{ marginBottom: '16px' }}>{msgBox(profileMsg)}</div>}

          <form className="grid grid-cols-2" style={{ gap: '24px' }} onSubmit={e => e.preventDefault()}>
            <div>
              <label className="label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Mail size={14} /> Full Name *</label>
              <input className="input" value={fullName} onChange={e => setFullName(e.target.value)} disabled={!editing} style={!editing ? { background: '#F9FAFB', color: '#6B7280' } : {}} />
            </div>
            <div>
              <label className="label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Mail size={14} /> Email Address *</label>
              <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} disabled={!editing} style={!editing ? { background: '#F9FAFB', color: '#6B7280' } : {}} />
            </div>
            <div>
              <label className="label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Phone size={14} /> Phone Number</label>
              <input className="input" value={phoneNumber} onChange={e => setPhoneNumber(e.target.value)} disabled={!editing} style={!editing ? { background: '#F9FAFB', color: '#6B7280' } : {}} />
            </div>
            <div>
              <label className="label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Shield size={14} /> Department</label>
              <input className="input" value={department} onChange={e => setDepartment(e.target.value)} disabled={!editing} style={!editing ? { background: '#F9FAFB', color: '#6B7280' } : {}} />
            </div>
            <div>
              <label className="label">Address</label>
              <input className="input" value={address} onChange={e => setAddress(e.target.value)} disabled={!editing} style={!editing ? { background: '#F9FAFB', color: '#6B7280' } : {}} />
            </div>
            <div>
              <label className="label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Calendar size={14} /> Join Date</label>
              <input className="input" type="date" value={joinDate} onChange={e => setJoinDate(e.target.value)} disabled={!editing} style={!editing ? { background: '#F9FAFB', color: '#6B7280' } : {}} />
            </div>
            {editing && (
              <div style={{ gridColumn: 'span 2', display: 'flex', gap: '16px' }}>
                <button className="btn btn-red" type="button" onClick={handleSave}>Save Changes</button>
                <button className="btn btn-gray" type="button" onClick={handleCancel}>Cancel</button>
              </div>
            )}
          </form>
        </div>
      </div>

      <div className="card" style={{ marginTop: '24px', maxWidth: '560px' }}>
        <h2 style={{ margin: '0 0 6px', color: '#1F2937' }}>Change Password</h2>
        <p style={{ margin: '0 0 24px', color: '#6B7280', fontSize: '14px' }}>Use the password you registered with as the current password</p>

        {pwMsg && <div style={{ marginBottom: '16px' }}>{msgBox(pwMsg)}</div>}

        <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} onSubmit={handlePasswordChange}>
          <div>
            <label className="label">Current Password</label>
            <input className="input" type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} placeholder="Enter your current password" required />
          </div>
          <div>
            <label className="label">New Password</label>
            <input className="input" type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} placeholder="Min. 6 characters" required />
          </div>
          <div>
            <label className="label">Confirm New Password</label>
            <input className="input" type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Repeat new password" required />
            {newPassword && confirmPassword && newPassword !== confirmPassword && (
              <p style={{ margin: '6px 0 0', fontSize: '13px', color: '#DC2626' }}>Passwords do not match</p>
            )}
            {newPassword && confirmPassword && newPassword === confirmPassword && (
              <p style={{ margin: '6px 0 0', fontSize: '13px', color: '#16A34A' }}>✓ Passwords match</p>
            )}
          </div>
          <button className="btn btn-red" type="submit" style={{ alignSelf: 'flex-start' }}>Update Password</button>
        </form>
      </div>
    </div>
  )
}
