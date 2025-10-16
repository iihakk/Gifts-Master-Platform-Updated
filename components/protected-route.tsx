"use client"

import type React from "react"

import { useAuth } from "@/contexts/auth-context"

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isLoading } = useAuth()

  // DEMO MODE: Show loading state briefly, then always show content
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading demo...</p>
        </div>
      </div>
    )
  }

  // Always render children in demo mode
  return <>{children}</>
}
