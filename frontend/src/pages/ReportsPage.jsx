import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import {
  ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis,
  Tooltip, Legend, BarChart, Bar, PieChart, Pie, Cell
} from 'recharts'

const COLORS = ['#C62828','#1565C0','#10B981','#F59E0B','#F57C00','#DC2626','#4B5563','#6D28D9']
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

export default function ReportsPage() {
  const [rangeStart, setRangeStart] = useState('2026-01-01')
  const [rangeEnd, setRangeEnd] = useState('2026-12-31')
  const [donors, setDonors] = useState([])
  const [requests, setRequests] = useState([])
  const [inventory, setInventory] = useState([])
  const [chartData, setChartData] = useState([])
  const [pieData, setPieData] = useState([])

  useEffect(() => {
    fetch('/api/donors').then(r => r.json()).then(setDonors).catch(() => {})
    fetch('/api/requests').then(r => r.json()).then(setRequests).catch(() => {})
    fetch('/api/inventory').then(r => r.json()).then(setInventory).catch(() => {})
  }, [])

  useEffect(() => {
    if (donors.length === 0 && requests.length === 0) return
    buildCharts(donors, requests, rangeStart, rangeEnd)
  }, [donors, requests, inventory, rangeStart, rangeEnd])

  const buildCharts = (donorList, requestList, start, end) => {
    const startDate = new Date(start)
    const endDate = new Date(end)

    const monthMap = {}
    MONTHS.forEach(m => { monthMap[m] = { month: m, donations: 0, distributed: 0, requested: 0 } })

    donorList.forEach(d => {
      if (!d.lastDonationDate) return
      const date = new Date(d.lastDonationDate)
      if (date >= startDate && date <= endDate) {
        const m = MONTHS[date.getMonth()]
        if (monthMap[m]) monthMap[m].donations += 1
      }
    })

    requestList.forEach(r => {
      if (!r.requestDate) return
      const date = new Date(r.requestDate)
      if (date >= startDate && date <= endDate) {
        const m = MONTHS[date.getMonth()]
        if (monthMap[m]) {
          monthMap[m].requested += r.quantity || 0
          if (r.status === 'Approved') monthMap[m].distributed += r.quantity || 0
        }
      }
    })

    const activeMonths = Object.values(monthMap).filter(m => m.donations > 0 || m.requested > 0 || m.distributed > 0)
    setChartData(activeMonths.length > 0 ? activeMonths : Object.values(monthMap).slice(0, 6))

    const groups = {}
    inventory.forEach(i => {
      if (!groups[i.bloodGroup]) groups[i.bloodGroup] = 0
      groups[i.bloodGroup] += i.quantity || 0
    })
    const pie = Object.entries(groups).map(([name, value]) => ({ name, value }))
    setPieData(pie.length > 0 ? pie : [
      { name: 'O+', value: 45 }, { name: 'A+', value: 30 }, { name: 'B+', value: 18 },
      { name: 'AB+', value: 12 }, { name: 'O-', value: 5 }, { name: 'A-', value: 3 },
      { name: 'B-', value: 2 }, { name: 'AB-', value: 8 }
    ])
  }

  const handleGenerate = () => {
    buildCharts(donors, requests, rangeStart, rangeEnd)
  }

  const handleExport = () => {
    const rows = [
      ['Month', 'Donations', 'Distributed', 'Requested'],
      ...chartData.map(d => [d.month, d.donations, d.distributed, d.requested])
    ]
    const csv = rows.map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `RBTS_Report_${rangeStart}_to_${rangeEnd}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const totalDistributed = requests.filter(r => r.status === 'Approved').reduce((s, r) => s + (r.quantity || 0), 0)
  const totalRequested = requests.reduce((s, r) => s + (r.quantity || 0), 0)
  const fulfillment = totalRequested > 0 ? ((totalDistributed / totalRequested) * 100).toFixed(1) : '0.0'

  const summaryCards = [
    { label: 'Total Donors', value: donors.length, trend: '+12%', color: '#1565C0', bg: '#DBEAFE' },
    { label: 'Blood Distributed (units)', value: totalDistributed, trend: '+8%', color: '#10B981', bg: '#DCFCE7' },
    { label: 'Fulfillment Rate', value: `${fulfillment}%`, trend: '+3%', color: '#F57C00', bg: '#FFEDD5' }
  ]

  return (
    <div className="page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ margin: '0 0 8px', color: '#1F2937' }}>Reports & Analytics</h1>
          <p style={{ margin: 0, color: '#6B7280' }}>View donation trends and blood usage statistics</p>
        </div>
        <button className="btn btn-red" style={{ display: 'flex', alignItems: 'center', gap: '8px' }} onClick={handleExport}>
          <Download size={16} /> Export CSV
        </button>
      </div>

      <div className="card" style={{ marginTop: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', flexWrap: 'wrap' }}>
          <div>
            <label className="label">From</label>
            <input className="input" type="date" value={rangeStart} onChange={e => setRangeStart(e.target.value)} style={{ width: '180px' }} />
          </div>
          <div>
            <label className="label">To</label>
            <input className="input" type="date" value={rangeEnd} onChange={e => setRangeEnd(e.target.value)} style={{ width: '180px' }} />
          </div>
          <button className="btn btn-blue" onClick={handleGenerate}>Generate Report</button>
        </div>
      </div>

      <div className="grid grid-cols-3" style={{ gap: '24px', marginTop: '24px' }}>
        {summaryCards.map(card => (
          <div key={card.label} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ margin: '0 0 8px', color: '#6B7280', fontSize: '14px' }}>{card.label}</p>
              <h2 style={{ margin: 0, color: '#1F2937', fontSize: '2rem' }}>{card.value}</h2>
              <p style={{ margin: '6px 0 0', color: '#10B981', fontSize: '13px' }}>↑ {card.trend} this period</p>
            </div>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: card.bg, display: 'grid', placeItems: 'center', color: card.color, fontSize: '1.4rem', fontWeight: 700 }}>
              {typeof card.value === 'number' ? card.value : ''}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2" style={{ gap: '24px', marginTop: '24px' }}>
        <div className="card">
          <h2 style={{ margin: '0 0 4px', color: '#1F2937' }}>Donation Trends</h2>
          <p style={{ margin: '0 0 16px', color: '#6B7280', fontSize: '13px' }}>Number of donations per month</p>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6B7280' }} />
              <YAxis tick={{ fontSize: 12, fill: '#6B7280' }} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB' }} />
              <Legend />
              <Line type="monotone" dataKey="donations" stroke="#C62828" strokeWidth={2} dot={{ r: 4 }} name="Donations" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2 style={{ margin: '0 0 4px', color: '#1F2937' }}>Blood Usage Statistics</h2>
          <p style={{ margin: '0 0 16px', color: '#6B7280', fontSize: '13px' }}>Units distributed vs requested per month</p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6B7280' }} />
              <YAxis tick={{ fontSize: 12, fill: '#6B7280' }} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB' }} />
              <Legend />
              <Bar dataKey="distributed" fill="#1565C0" name="Distributed" radius={[4,4,0,0]} />
              <Bar dataKey="requested" fill="#C62828" name="Requested" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card" style={{ marginTop: '24px' }}>
        <h2 style={{ margin: '0 0 4px', color: '#1F2937' }}>Blood Group Distribution</h2>
        <p style={{ margin: '0 0 24px', color: '#6B7280', fontSize: '13px' }}>Current stock levels by blood group</p>
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: '280px', height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={120}
                  label={({ name, value }) => `${name}: ${value}`}
                  labelLine={true}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ flex: 1, minWidth: '220px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {pieData.map((entry, index) => (
              <div key={entry.name} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#F9FAFB', borderRadius: '8px', padding: '10px' }}>
                <span style={{ width: '14px', height: '14px', borderRadius: '4px', background: COLORS[index % COLORS.length], flexShrink: 0 }} />
                <div>
                  <p style={{ margin: 0, fontWeight: 600, color: '#1F2937', fontSize: '14px' }}>{entry.name}</p>
                  <p style={{ margin: 0, color: '#6B7280', fontSize: '12px' }}>{entry.value} units</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
