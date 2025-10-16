"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

export default function SignUpPage() {
  const router = useRouter()
  const { signUp } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [userType, setUserType] = useState<"giver" | "receiver">("giver")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      await signUp(email, password, name, userType)
      router.push(userType === "giver" ? "/dashboard" : "/preferences")
    } catch (err) {
      setError("Failed to create account")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-in">
        <Card className="border-0 shadow-xl backdrop-blur-sm bg-white/95">
          <div className="p-8">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Create Account</h1>
              <p className="text-muted-foreground">Join Gifts Master today</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name Input */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Full Name</label>
                <Input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="h-11 bg-secondary/50 border-border focus:border-primary transition-colors"
                />
              </div>

              {/* Email Input */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Email</label>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11 bg-secondary/50 border-border focus:border-primary transition-colors"
                />
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Password</label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-11 bg-secondary/50 border-border focus:border-primary transition-colors"
                />
              </div>

              {/* User Type Selection */}
              <div className="space-y-3 pt-2">
                <label className="text-sm font-medium text-foreground">I am a</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setUserType("giver")}
                    className={`p-3 rounded-lg border-2 transition-all duration-300 ${
                      userType === "giver"
                        ? "border-primary bg-primary/10 text-primary font-medium"
                        : "border-border bg-secondary/30 text-foreground hover:border-primary/50"
                    }`}
                  >
                    Gift Giver
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserType("receiver")}
                    className={`p-3 rounded-lg border-2 transition-all duration-300 ${
                      userType === "receiver"
                        ? "border-accent bg-accent/10 text-accent font-medium"
                        : "border-border bg-secondary/30 text-foreground hover:border-accent/50"
                    }`}
                  >
                    Gift Receiver
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && <div className="p-3 bg-destructive/10 text-destructive rounded-lg text-sm">{error}</div>}

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 bg-gradient-to-r from-primary to-accent hover:shadow-lg transition-all duration-300 text-white font-medium mt-6"
              >
                {isLoading ? "Creating Account..." : "Create Account"}
              </Button>
            </form>

            {/* Sign In Link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/sign-in" className="text-primary hover:text-primary/80 font-medium transition-colors">
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
