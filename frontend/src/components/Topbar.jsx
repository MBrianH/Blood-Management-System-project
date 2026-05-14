import { Menu, User, LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Topbar({ onToggle, onLogout, sidebarOpen }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  return (
    <div className={sidebarOpen ? 'topbar' : 'topbar full'}>
      <button className="btn btn-gray" onClick={onToggle}><Menu size={18} /></button>
      <div className="tools">
        <button className="btn btn-gray" onClick={() => navigate('/profile')}><User size={16} /> Profile</button>
        <button className="btn btn-red" onClick={onLogout}><LogOut size={16} /> Logout</button>
      </div>
    </div>
  )
}
