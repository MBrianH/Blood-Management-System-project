const BASE = 'http://localhost:8081'

const get = async (url) => {
  const res = await fetch(url)
  return res.json()
}

const post = async (url, body) => {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
  const data = await res.json()
  console.log(`  ✅ Added: ${body.fullName || body.unitId || body.hospitalName || body.bloodUnitId || body.email || ''}`)
  return data
}

const users = [
  { fullName: 'Dr. Jean Muhire', email: 'jean.muhire@rbts.rw', password: 'Password123', role: 'admin', phoneNumber: '+250 788 100 000', status: 'Active' },
  { fullName: 'Alice Uwimana', email: 'alice.uwimana@rbts.rw', password: 'Password123', role: 'lab_technician', phoneNumber: '+250 788 100 001', status: 'Active' },
  { fullName: 'Bernard Nkurunziza', email: 'bernard.nkurunziza@rbts.rw', password: 'Password123', role: 'admin', phoneNumber: '+250 788 100 002', status: 'Active' },
  { fullName: 'Claire Mukamana', email: 'claire.mukamana@rbts.rw', password: 'Password123', role: 'requester', phoneNumber: '+250 788 100 003', status: 'Active' },
  { fullName: 'David Habimana', email: 'david.habimana@rbts.rw', password: 'Password123', role: 'lab_technician', phoneNumber: '+250 788 100 004', status: 'Inactive' }
]

const donors = [
  { fullName: 'Kagabo Eric', bloodGroup: 'O+', phoneNumber: '+250 788 201 001', lastDonationDate: '2025-11-10', email: 'kagabo.eric@gmail.com', address: 'Kigali, Gasabo District' },
  { fullName: 'Uwase Marie', bloodGroup: 'A+', phoneNumber: '+250 788 201 002', lastDonationDate: '2025-12-05', email: 'uwase.marie@gmail.com', address: 'Kigali, Kicukiro District' },
  { fullName: 'Nshimiyimana Paul', bloodGroup: 'B+', phoneNumber: '+250 788 201 003', lastDonationDate: '2026-01-15', email: 'paul.nshimi@gmail.com', address: 'Musanze, Northern Province' },
  { fullName: 'Mukandori Ange', bloodGroup: 'AB+', phoneNumber: '+250 788 201 004', lastDonationDate: '2026-02-20', email: 'ange.mukandori@gmail.com', address: 'Huye, Southern Province' },
  { fullName: 'Habimana Jean', bloodGroup: 'O-', phoneNumber: '+250 788 201 005', lastDonationDate: '2026-03-01', email: 'habimana.jean@gmail.com', address: 'Rubavu, Western Province' },
  { fullName: 'Ingabire Solange', bloodGroup: 'A-', phoneNumber: '+250 788 201 006', lastDonationDate: '2026-03-10', email: 'solange.ingabire@gmail.com', address: 'Nyagatare, Eastern Province' },
  { fullName: 'Bizimana Thierry', bloodGroup: 'B-', phoneNumber: '+250 788 201 007', lastDonationDate: '2026-03-18', email: 'thierry.bizi@gmail.com', address: 'Kigali, Nyarugenge District' },
  { fullName: 'Uwimana Grace', bloodGroup: 'AB-', phoneNumber: '+250 788 201 008', lastDonationDate: '2026-04-02', email: 'grace.uwimana@gmail.com', address: 'Muhanga, Southern Province' }
]

const inventory = [
  { unitId: 'RW-BU-001', bloodGroup: 'O+', quantity: 45, expiryDate: '2026-08-15', status: 'Available' },
  { unitId: 'RW-BU-002', bloodGroup: 'A+', quantity: 30, expiryDate: '2026-07-20', status: 'Available' },
  { unitId: 'RW-BU-003', bloodGroup: 'B+', quantity: 18, expiryDate: '2026-06-10', status: 'Available' },
  { unitId: 'RW-BU-004', bloodGroup: 'AB+', quantity: 12, expiryDate: '2026-05-30', status: 'Expiring Soon' },
  { unitId: 'RW-BU-005', bloodGroup: 'O-', quantity: 5, expiryDate: '2026-05-15', status: 'Low Stock' },
  { unitId: 'RW-BU-006', bloodGroup: 'A-', quantity: 3, expiryDate: '2026-05-01', status: 'Critical' },
  { unitId: 'RW-BU-007', bloodGroup: 'B-', quantity: 2, expiryDate: '2026-04-28', status: 'Critical' },
  { unitId: 'RW-BU-008', bloodGroup: 'AB-', quantity: 8, expiryDate: '2026-06-25', status: 'Available' }
]

const requests = [
  { hospitalId: 'HOSP-KGL-001', hospitalName: 'CHUK Kigali', bloodGroup: 'O+', quantity: 10, urgencyLevel: 'Urgent', requestDate: '2026-04-25', notes: 'Emergency surgery patient', status: 'Pending' },
  { hospitalId: 'HOSP-KGL-002', hospitalName: 'King Faisal Hospital', bloodGroup: 'A+', quantity: 5, urgencyLevel: 'Routine', requestDate: '2026-04-26', notes: 'Scheduled transfusion', status: 'Approved' },
  { hospitalId: 'HOSP-MSZ-001', hospitalName: 'Ruhengeri Hospital', bloodGroup: 'B+', quantity: 8, urgencyLevel: 'Critical', requestDate: '2026-04-27', notes: 'Accident victims', status: 'Pending' },
  { hospitalId: 'HOSP-HYE-001', hospitalName: 'Butare University Hospital', bloodGroup: 'AB+', quantity: 3, urgencyLevel: 'Routine', requestDate: '2026-04-27', notes: 'Elective procedure', status: 'Approved' },
  { hospitalId: 'HOSP-RBV-001', hospitalName: 'Gisenyi District Hospital', bloodGroup: 'O-', quantity: 6, urgencyLevel: 'Urgent', requestDate: '2026-04-28', notes: 'Maternity emergency', status: 'Pending' },
  { hospitalId: 'HOSP-KGL-003', hospitalName: 'Kibagabaga Hospital', bloodGroup: 'A-', quantity: 4, urgencyLevel: 'Urgent', requestDate: '2026-04-28', notes: 'Pediatric patient', status: 'Pending' },
  { hospitalId: 'HOSP-NYG-001', hospitalName: 'Nyamata District Hospital', bloodGroup: 'B-', quantity: 2, urgencyLevel: 'Critical', requestDate: '2026-04-29', notes: 'Trauma case', status: 'Rejected' }
]

const labTests = [
  { bloodUnitId: 'RW-BU-001', testType: 'HIV', testResult: 'Negative', testedBy: 'Alice Uwimana', testDate: '2026-04-20', notes: 'Cleared for use', status: 'Approved' },
  { bloodUnitId: 'RW-BU-002', testType: 'Hepatitis B', testResult: 'Negative', testedBy: 'Alice Uwimana', testDate: '2026-04-20', notes: 'Cleared for use', status: 'Approved' },
  { bloodUnitId: 'RW-BU-003', testType: 'Syphilis', testResult: 'Negative', testedBy: 'Bernard Nkurunziza', testDate: '2026-04-21', notes: 'Cleared for use', status: 'Approved' },
  { bloodUnitId: 'RW-BU-004', testType: 'HIV', testResult: 'Negative', testedBy: 'Alice Uwimana', testDate: '2026-04-21', notes: 'Cleared for use', status: 'Approved' },
  { bloodUnitId: 'RW-BU-005', testType: 'Hepatitis C', testResult: 'Positive', testedBy: 'Bernard Nkurunziza', testDate: '2026-04-22', notes: 'Unit quarantined — do not use', status: 'Rejected' },
  { bloodUnitId: 'RW-BU-006', testType: 'Malaria', testResult: 'Negative', testedBy: 'Alice Uwimana', testDate: '2026-04-22', notes: 'Cleared for use', status: 'Approved' },
  { bloodUnitId: 'RW-BU-007', testType: 'HIV', testResult: 'Negative', testedBy: 'Bernard Nkurunziza', testDate: '2026-04-23', notes: 'Cleared for use', status: 'Approved' },
  { bloodUnitId: 'RW-BU-008', testType: 'Hepatitis B', testResult: 'Negative', testedBy: 'Alice Uwimana', testDate: '2026-04-23', notes: 'Cleared for use', status: 'Approved' }
]

async function seed() {
  console.log('\n🌱 Seeding Rwanda Blood Management System...\n')

  const existingUsers = await get(`${BASE}/api/users`)
  const existingDonors = await get(`${BASE}/api/donors`)
  const existingInventory = await get(`${BASE}/api/inventory`)
  const existingRequests = await get(`${BASE}/api/requests`)
  const existingTests = await get(`${BASE}/api/lab-tests`)

  console.log(`📊 Existing: ${existingUsers.length} users, ${existingDonors.length} donors, ${existingInventory.length} inventory, ${existingRequests.length} requests, ${existingTests.length} lab tests\n`)

  const existingEmails = existingUsers.map(u => u.email)
  const newUsers = users.filter(u => !existingEmails.includes(u.email))
  if (newUsers.length > 0) {
    console.log(`👥 Adding ${newUsers.length} users...`)
    for (const u of newUsers) await post(`${BASE}/api/users`, u)
  } else {
    console.log('👥 Users already seeded — skipping')
  }

  const existingDonorEmails = existingDonors.map(d => d.email)
  const newDonors = donors.filter(d => !existingDonorEmails.includes(d.email))
  if (newDonors.length > 0) {
    console.log(`\n🩸 Adding ${newDonors.length} donors...`)
    for (const d of newDonors) await post(`${BASE}/api/donors`, d)
  } else {
    console.log('\n🩸 Donors already seeded — skipping')
  }

  const existingUnitIds = existingInventory.map(i => i.unitId)
  const newInventory = inventory.filter(i => !existingUnitIds.includes(i.unitId))
  if (newInventory.length > 0) {
    console.log(`\n🏥 Adding ${newInventory.length} inventory units...`)
    for (const i of newInventory) await post(`${BASE}/api/inventory`, i)
  } else {
    console.log('\n🏥 Inventory already seeded — skipping')
  }

  if (existingRequests.length === 0) {
    console.log(`\n📋 Adding ${requests.length} blood requests...`)
    for (const r of requests) await post(`${BASE}/api/requests`, r)
  } else {
    console.log('\n📋 Requests already seeded — skipping')
  }

  if (existingTests.length === 0) {
    console.log(`\n🔬 Adding ${labTests.length} lab tests...`)
    for (const t of labTests) await post(`${BASE}/api/lab-tests`, t)
  } else {
    console.log('\n🔬 Lab tests already seeded — skipping')
  }

  console.log('\n✅ Seeding complete! Open http://localhost:5173 to see your dashboard.\n')
  console.log('📌 Dashboard should show:')
  console.log('   • Total Donors: 8+')
  console.log('   • Blood Units Available: 123 total units')
  console.log('   • Pending Requests: 4')
  console.log('   • Critical Alerts: 2 (RW-BU-006 and RW-BU-007)\n')
}

seed().catch(err => {
  console.error('❌ Error — make sure your Spring Boot backend is running on port 8080')
  console.error('   Details:', err.message)
})
