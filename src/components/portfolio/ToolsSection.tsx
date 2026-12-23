import { TOOLS } from "@/data/portfolio";

export function ToolsSection() {
  return (
    <section className="py-24 px-6 bg-secondary/30 border-y border-border">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm uppercase tracking-[0.25em] text-primary mb-3">Tools</p>
        <h2 className="font-display text-4xl md:text-5xl mb-14">Platforms I work with.</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {TOOLS.map((tool) => (
            <div
              key={tool.name}
              className="bg-background border border-border rounded-2xl p-6 flex flex-col items-center text-center gap-4 hover:border-primary transition"
            >
              <div className="w-12 h-12 rounded-full bg-secondary/50 flex items-center justify-center">
                <tool.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
              </div>
              <p className="text-sm font-medium">{tool.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
