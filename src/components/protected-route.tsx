"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import React from "react"

// Definição dinâmica do ProtectedRoute
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace("/login")
    }
  }, [isAuthenticated, loading, router])

  if (loading) return <p>Carregando...</p>

  return isAuthenticated ? <>{children}</> : null
}

// Exportação com next/dynamic
const DynamicProtectedRoute = React.memo(ProtectedRoute)
export default DynamicProtectedRoute
