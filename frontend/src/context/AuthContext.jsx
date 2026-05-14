import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

const recordActivity = (userEmail, action, description) => {
  fetch('/api/activity-logs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userEmail, action, description })
  }).catch(() => {})
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('rbts_session')
    if (!saved) return null
    try {
      return JSON.parse(saved)
    } catch {
      localStorage.removeItem('rbts_session')
      localStorage.removeItem('rbts_token')
      return null
    }
  })

  const login = (userData) => {
    localStorage.setItem('rbts_session', JSON.stringify(userData))
    setUser(userData)
    recordActivity(userData.email, 'LOGIN', `User ${userData.name} (${userData.role}) logged in`)
  }

  const logout = () => {
    const current = user
    localStorage.removeItem('rbts_session')
    localStorage.removeItem('rbts_token')
    setUser(null)
    if (current) {
      recordActivity(current.email, 'LOGOUT', `User ${current.name} (${current.role}) logged out`)
    }
  }

  const getToken = () => localStorage.getItem('rbts_token')

  return (
    <AuthContext.Provider value={{ user, login, logout, getToken }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
