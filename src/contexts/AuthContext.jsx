import React, { createContext, useEffect, useState, useContext } from 'react'
import { jwtDecode } from 'jwt-decode' // ✅ changed to named import
import { authApi } from '../api/api.js'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      try {
        const payload = jwtDecode(token) // ✅ works with named import
        setUser({ ...payload })
        // optionally validate token by calling /auth/me
        authApi.me()
          .then(res => setUser(res.data))
          .catch(() => {
            localStorage.removeItem('token')
            setUser(null)
          })
      } catch {
        localStorage.removeItem('token')
        setUser(null)
      }
    }
  }, [])

  const login = async (credentials) => {
    const res = await authApi.login(credentials)
    const token = res.data.token
    localStorage.setItem('token', token)
    const payload = jwtDecode(token)
    setUser(payload)
    navigate('/')
  }

  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
    navigate('/login')
  }

  const register = async (payload) => {
    const res = await authApi.register(payload)
    // if backend returns token directly after registration:
    if (res.data.token) {
      localStorage.setItem('token', res.data.token)
      const payloadDecoded = jwtDecode(res.data.token)
      setUser(payloadDecoded)
      navigate('/')
    } else {
      navigate('/login')
    }
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, register, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
