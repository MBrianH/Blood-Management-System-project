import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Layout from './components/Layout.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import DonorsPage from './pages/DonorsPage.jsx'
import InventoryPage from './pages/InventoryPage.jsx'
import RequestsPage from './pages/RequestsPage.jsx'
import LabTestsPage from './pages/LabTestsPage.jsx'
import ReportsPage from './pages/ReportsPage.jsx'
import UsersPage from './pages/UsersPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import ForgotPasswordPage from './pages/ForgotPasswordPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ActivityLogsPage from './pages/ActivityLogsPage.jsx'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route index element={<DashboardPage />} />
            <Route path="donors"        element={<ProtectedRoute allowedRoles={['admin','donor']}><DonorsPage /></ProtectedRoute>} />
            <Route path="inventory"     element={<ProtectedRoute allowedRoles={['admin','lab_technician']}><InventoryPage /></ProtectedRoute>} />
            <Route path="requests"      element={<ProtectedRoute allowedRoles={['admin','requester']}><RequestsPage /></ProtectedRoute>} />
            <Route path="lab-tests"     element={<ProtectedRoute allowedRoles={['admin','lab_technician']}><LabTestsPage /></ProtectedRoute>} />
            <Route path="reports"       element={<ProtectedRoute allowedRoles={['admin']}><ReportsPage /></ProtectedRoute>} />
            <Route path="users"         element={<ProtectedRoute allowedRoles={['admin']}><UsersPage /></ProtectedRoute>} />
            <Route path="activity-logs" element={<ProtectedRoute allowedRoles={['admin']}><ActivityLogsPage /></ProtectedRoute>} />
            <Route path="profile"       element={<ProfilePage />} />
            <Route path="*"             element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
