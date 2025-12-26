import { Button } from "@/components/ui/button"
import { ArrowRight, Shield } from "lucide-react"

export function Hero() {
  return (
    <section className="pt-32 pb-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center gap-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
            <Shield className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">GPS-Free Indoor Tracking</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight max-w-4xl text-balance">
            {"Protect every firefighter, "}
            <span className="text-primary">{"every second"}</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl text-balance leading-relaxed">
            Revolutionary indoor tracking system that works when GPS fails. Real-time location, vital monitoring, and
            instant emergency alerts for hazardous operations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Button size="lg" className="text-base gap-2">
              Request a Demo
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="text-base bg-transparent">
              Watch Video
            </Button>
          </div>

          <div className="mt-12 w-full max-w-4xl aspect-video rounded-lg border border-border bg-card overflow-hidden">
            <img
              src="/firefighter-command-center-with-digital-tracking-d.jpg"
              alt="Sentinal Nano Command Dashboard"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
