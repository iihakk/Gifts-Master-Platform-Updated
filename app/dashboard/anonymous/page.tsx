"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ProtectedRoute } from "@/components/protected-route"
import Link from "next/link"

export default function AnonymousGiftPage() {
  const { signOut } = useAuth()
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    recipientName: "",
    recipientEmail: "",
    giftMessage: "",
    giftCategory: "Technology",
    budget: "50",
  })

  const handleNext = () => {
    if (step === 1 && formData.recipientName && formData.recipientEmail) {
      setStep(2)
    } else if (step === 2 && formData.giftCategory && formData.budget) {
      // Save to session and go to checkout
      sessionStorage.setItem("anonymousGift", JSON.stringify(formData))
      router.push("/checkout")
    }
  }

  const handleSignOut = () => {
    signOut()
    router.push("/")
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
        {/* Header */}
        <div className="border-b border-border bg-white/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Gifts Master</h1>
              <p className="text-sm text-muted-foreground">Anonymous Gift</p>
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
          {/* Header Section */}
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-2">Send an Anonymous Gift</h2>
            <p className="text-lg text-muted-foreground">Surprise someone special without revealing your identity</p>
          </div>

          {/* Progress Indicator */}
          <div className="mb-8 flex gap-4">
            <div
              className={`flex-1 h-2 rounded-full transition-all duration-300 ${
                step >= 1 ? "bg-gradient-to-r from-primary to-accent" : "bg-border"
              }`}
            ></div>
            <div
              className={`flex-1 h-2 rounded-full transition-all duration-300 ${
                step >= 2 ? "bg-gradient-to-r from-primary to-accent" : "bg-border"
              }`}
            ></div>
          </div>

          {/* Step 1: Recipient Details */}
          {step === 1 && (
            <Card className="p-8 border-0 bg-white/80 backdrop-blur-sm animate-in">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Recipient Details</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Recipient Name</label>
                  <Input
                    type="text"
                    placeholder="Who are you sending this to?"
                    value={formData.recipientName}
                    onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
                    className="h-11 bg-secondary/50 border-border"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Recipient Email</label>
                  <Input
                    type="email"
                    placeholder="their@email.com"
                    value={formData.recipientEmail}
                    onChange={(e) => setFormData({ ...formData, recipientEmail: e.target.value })}
                    className="h-11 bg-secondary/50 border-border"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Gift Message (Optional)</label>
                  <textarea
                    placeholder="Add a personal message..."
                    value={formData.giftMessage}
                    onChange={(e) => setFormData({ ...formData, giftMessage: e.target.value })}
                    className="w-full p-3 rounded-lg border border-border bg-secondary/50 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                    rows={4}
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <Link href="/dashboard" className="flex-1">
                    <Button type="button" variant="outline" className="w-full h-11 bg-transparent">
                      Cancel
                    </Button>
                  </Link>
                  <Button
                    onClick={handleNext}
                    disabled={!formData.recipientName || !formData.recipientEmail}
                    className="flex-1 h-11 bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg disabled:opacity-50"
                  >
                    Next
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Step 2: Gift Selection */}
          {step === 2 && (
            <Card className="p-8 border-0 bg-white/80 backdrop-blur-sm animate-in">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Choose Gift Details</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Gift Category</label>
                  <select
                    value={formData.giftCategory}
                    onChange={(e) => setFormData({ ...formData, giftCategory: e.target.value })}
                    className="w-full h-11 px-3 rounded-lg border border-border bg-secondary/50 text-foreground"
                  >
                    <option value="Technology">Technology</option>
                    <option value="Home">Home</option>
                    <option value="Fitness">Fitness</option>
                    <option value="Books">Books</option>
                    <option value="Travel">Travel</option>
                    <option value="Cooking">Cooking</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Sports">Sports</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Budget</label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full h-11 px-3 rounded-lg border border-border bg-secondary/50 text-foreground"
                  >
                    <option value="25">Under $25</option>
                    <option value="50">$25 - $75</option>
                    <option value="100">$75 - $150</option>
                    <option value="200">$150+</option>
                  </select>
                </div>

                {/* Summary */}
                <Card className="p-4 bg-primary/5 border-0 rounded-lg mt-6">
                  <p className="text-sm text-muted-foreground mb-2">Summary</p>
                  <div className="space-y-1">
                    <p className="text-foreground">
                      <span className="font-medium">To:</span> {formData.recipientName}
                    </p>
                    <p className="text-foreground">
                      <span className="font-medium">Category:</span> {formData.giftCategory}
                    </p>
                    <p className="text-foreground">
                      <span className="font-medium">Budget:</span> ${formData.budget}
                    </p>
                  </div>
                </Card>

                <div className="flex gap-4 pt-4">
                  <Button onClick={() => setStep(1)} variant="outline" className="flex-1 h-11 bg-transparent">
                    Back
                  </Button>
                  <Button
                    onClick={handleNext}
                    className="flex-1 h-11 bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg"
                  >
                    Proceed to Checkout
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </ProtectedRoute>
  )
}
