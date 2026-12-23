import { MapPin } from "lucide-react";
import { CHANNELS, LAGOS_LOCATIONS } from "@/data/portfolio";

export function AvailabilitySection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-primary mb-3">Channels handled</p>
          <h2 className="font-display text-4xl mb-8">Where I show up for customers.</h2>
          <ul className="space-y-3">
            {CHANNELS.map((channel) => (
              <li key={channel.label} className="flex items-start gap-3">
                <channel.icon
                  className="w-5 h-5 text-primary mt-0.5 flex-shrink-0"
                  strokeWidth={2}
                />
                <span>{channel.label}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 p-6 rounded-2xl border border-border bg-secondary/30">
            <p className="text-xs uppercase tracking-[0.2em] text-primary mb-2">
              SOPs, escalations &amp; documentation
            </p>
            <p className="font-display text-2xl">Yes — completely comfortable.</p>
            <p className="text-muted-foreground text-sm mt-2 text-justify">
              I follow process, bridge frontline support and engineering, and keep documentation
              tight.
            </p>
          </div>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-primary mb-3">
            Onsite availability
          </p>
          <h2 className="font-display text-4xl mb-8">Lagos locations I can work from.</h2>
          <div className="grid grid-cols-2 gap-3">
            {LAGOS_LOCATIONS.map((loc) => (
              <div
                key={loc}
                className="flex items-center gap-3 p-4 rounded-xl border border-border bg-background hover:border-primary transition"
              >
                <MapPin className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.5} />
                <span className="font-medium">{loc}</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-6 text-justify">
            Also available fully remote for customer and IT support roles.
          </p>
        </div>
      </div>
    </section>
  );
}
