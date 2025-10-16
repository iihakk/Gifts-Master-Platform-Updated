"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ProtectedRoute } from "@/components/protected-route"

interface GiftOrder {
  recipientName: string
  recipientEmail: string
  giftMessage: string
  giftCategory: string
  budget: string
}

export default function CheckoutPage() {
  const { user, signOut } = useAuth()
  const router = useRouter()
  const [giftOrder, setGiftOrder] = useState<GiftOrder | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [formData, setFormData] = useState({
    cardName: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  })

  useEffect(() => {
    const stored = sessionStorage.getItem("anonymousGift")
    if (stored) {
      setGiftOrder(JSON.parse(stored))
    } else {
      router.push("/dashboard")
    }
  }, [router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false)
      sessionStorage.removeItem("anonymousGift")
      router.push("/order-confirmation")
    }, 2000)
  }

  const handleSignOut = () => {
    signOut()
    router.push("/")
  }

  if (!giftOrder) {
    return null
  }

  const budgetAmount = Number.parseFloat(giftOrder.budget)

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        {/* Header */}
        <div className="border-b border-border bg-white/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Gifts Master</h1>
              <p className="text-sm text-muted-foreground">Checkout</p>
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-4xl font-bold text-foreground mb-12">Order Summary & Payment</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Order Summary */}
            <div className="md:col-span-2 space-y-6">
              {/* Gift Details */}
              <Card className="p-8 border-0 bg-white/80 backdrop-blur-sm">
                <h3 className="text-2xl font-semibold text-foreground mb-6">Gift Details</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <span className="text-foreground">Recipient</span>
                    <span className="font-medium text-foreground">{giftOrder.recipientName}</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <span className="text-foreground">Category</span>
                    <span className="font-medium text-foreground">{giftOrder.giftCategory}</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <span className="text-foreground">Delivery</span>
                    <span className="font-medium text-foreground">Anonymous</span>
                  </div>
                  {giftOrder.giftMessage && (
                    <div className="pt-4">
                      <p className="text-sm text-muted-foreground mb-2">Message</p>
                      <p className="text-foreground italic">"{giftOrder.giftMessage}"</p>
                    </div>
                  )}
                </div>
              </Card>

              {/* Payment Form */}
              <Card className="p-8 border-0 bg-white/80 backdrop-blur-sm">
                <h3 className="text-2xl font-semibold text-foreground mb-6">Payment Information</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Cardholder Name</label>
                    <Input
                      type="text"
                      placeholder="John Doe"
                      value={formData.cardName}
                      onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
                      required
                      className="h-11 bg-secondary/50 border-border"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Card Number</label>
                    <Input
                      type="text"
                      placeholder="4532 1234 5678 9010"
                      value={formData.cardNumber}
                      onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                      required
                      className="h-11 bg-secondary/50 border-border"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Expiry Date</label>
                      <Input
                        type="text"
                        placeholder="MM/YY"
                        value={formData.expiryDate}
                        onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                        required
                        className="h-11 bg-secondary/50 border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">CVV</label>
                      <Input
                        type="text"
                        placeholder="123"
                        value={formData.cvv}
                        onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                        required
                        className="h-11 bg-secondary/50 border-border"
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full h-12 bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg disabled:opacity-50 mt-6"
                  >
                    {isProcessing ? "Processing Payment..." : "Complete Purchase"}
                  </Button>
                </form>
              </Card>
            </div>

            {/* Order Total */}
            <div>
              <Card className="p-8 border-0 bg-white/80 backdrop-blur-sm sticky top-24">
                <h3 className="text-xl font-semibold text-foreground mb-6">Order Total</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <span className="text-foreground">Gift Budget</span>
                    <span className="font-medium text-foreground">${budgetAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <span className="text-foreground">Processing Fee</span>
                    <span className="font-medium text-foreground">$2.99</span>
                  </div>
                  <div className="flex justify-between items-center pt-4">
                    <span className="text-lg font-semibold text-foreground">Total</span>
                    <span className="text-2xl font-bold text-primary">${(budgetAmount + 2.99).toFixed(2)}</span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-primary/5 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-2">Security</p>
                  <p className="text-sm text-foreground">Your payment is secure and encrypted</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
