"use client"

import { Sparkles, Users, Zap, Lock } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Recommendations",
    description: "Our intelligent assistant suggests perfect gifts based on preferences, budget, and occasion.",
  },
  {
    icon: Users,
    title: "Dual Profiles",
    description: "Givers find the perfect gift. Receivers share their wishes. Everyone wins.",
  },
  {
    icon: Zap,
    title: "Auto-Gifting",
    description: "Too stressed to choose? Let our AI handle it. Set budget and occasion, we do the rest.",
  },
  {
    icon: Lock,
    title: "Anonymous Gifting",
    description: "Give anonymously and let the gift speak for itself. No pressure, pure appreciation.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4 animate-in fade-in duration-700">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Everything you need</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Thoughtfully designed features to make gift-giving joyful and stress-free
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-background border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-lg hover:shadow-primary/10 animate-in fade-in slide-in-from-bottom-4 duration-700"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-4 inline-block p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                  <Icon className="text-primary" size={28} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
