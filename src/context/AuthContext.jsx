import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { mockUsers } from '../data/mockUsers'
import {
  clearSession,
  getSession,
  getUsers,
  saveUsers,
  setSession,
} from '../utils/storage'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isAuthReady, setIsAuthReady] = useState(false)

  useEffect(() => {
    const users = getUsers()
    const hasStoredUsers = users.length > 0
    const sourceUsers = hasStoredUsers ? users : mockUsers

    if (!hasStoredUsers) {
      saveUsers(mockUsers)
    }

    const session = getSession()

    if (session?.userId) {
      const existingUser = sourceUsers.find((item) => item.id === session.userId)
      setUser(existingUser || null)
    }

    setIsAuthReady(true)
  }, [])

  const signup = ({ name, email, password }) => {
    const users = getUsers()
    const normalizedEmail = email.trim().toLowerCase()

    if (users.some((existingUser) => existingUser.email === normalizedEmail)) {
      return {
        ok: false,
        message: 'An account with this email already exists.',
      }
    }

    const newUser = {
      id: `user_${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      password,
      createdAt: new Date().toISOString(),
    }

    const nextUsers = [newUser, ...users]
    saveUsers(nextUsers)
    setSession(newUser.id)
    setUser(newUser)

    return {
      ok: true,
      message: 'Account created successfully.',
      user: newUser,
    }
  }

  const login = ({ email, password }) => {
    const users = getUsers()
    const normalizedEmail = email.trim().toLowerCase()

    const existingUser = users.find(
      (item) => item.email === normalizedEmail && item.password === password,
    )

    if (!existingUser) {
      return {
        ok: false,
        message: 'Invalid email or password.',
      }
    }

    setSession(existingUser.id)
    setUser(existingUser)

    return {
      ok: true,
      message: 'Logged in successfully.',
      user: existingUser,
    }
  }

  const logout = () => {
    clearSession()
    setUser(null)
  }

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isAuthReady,
      signup,
      login,
      logout,
    }),
    [isAuthReady, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}
