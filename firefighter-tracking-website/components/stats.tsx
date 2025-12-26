export function Stats() {
  const stats = [
    {
      value: "95%+",
      label: "Location Accuracy",
      description: "Even in GPS-denied environments",
    },
    {
      value: "<2s",
      label: "Alert Response Time",
      description: "Instant emergency detection",
    },
    {
      value: "24/7",
      label: "Continuous Monitoring",
      description: "Real-time vital tracking",
    },
    {
      value: "0",
      label: "Infrastructure Needed",
      description: "Works without Wi-Fi or GPS",
    },
  ]

  return (
    <section className="py-20 px-4 bg-muted/50">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-sm font-semibold mb-1">{stat.label}</div>
              <div className="text-xs text-muted-foreground">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
