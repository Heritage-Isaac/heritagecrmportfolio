import { EDUCATION_AND_CERTS, SKILLS } from "@/data/portfolio";

export function ToolkitSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-primary mb-3">Toolkit</p>
          <h2 className="font-display text-4xl mb-8">Skills I bring on day one.</h2>
          <div className="flex flex-wrap gap-2">
            {SKILLS.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-full border border-border bg-card text-sm hover:border-primary hover:text-primary transition"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-primary mb-3">
            Education &amp; Certifications
          </p>
          <h2 className="font-display text-4xl mb-8">Foundations.</h2>
          <div className="space-y-6">
            {EDUCATION_AND_CERTS.map((item) => (
              <div
                key={item.title}
                className={`border-l-2 ${item.primary ? "border-primary" : "border-border"} pl-5`}
              >
                <p className="font-display text-xl">{item.title}</p>
                <p className="text-muted-foreground text-sm mt-1">{item.meta}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
