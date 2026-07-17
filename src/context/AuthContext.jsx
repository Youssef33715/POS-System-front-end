import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

const MOCK_USER = {
  id: 'u1',
  name: 'Admin',
  role: 'مدير النظام',
  roleEn: 'System Admin',
  avatar: null,
  email: 'admin@coffeehouse.com',
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = sessionStorage.getItem('boda_user')
    return saved ? JSON.parse(saved) : null
  })
  const [loading, setLoading] = useState(false)

  const login = async (email, password) => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 900))
    setLoading(false)
    if (!email || !password) throw new Error('invalid')
    setUser(MOCK_USER)
    sessionStorage.setItem('boda_user', JSON.stringify(MOCK_USER))
    return MOCK_USER
  }

  const logout = () => {
    setUser(null)
    sessionStorage.removeItem('boda_user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
