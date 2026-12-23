import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";

type ExperienceSectionProps = {
  resumeUrl: string;
};

export function ExperienceSection({ resumeUrl }: ExperienceSectionProps) {
  return (
    <section id="experience" className="py-24 px-6 bg-secondary/30 border-y border-border">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm uppercase tracking-[0.25em] text-primary mb-3">Experience</p>
        <h2 className="font-display text-4xl md:text-5xl mb-14">
          A track record of resolving real problems.
        </h2>
        <div className="space-y-px bg-border rounded-2xl overflow-hidden border border-border">
          {EXPERIENCE.map((item) => (
            <article
              key={`${item.company}-${item.role}`}
              className="bg-background p-8 md:p-10 grid md:grid-cols-12 gap-6"
            >
              <div className="md:col-span-4">
                <p className="font-display text-xl text-primary">{item.company}</p>
                <p className="text-sm text-muted-foreground mt-1">{item.location}</p>
                <p className="text-xs uppercase tracking-wider text-muted-foreground mt-3">
                  {item.period}
                </p>
              </div>
              <div className="md:col-span-8">
                <h3 className="font-display text-2xl mb-4">{item.role}</h3>
                <ul className="space-y-2.5">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-muted-foreground leading-relaxed">
                      <span className="text-primary mt-2 flex-shrink-0">—</span>
                      <span className="text-justify">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <a
            href={resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:gap-2.5 transition-all"
          >
            View Resume <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
