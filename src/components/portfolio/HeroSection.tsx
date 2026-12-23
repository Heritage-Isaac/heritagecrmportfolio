import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

type HeroSectionProps = {
  portraitUrl: string;
};

export function HeroSection({ portraitUrl }: HeroSectionProps) {
  return (
    <section id="top" className="pt-32 pb-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 items-end">
        <div className="md:col-span-7">
          <div className="flex items-center gap-3 mb-6">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
            </span>
            <p className="text-sm tracking-[0.15em] text-primary font-medium">
              {PROFILE.availabilityBadge}
            </p>
          </div>
          <h1 className="font-display text-[clamp(2.5rem,7vw,3.5rem)] leading-[1.05]">
            {PROFILE.heroHeadlineLine1}
            <br />
            <em className="italic text-primary">{PROFILE.heroHeadlineAccent}</em>{" "}
            {PROFILE.heroHeadlineTail}
            <br />
            {PROFILE.heroHeadlineLine3}
          </h1>
          <p className="mt-8 max-w-xl text-base text-muted-foreground leading-relaxed text-justify">
            {PROFILE.heroSummary}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition shadow-[var(--shadow-soft)]"
            >
              Start A Conversation <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#experience"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-sm font-medium hover:bg-secondary transition"
            >
              View Experience
            </a>
          </div>
        </div>
        <div className="md:col-span-4 md:col-start-9">
          <div className="relative max-w-[90%] mx-auto md:max-w-none md:mr-0 md:ml-auto">
            <div className="absolute -inset-4 bg-accent/30 rounded-[2rem] rotate-3" />
            <img
              src={portraitUrl}
              alt={`Portrait of ${PROFILE.fullName}`}
              className="relative rounded-[2rem] w-full object-cover object-top aspect-[4/5]"
            />
            <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-2xl px-5 py-4 shadow-[var(--shadow-soft)]">
              <p className="font-display text-2xl">{PROFILE.yearsLabel}</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                {PROFILE.yearsSublabel}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
