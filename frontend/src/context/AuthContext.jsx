import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  const signup = (email) => {
    setUser({ email, isAuthenticated: true, companyName: null, websiteUrl: null })
  }

  const setOnboardingData = (companyName, websiteUrl) => {
    setUser(prev => prev ? { ...prev, companyName, websiteUrl } : prev)
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, signup, setOnboardingData, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
