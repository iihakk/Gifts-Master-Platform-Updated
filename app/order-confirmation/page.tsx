"use client"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ProtectedRoute } from "@/components/protected-route"
import Link from "next/link"

export default function OrderConfirmationPage() {
  const { user, signOut } = useAuth()
  const router = useRouter()

  const handleSignOut = () => {
    signOut()
    router.push("/")
  }

  const orderId = Math.random().toString(36).substr(2, 9).toUpperCase()

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
        {/* Header */}
        <div className="border-b border-border bg-white/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Gifts Master</h1>
              <p className="text-sm text-muted-foreground">Order Confirmed</p>
            </div>
            <Button
              variant="outline"
              onClick={handleSignOut}
              className="hover:bg-destructive/10 hover:text-destructive bg-transparent"
            >
              Sign Out
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12 animate-in">
            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">✓</span>
            </div>
            <h2 className="text-4xl font-bold text-foreground mb-2">Order Confirmed!</h2>
            <p className="text-lg text-muted-foreground">Your anonymous gift has been successfully ordered</p>
          </div>

          {/* Order Details */}
          <Card className="p-8 border-0 bg-white/80 backdrop-blur-sm mb-8">
            <div className="space-y-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Order ID</p>
                <p className="text-2xl font-bold text-primary">{orderId}</p>
              </div>

              <div className="border-t border-border pt-6">
                <p className="text-sm text-muted-foreground mb-4">What Happens Next</p>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">1.</span>
                    <span className="text-foreground">We'll curate the perfect gift based on your preferences</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">2.</span>
                    <span className="text-foreground">The recipient will receive an email notification</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">3.</span>
                    <span className="text-foreground">Your identity will remain completely anonymous</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-bold">4.</span>
                    <span className="text-foreground">The gift will be delivered within 5-7 business days</span>
                  </li>
                </ul>
              </div>

              <div className="border-t border-border pt-6">
                <p className="text-sm text-muted-foreground mb-2">Confirmation Email</p>
                <p className="text-foreground">A confirmation email has been sent to your email address</p>
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Link href="/dashboard" className="flex-1">
              <Button className="w-full h-12 bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg">
                Back to Dashboard
              </Button>
            </Link>
            <Link href="/dashboard/search" className="flex-1">
              <Button variant="outline" className="w-full h-12 bg-transparent">
                Send Another Gift
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
