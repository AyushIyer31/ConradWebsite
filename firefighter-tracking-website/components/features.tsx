import { Card } from "@/components/ui/card"
import { MapPin, Heart, Waves, Bone as Drone, AlertTriangle, Map } from "lucide-react"

export function Features() {
  const features = [
    {
      icon: MapPin,
      title: "Real-Time Indoor Tracking",
      description:
        "Precise location tracking in GPS-denied environments using advanced sensor fusion and fixed reference points.",
    },
    {
      icon: Heart,
      title: "Vital Signs Monitoring",
      description:
        "Continuous monitoring of motion status, heart rate, and other critical vitals embedded in firefighter gear.",
    },
    {
      icon: AlertTriangle,
      title: "Emergency Detection",
      description: "Automatic alerts when lack of movement, distress signals, or dangerous vitals are detected.",
    },
    {
      icon: Drone,
      title: "Drone-Assisted Correction",
      description: "Single drone provides position corrections and maintains accuracy throughout the operation.",
    },
    {
      icon: Waves,
      title: "Sensor Fusion Technology",
      description:
        "Intelligent software combines wearable sensors, fixed points, and map constraints for accurate positioning.",
    },
    {
      icon: Map,
      title: "Confidence Scoring",
      description: "Every location estimate includes a confidence level so commanders can make informed decisions.",
    },
  ]

  return (
    <section id="features" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Complete situational awareness when it matters most
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Every feature designed to keep firefighters safe and commanders informed in the most dangerous environments.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
