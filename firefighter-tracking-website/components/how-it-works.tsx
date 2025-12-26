import { Card } from "@/components/ui/card"

export function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Wearable Sensors",
      description:
        "Firefighters wear sensors embedded in their gear that continuously track movement, location, and vital signs.",
    },
    {
      number: "02",
      title: "Fixed Reference Points",
      description:
        "Strategic reference points are placed at entry points to calibrate and maintain positional accuracy.",
    },
    {
      number: "03",
      title: "Drone Assistance",
      description: "A single drone provides aerial perspective and position corrections to enhance tracking precision.",
    },
    {
      number: "04",
      title: "Intelligent Fusion",
      description:
        "Advanced software combines all data sources with map constraints to produce accurate, confident position estimates.",
    },
  ]

  return (
    <section id="how-it-works" className="py-20 px-4 bg-muted/50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">How Sentinal Nano works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Four integrated components working together to create the most reliable indoor tracking system.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="p-8 relative overflow-hidden">
              <div className="absolute top-4 right-4 text-6xl font-bold text-muted/10">{step.number}</div>
              <div className="relative">
                <div className="text-sm font-semibold text-primary mb-2">STEP {step.number}</div>
                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
