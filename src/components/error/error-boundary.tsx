"use client"

import React, { ReactNode, useState, useEffect } from "react"
import { ErrorPage } from "./error-page"

interface ErrorBoundaryProps {
  children: ReactNode;
}

export function ErrorBoundary({ children }: ErrorBoundaryProps) {
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      setHasError(true)
      console.error(event.error)
    }

    window.addEventListener("error", handleError)

    return () => {
      window.removeEventListener("error", handleError)
    }
  }, [])

  if (hasError) {
    return (
     <ErrorPage onRetry={() => setHasError(false)} />
    )
  }

  return <>{children}</>
}

export default ErrorBoundary
