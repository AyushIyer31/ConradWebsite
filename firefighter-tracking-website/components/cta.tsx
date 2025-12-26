import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <Card className="p-12 bg-primary text-primary-foreground text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Ready to protect your team?</h2>
          <p className="text-lg mb-8 opacity-90 text-balance max-w-2xl mx-auto">
            Join fire departments worldwide who are reducing risk and saving lives with Sentinal Nano. Schedule a demo
            today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-base gap-2">
              Request Demo
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base border-primary-foreground/20 hover:bg-primary-foreground/10 text-primary-foreground bg-transparent"
            >
              Contact Sales
            </Button>
          </div>
        </Card>
      </div>
    </section>
  )
}
