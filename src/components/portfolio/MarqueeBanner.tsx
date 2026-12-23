import { Fragment } from "react";
import { PROFILE } from "@/data/portfolio";

export function MarqueeBanner() {
  return (
    <section id="about" className="border-y border-border bg-secondary/40 py-6 overflow-hidden">
      <div className="flex gap-12 animate-[scroll_30s_linear_infinite] whitespace-nowrap font-display text-2xl italic text-muted-foreground">
        {Array.from({ length: 6 }).map((_, index) => (
          <span key={index} className="flex items-center gap-12">
            {PROFILE.marqueeRoles.map((role) => (
              <Fragment key={role}>
                {role} <span className="text-primary">✦</span>{" "}
              </Fragment>
            ))}
          </span>
        ))}
      </div>
    </section>
  );
}
