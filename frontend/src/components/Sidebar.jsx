import { Home, Users, Droplet, ClipboardList, Beaker, BarChart3, UserCircle2, Activity } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const allItems = [
  { label: 'Dashboard',          path: '/',               icon: Home,          roles: ['admin', 'lab_technician', 'donor', 'requester'] },
  { label: 'Donor Registration', path: '/donors',         icon: Users,         roles: ['admin', 'donor'] },
  { label: 'Blood Inventory',    path: '/inventory',      icon: Droplet,       roles: ['admin', 'lab_technician'] },
  { label: 'Blood Requests',     path: '/requests',       icon: ClipboardList, roles: ['admin', 'requester'] },
  { label: 'Lab Tests',          path: '/lab-tests',      icon: Beaker,        roles: ['admin', 'lab_technician'] },
  { label: 'Reports',            path: '/reports',        icon: BarChart3,     roles: ['admin'] },
  { label: 'User Management',    path: '/users',          icon: UserCircle2,   roles: ['admin'] },
  { label: 'Activity Logs',      path: '/activity-logs',  icon: Activity,      roles: ['admin'] },
]

export default function Sidebar({ active, onClose }) {
  const { user } = useAuth()
  const items = allItems.filter((item) => !user || item.roles.includes(user.role))

  return (
    <div className="sidebar-inner">
      <div className="brand">
        <div className="brand-circle">♥</div>
        RBTS
      </div>

      <ul className="nav-list">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
              >
                <Icon size={18} />
                {item.label}
              </NavLink>
            </li>
          )
        })}
      </ul>

      {user && (
        <div style={{ padding: '12px', background: '#FEF2F2', borderRadius: '10px', borderTop: '1px solid #FECACA', marginTop: 'auto' }}>
          <div style={{ fontWeight: 600, color: '#1F2937', fontSize: '0.9rem' }}>{user.name}</div>
          <div style={{ fontSize: '0.75rem', color: '#C62828', textTransform: 'capitalize', marginTop: '2px' }}>{user.role.replace('_', ' ')}</div>
        </div>
      )}
    </div>
  )
}
