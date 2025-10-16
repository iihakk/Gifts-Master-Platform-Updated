"use client"

export function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Create Your Profile",
      description: "Sign up as a giver or receiver. Tell us about yourself.",
    },
    {
      number: "02",
      title: "Share Preferences",
      description: "Receivers add interests and wishlists. Givers set their budget.",
    },
    {
      number: "03",
      title: "Get Recommendations",
      description: "Our AI suggests thoughtful gifts tailored to the occasion.",
    },
    {
      number: "04",
      title: "Send with Joy",
      description: "Choose your gift, go anonymous if you like, and send it.",
    },
  ]

  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4 animate-in fade-in duration-700">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">How it works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Four simple steps to thoughtful gift-giving</p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative animate-in fade-in slide-in-from-bottom-4 duration-700"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
              )}

              <div className="relative z-10 space-y-4">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
