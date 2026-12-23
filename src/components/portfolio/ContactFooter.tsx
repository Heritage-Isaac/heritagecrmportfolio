import { Mail, Phone } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function ContactFooter() {
  return (
    <>
      <section id="contact" className="py-24 px-6 bg-secondary/30 border-t border-border">
        <div className="max-w-5xl mx-auto bg-primary text-primary-foreground rounded-[2.5rem] p-10 md:p-16 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-accent/30 blur-3xl" />
          <div className="relative">
            <p className="text-sm uppercase tracking-[0.25em] opacity-70 mb-4">
              Let&apos;s work together
            </p>
            <h2 className="font-display text-5xl md:text-6xl leading-[1] max-w-2xl">
              Got a customer
              <br />
              problem? <em className="italic opacity-80">Let&apos;s solve it.</em>
            </h2>
            <div className="mt-12 grid sm:grid-cols-2 gap-6">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-start gap-3 hover:opacity-80 transition"
              >
                <Mail className="w-5 h-5 mt-1 flex-shrink-0" strokeWidth={1.5} />
                <div>
                  <p className="text-xs uppercase tracking-wider opacity-60">Email</p>
                  <p className="text-sm break-all">{PROFILE.email}</p>
                </div>
              </a>
              <a
                href={PROFILE.phoneHref}
                className="flex items-start gap-3 hover:opacity-80 transition"
              >
                <Phone className="w-5 h-5 mt-1 flex-shrink-0" strokeWidth={1.5} />
                <div>
                  <p className="text-xs uppercase tracking-wider opacity-60">Phone</p>
                  <p className="text-sm">{PROFILE.phoneDisplay}</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-6 pb-10 pt-8 text-center text-sm text-muted-foreground">
        <p>
          © {new Date().getFullYear()} {PROFILE.fullName}. Crafted with care in Nigeria.
        </p>
        <p className="mt-2">
          Designed and built by{" "}
          <a
            href={PROFILE.portfolioUrl}
            target="_blank"
            rel="noreferrer"
            className="text-primary hover:underline"
          >
            {PROFILE.fullName}
          </a>
        </p>
      </footer>
    </>
  );
}
