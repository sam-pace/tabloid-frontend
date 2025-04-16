import React from "react"
import ErrorBoundary from "@/components/error/error-boundary"
import "./globals.css"
import type { Metadata } from "next"
import { AuthProvider } from "@/context/auth-context"
import { Toaster } from "@/components/ui/sonner"
import { ThemeProvider } from "next-themes"

export const metadata: Metadata = {
  title: "tabloid",
  description: "Tabloid automation client",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <html lang="en" suppressHydrationWarning>
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
          <body>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            {children}
        </ThemeProvider>
            </body>
        </html>
      </AuthProvider>
      <Toaster/>
    </ErrorBoundary>
  )
}
