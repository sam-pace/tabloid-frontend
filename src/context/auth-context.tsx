/* eslint-disable react-hooks/exhaustive-deps */
"use client"

import React, { createContext, useContext, useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { jwtDecode } from "jwt-decode"
import { setCookie, parseCookies, destroyCookie } from "nookies"
import { env } from "@/env"
import { useToast } from "@/hooks/use-toast"

type AuthContextType = {
  isAuthenticated: boolean
  loading: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  accessToken: string | null
  userId: string | null
  userName: string | null
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider")
  }
  return context
}

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)
  const [accessToken, setAccessToken] = useState<string | null>(null)
  const [userId, setUserId] = useState<string | null>(null)
  const [userName, setUserName] = useState<string | null>(null)
  const router = useRouter()
  const { error } = useToast()
  const API_URL = env.NODE_ENV === "development" ? "https://staging.api.marche.com.br/users-v2/ssm-params" : "https://api.marche.com.br/users-v2/ssm-params"

  useEffect(() => {
    const checkSession = () => {
      const cookies = parseCookies()
      const token = cookies.token
      const exp = cookies.exp ? parseInt(cookies.exp, 10) : 0

      if (token && exp) {
        const now = Math.floor(Date.now() / 1000)
        if (now < exp) {
          setAccessToken(token)
          setUserId(jwtDecode<{ sub: string }>(token).sub)
          setIsAuthenticated(true)
        } else {
          logout()
        }
      }
      setLoading(false)
    }

    checkSession()
  }, [])

  const login = async (email: string, password: string) => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      if (!response.ok) throw new Error("Usuário ou senha inválidos")

      const { token, name } = await response.json()
      const decoded = jwtDecode<{ exp: number; sub: string }>(token)

      setCookie(null, "token", token, {
        maxAge: decoded.exp - Math.floor(Date.now() / 1000),
        path: "/",
        secure: true,
        httpOnly: false,
      })

      setCookie(null, "exp", decoded.exp.toString(), {
        maxAge: decoded.exp - Math.floor(Date.now() / 1000),
        path: "/",
        secure: true,
        httpOnly: false,
      })

      setCookie(null, "name", name, {
        path: "/",
        secure: false,
        httpOnly: false,
      })

      setAccessToken(token)
      setUserId(decoded.sub)
      setIsAuthenticated(true)

      router.push("/")
      return true
    } catch (err) {
      error(err instanceof Error ? err.message : "Erro interno")
      return false
    }
  }

  const logout = () => {
    destroyCookie(null, "token", { path: "/" })
    destroyCookie(null, "exp", { path: "/" })

    setAccessToken(null)
    setIsAuthenticated(false)
    setUserName(null)

    router.push("/login")
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, loading, login, logout, accessToken, userId, userName }}>
      {children}
    </AuthContext.Provider>
  )
}
