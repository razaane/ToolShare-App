
import { useState } from 'react'
import AuthContext from './AuthContext'
import authService from '../services/authService'

function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem('user'))
    } catch {
      sessionStorage.removeItem('user')
      sessionStorage.removeItem('token')
      return null
    }
  })

  const login = async (credentials) => {
    const data = await authService.login(credentials)

    sessionStorage.setItem('token', data.token)
    sessionStorage.setItem('user', JSON.stringify(data.user))

    setUser(data.user)

    return data.user
  }

  const logout = () => {
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
