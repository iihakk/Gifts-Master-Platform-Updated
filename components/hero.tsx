"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight text-balance">
              Gift-giving made <span className="text-primary">thoughtful</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Stop overthinking. Let our AI assistant guide you to the perfect gift. Your recipients tell us what they
              want, and we help you deliver joy.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/dashboard"
              className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2 group"
            >
              Try Demo
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/dashboard/search"
              className="px-8 py-4 rounded-full border-2 border-primary text-primary font-semibold hover:bg-primary/10 transition-all duration-300"
            >
              Find a Gift
            </Link>
          </div>
        </div>

        <div className="relative h-96 md:h-full animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-3xl animate-pulse" />
          <div className="relative bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl border border-primary/20 p-8 flex items-center justify-center h-full">
            <div className="text-center space-y-4">
              <div className="text-6xl">🎁</div>
              <p className="text-muted-foreground">Thoughtful gifts, zero stress</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
