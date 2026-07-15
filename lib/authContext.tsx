'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type UserRole = 'admin' | 'customer'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
}

interface AuthContextType {
  user: User | null
  isLoaded: boolean
  login: (email: string, password: string) => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser')
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (error) {
        console.error('Failed to load user:', error)
      }
    }
    setIsLoaded(true)
  }, [])

  const login = (email: string, password: string): boolean => {
    // Demo credentials
    const validUsers: Record<string, { password: string; name: string; role: UserRole }> = {
      'admin@shop.com': {
        password: 'admin123',
        name: 'Admin User',
        role: 'admin',
      },
      'customer@shop.com': {
        password: 'cust123',
        name: 'John Customer',
        role: 'customer',
      },
    }

    const userCredentials = validUsers[email]
    if (userCredentials && userCredentials.password === password) {
      const newUser: User = {
        id: email.split('@')[0],
        email,
        name: userCredentials.name,
        role: userCredentials.role,
      }
      setUser(newUser)
      localStorage.setItem('currentUser', JSON.stringify(newUser))
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('currentUser')
  }

  return (
    <AuthContext.Provider value={{ user, isLoaded, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
