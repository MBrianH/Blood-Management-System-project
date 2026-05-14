import { useEffect, useState } from 'react'
import { UserPlus, Droplet, Phone, Calendar } from 'lucide-react'

export default function DonorsPage() {
  const [showForm, setShowForm] = useState(false)
  const [fullName, setFullName] = useState('')
  const [bloodGroup, setBloodGroup] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [lastDonationDate, setLastDonationDate] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [donors, setDonors] = useState([])

  const load = () => { fetch('/api/donors').then(r => r.json()).then(setDonors).catch(() => {}) }
  useEffect(load, [])

  const clear = () => {
    setFullName(''); setBloodGroup(''); setPhoneNumber('')
    setLastDonationDate(''); setEmail(''); setAddress('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    fetch('/api/donors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, bloodGroup, phoneNumber, lastDonationDate, email, address })
    }).then(r => r.json()).then(() => { clear(); setShowForm(false); load() })
  }

  const remove = (id) => { fetch(`/api/donors/${id}`, { method: 'DELETE' }).then(load) }

  return (
    <div className="page">

      {/* Page Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ margin: '0 0 8px', color: '#1F2937' }}>Donor Registration</h1>
          <p style={{ margin: 0, color: '#6B7280' }}>Register new blood donors in the system</p>
        </div>
        <button
          onClick={() => { setShowForm(!showForm); clear() }}
          className="btn btn-blue"
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <UserPlus size={18} />
          {showForm ? 'Cancel' : 'Register Donor'}
        </button>
      </div>

      {/* Inline Registration Form */}
      {showForm && (
        <div className="card" style={{ marginTop: '24px' }}>
          <h2 style={{ margin: '0 0 20px', color: '#1F2937' }}>New Donor Details</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="grid grid-cols-2" style={{ gap: '20px' }}>
              <div>
                <label className="label">Full Name *</label>
                <input className="input" value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Enter full name" required />
              </div>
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
              <div>
                <label className="label">Phone Number *</label>
                <div style={{ position: 'relative' }}>
                  <Phone size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
                  <input className="input" style={{ paddingLeft: '40px' }} type="tel" value={phoneNumber} onChange={e => setPhoneNumber(e.target.value)} placeholder="e.g. +250788123456" required />
                </div>
              </div>
              <div>
                <label className="label">Last Donation Date</label>
                <div style={{ position: 'relative' }}>
                  <Calendar size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
                  <input className="input" style={{ paddingLeft: '40px' }} type="date" value={lastDonationDate} onChange={e => setLastDonationDate(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="label">Email Address</label>
                <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter email address" />
              </div>
              <div>
                <label className="label">Address</label>
                <input className="input" value={address} onChange={e => setAddress(e.target.value)} placeholder="e.g. Kigali, Rwanda" />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '16px' }}>
              <button className="btn btn-red" type="submit">Register Donor</button>
              <button className="btn btn-gray" type="button" onClick={() => { clear(); setShowForm(false) }}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Donors Table */}
      <div className="table-wrap" style={{ marginTop: '24px' }}>
        <table>
          <thead>
            <tr>
              <th>Full Name</th>
              <th>Blood Group</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Address</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {donors.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', color: '#6B7280', padding: '48px 0' }}>
                  No donors registered yet.
                </td>
              </tr>
            )}
            {donors.map(donor => (
              <tr key={donor.id}>
                <td style={{ color: '#1F2937', fontWeight: 500 }}>{donor.fullName}</td>
                <td><span className="blood-badge" style={{ fontSize: '13px' }}>{donor.bloodGroup}</span></td>
                <td>{donor.phoneNumber}</td>
                <td>{donor.email}</td>
                <td>{donor.address}</td>
                <td>
                  <button
                    className="btn btn-gray"
                    style={{ color: '#DC2626', background: '#FEE2E2', padding: '8px 16px' }}
                    onClick={() => remove(donor.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
