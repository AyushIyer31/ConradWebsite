import { Card } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

export function Technology() {
  const capabilities = [
    "No GPS or Wi-Fi required",
    "Works in smoke-filled environments",
    "Penetrates concrete and steel",
    "Battery life optimized for extended operations",
    "Military-grade encryption",
    "Real-time data synchronization",
    "Scalable to unlimited firefighters",
    "Integration with existing command systems",
  ]

  return (
    <section id="technology" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Built for the harshest conditions</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Sentinal Nano is engineered to perform when traditional systems fail. Our technology has been tested in
              the most challenging environments to ensure reliability when lives are on the line.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {capabilities.map((capability, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm">{capability}</span>
                </div>
              ))}
            </div>
          </div>

          <Card className="p-8 bg-card">
            <div className="aspect-square rounded-lg border border-border overflow-hidden">
              <img
                src="/advanced-wearable-sensor-technology-firefighter-eq.jpg"
                alt="Sentinal Nano Wearable Technology"
                className="w-full h-full object-cover"
              />
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
