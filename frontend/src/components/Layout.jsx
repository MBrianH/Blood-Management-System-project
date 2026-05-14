import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useState } from 'react'
import Sidebar from './Sidebar.jsx'
import Topbar from './Topbar.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Layout() {
  const [open, setOpen] = useState(true)
  const navigate = useNavigate()
  const location = useLocation()
  const { logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="layout">
      <div className={open ? 'sidebar' : 'sidebar closed'}>
        <Sidebar active={location.pathname} onClose={() => setOpen(false)} />
      </div>
      <div className={open ? 'main-content' : 'main-content full'}>
        <Topbar onToggle={() => setOpen(!open)} onLogout={handleLogout} sidebarOpen={open} />
        <Outlet />
      </div>
    </div>
  )
}
