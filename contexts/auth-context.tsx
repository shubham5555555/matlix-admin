"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { type User, AuthService } from "@/lib/auth"

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if user is already logged in
    const savedUser = AuthService.getUser()
    const token = AuthService.getAccessToken()

    if (savedUser && token) {
      setUser(savedUser)
    }

    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    try {
      const response = await AuthService.login({ email, password })

      if (response.status === 201) {
        AuthService.setTokens(response.data.accessToken, response.data.refreshToken)
        AuthService.setUser(response.data.user)
        setUser(response.data.user)
      } else {
        throw new Error(response.message || "Login failed")
      }
    } catch (error) {
      throw error
    }
  }

  const logout = () => {
    AuthService.clearTokens()
    setUser(null)
  }

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
