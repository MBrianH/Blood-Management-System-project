import { useEffect, useState } from 'react'
import { FileText } from 'lucide-react'

export default function LabTestsPage() {
  const [bloodUnitId, setBloodUnitId] = useState('')
  const [testType, setTestType] = useState('')
  const [testResult, setTestResult] = useState('')
  const [testedBy, setTestedBy] = useState('')
  const [testDate, setTestDate] = useState('')
  const [notes, setNotes] = useState('')
  const [tests, setTests] = useState([])

  const load = () => { fetch('/api/lab-tests').then(r => r.json()).then(setTests).catch(() => {}) }
  useEffect(load, [])

  const clear = () => { setBloodUnitId(''); setTestType(''); setTestResult(''); setTestedBy(''); setTestDate(''); setNotes('') }

  const handleSubmit = (e) => {
    e.preventDefault()
    fetch('/api/lab-tests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bloodUnitId, testType, testResult, testedBy, testDate, notes, status: testResult === 'Positive' ? 'Rejected' : 'Approved' })
    }).then(r => r.json()).then(() => { clear(); load() })
  }

  const remove = (id) => { fetch(`/api/lab-tests/${id}`, { method: 'DELETE' }).then(load) }

  return (
    <div className="page">
      <div>
        <h1 style={{ margin: '0 0 8px', color: '#1F2937' }}>Laboratory Test Entry</h1>
        <p style={{ margin: 0, color: '#6B7280' }}>Record and manage blood unit test results</p>
      </div>

      <div className="card" style={{ marginTop: '24px' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="grid grid-cols-2" style={{ gap: '20px' }}>
            <div><label className="label">Blood Unit ID *</label><input className="input" value={bloodUnitId} onChange={e => setBloodUnitId(e.target.value)} placeholder="Enter unit ID" required /></div>
            <div>
              <label className="label">Test Type *</label>
              <select className="input" value={testType} onChange={e => setTestType(e.target.value)} required>
                <option value="">Select Test Type</option>
                {['HIV','Hepatitis B','Hepatitis C','Syphilis','Malaria'].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Test Result *</label>
              <select className="input" value={testResult} onChange={e => setTestResult(e.target.value)} required>
                <option value="">Select Result</option>
                <option>Negative</option>
                <option>Positive</option>
              </select>
            </div>
            <div><label className="label">Tested By *</label><input className="input" value={testedBy} onChange={e => setTestedBy(e.target.value)} placeholder="Enter tester name" required /></div>
            <div><label className="label">Test Date *</label><input className="input" type="date" value={testDate} onChange={e => setTestDate(e.target.value)} required /></div>
          </div>

          <div>
            <label className="label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileText size={16} style={{ color: '#9CA3AF' }} /> Test Notes <span style={{ color: '#9CA3AF', fontWeight: 400, fontSize: '0.85rem' }}>(optional)</span>
            </label>
            <textarea
              className="input"
              rows={3}
              style={{ resize: 'none' }}
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Enter test notes or observations"
            />
          </div>

          <div style={{ display: 'flex', gap: '16px' }}>
            <button className="btn btn-blue" type="submit">Submit Test Result</button>
            <button className="btn btn-gray" type="button" onClick={clear}>Clear Form</button>
          </div>
        </form>
      </div>

      <div className="table-wrap" style={{ marginTop: '24px' }}>
        <table>
          <thead>
            <tr><th>Unit ID</th><th>Test Type</th><th>Result</th><th>Tested By</th><th>Date</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {tests.map(test => (
              <tr key={test.id}>
                <td style={{ color: '#1F2937', fontWeight: 500 }}>{test.bloodUnitId}</td>
                <td>{test.testType}</td>
                <td><span className={`badge ${test.testResult === 'Negative' ? 'badge-green' : 'badge-red'}`}>{test.testResult}</span></td>
                <td>{test.testedBy}</td>
                <td>{test.testDate}</td>
                <td><span className={`badge ${test.status === 'Approved' ? 'badge-green' : 'badge-red'}`}>{test.status}</span></td>
                <td>
                  <button className="btn btn-gray" style={{ color: '#DC2626', background: '#FEE2E2', padding: '8px 16px' }} onClick={() => remove(test.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
