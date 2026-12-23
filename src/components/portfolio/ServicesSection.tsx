import { SERVICES } from "@/data/portfolio";

export function ServicesSection() {
  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-14 flex-wrap gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-primary mb-3">What I do</p>
            <h2 className="font-display text-4xl md:text-5xl max-w-xl">
              Four ways I help teams resolve issues fast.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-justify">
            From failed payment reconciliations to university portal complaints and engineering
            escalations—I investigate and follow through until solved.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-px bg-border rounded-3xl overflow-hidden border border-border">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="bg-background p-8 md:p-10 hover:bg-secondary/50 transition"
            >
              <service.icon className="w-7 h-7 text-primary mb-6" strokeWidth={1.5} />
              <h3 className="font-display text-2xl mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-justify">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
