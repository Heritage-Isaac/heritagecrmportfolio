import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import heroImage from "@/assets/WhatsApp Image 2026-05-23 at 19.32.13.jpeg";
import photo2 from "@/assets/photo-2.jpg";
import photo3 from "@/assets/photo-3.jpg";
import galleryImage1 from "@/assets/WhatsApp Image 2026-05-23 at 19.32.14.jpeg";
import galleryImage2 from "@/assets/WhatsApp Image 2026-05-23 at 19.32.14 (1).jpeg";
import galleryImage3 from "@/assets/WhatsApp Image 2026-05-23 at 19.32.14 (2).jpeg";
import galleryImage4 from "@/assets/WhatsApp Image 2026-05-23 at 19.32.15.jpeg";
import galleryImage5 from "@/assets/WhatsApp Image 2026-05-23 at 19.34.27.jpeg";
import galleryVideo from "@/assets/WhatsApp Video 2026-05-23 at 19.32.15.mp4";
import resumePdf from "@/assets/Oluwafemi_Morerinayo_CV.pdf";
import { Mail, Phone, Linkedin, ArrowUpRight, Headphones, Calendar, Users, MessageCircle, Monitor, Globe, Video, Database, FileText, MessageSquare, MapPin, Check, Menu, X } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Morerinayo Oluwafemi — Customer Service, EA & Relationship Manager" },
      { name: "description", content: "Portfolio of Oluwafemi Moyinoluwa Morerinayo — customer service representative, executive & virtual assistant, and relationship manager based in Lagos, Nigeria." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500&family=Inter:wght@300;400;500;600&display=swap" },
    ],
  }),
});

const services = [
  { icon: Headphones, title: "Customer Service", desc: "Inbound & outbound support across phone, email and chat with measurable CSAT outcomes." },
  { icon: Users, title: "Relationship Management", desc: "Owning postpaid and partner accounts end-to-end, from onboarding to escalation resolution." },
  { icon: Calendar, title: "Executive & Virtual Assistance", desc: "Inbox triage, scheduling, account coordination and operational follow-through, remote-ready." },
  { icon: MessageCircle, title: "Client Communication", desc: "Clear, calm written and verbal communication that turns frustrated callers into loyal customers." },
];

const experience = [
  { role: "Relationship Account Manager — Postpaid Experience", co: "Airtel Networks Limited Nigeria", loc: "Victoria Island, Lagos", time: "Jan 2025 — Present",
    bullets: ["Manage a portfolio of 50+ postpaid accounts, serving as the point of contact for enquiries, escalations, and service delivery concerns.", "Achieved a 74% customer retention rate by proactively identifying at-risk accounts and implementing tailored engagement strategies.", "Reduced average complaint resolution time by 25% through improved coordination with internal technical and billing teams.", "Upsold premium postpaid packages to 20+ accounts monthly, contributing to a 12% increase in ARPU within the managed portfolio.", "Maintained 78% SLA compliance across all account interactions, consistently ranking among the top 3 RMs in the team.", "Processed and responded to 20+ customer and partner emails weekly, ensuring accurate documentation and timely resolution."] },
  { role: "Customer Service Representative", co: "Outcess Solutions", loc: "Ikeja, Lagos", time: "May 2023 — Dec 2024",
    bullets: ["Handled 40+ inbound and outbound customer interactions daily via phone, email, and live chat across multiple client campaigns.", "Achieved an average CSAT score of 81%, consistently surpassing the team benchmark of 70%.", "Maintained a first-call resolution (FCR) rate of 68%, reducing escalations and repeat contacts by 20%.", "Reduced average handling time (AHT) from 6.5 minutes to 4.8 minutes through improved call flow and product knowledge.", "Accurately escalated and tracked complex complaints, ensuring 100% follow-through on committed resolution timelines."] },
  { role: "Payments & Customer Service Associate", co: "O.A Spicy Eatery", loc: "Ado-Ekiti, Ekiti State", time: "Feb 2016 — Nov 2017",
    bullets: ["Delivered efficient front-of-house service while accurately processing customer orders and payments via POS.", "Resolved customer complaints promptly, contributing to a consistent customer satisfaction rating.", "Supported repeat patronage initiatives that grew returning customer visits by an estimated 15% over 12 months.", "Maintained a clean, organised service area in compliance with hygiene and service standards."] },
];

const skills = ["CRM Platforms", "Account Management", "Customer Retention", "Churn Reduction", "CSAT/NPS Tracking", "SLA Compliance", "Escalation Management", "Inbound & Outbound Calls", "Email & Chat Support", "Client Presentations", "Stakeholder Communication", "Problem Solving", "Active Listening", "Empathy", "Time Management", "Team Collaboration", "Attention to Detail", "Adaptability"];

const tools = [
  { icon: Monitor, name: "Microsoft Office Suite" },
  { icon: Globe, name: "Google Workspace" },
  { icon: MessageSquare, name: "Slack" },
  { icon: Video, name: "Zoom" },
  { icon: Database, name: "Salesforce / CRM" },
  { icon: FileText, name: "Notion" },
  { icon: Mail, name: "Email Platforms" },
  { icon: Calendar, name: "Scheduling Tools" },
];

const galleryMedia = [
  { type: "image", src: heroImage, alt: "Portrait of Oluwafemi Moyinoluwa Morerinayo" },
  { type: "image", src: photo2, alt: "Professional portrait of Oluwafemi Moyinoluwa Morerinayo" },
  { type: "image", src: photo3, alt: "Portrait of Oluwafemi Moyinoluwa Morerinayo in a relaxed setting" },
  { type: "image", src: galleryImage1, alt: "Additional portrait of Oluwafemi Moyinoluwa Morerinayo" },
  { type: "image", src: galleryImage2, alt: "Close-up portrait of Oluwafemi Moyinoluwa Morerinayo" },
  { type: "image", src: galleryImage3, alt: "Another portrait of Oluwafemi Moyinoluwa Morerinayo" },
  { type: "image", src: galleryImage4, alt: "Professional headshot of Oluwafemi Moyinoluwa Morerinayo" },
  { type: "image", src: galleryImage5, alt: "Lifestyle portrait of Oluwafemi Moyinoluwa Morerinayo" },
];

function Index() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/60">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#top" className="font-display text-lg tracking-tight">Morerinayo<span className="text-primary">.</span></a>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-foreground transition">About</a>
            <a href="#services" className="hover:text-foreground transition">Services</a>
            <a href="#experience" className="hover:text-foreground transition">Experience</a>
            <a href="#contact" className="hover:text-foreground transition">Contact</a>
            <a href={resumePdf} target="_blank" rel="noreferrer" className="hover:text-foreground transition">View Resume</a>
          </div>
          <div className="flex items-center gap-4">
            <a href="mailto:moyinoluwaoluwafemi2@gmail.com" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:gap-2.5 transition-all">
              Hire Me <ArrowUpRight className="w-4 h-4" />
            </a>
            <button 
              className="md:hidden p-2 -mr-2 text-foreground"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
        {isMenuOpen && (
          <div className="md:hidden border-t border-border/60 bg-background/95 backdrop-blur-md">
            <div className="px-6 py-6 flex flex-col gap-6 text-sm text-muted-foreground">
              <a href="#about" onClick={() => setIsMenuOpen(false)} className="hover:text-foreground transition">About</a>
              <a href="#services" onClick={() => setIsMenuOpen(false)} className="hover:text-foreground transition">Services</a>
              <a href="#experience" onClick={() => setIsMenuOpen(false)} className="hover:text-foreground transition">Experience</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="hover:text-foreground transition">Contact</a>
              <a href={resumePdf} onClick={() => setIsMenuOpen(false)} target="_blank" rel="noreferrer" className="hover:text-foreground transition">View Resume</a>
            </div>
          </div>
        )}
      </header>

      <section id="top" className="pt-32 pb-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 items-end">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3 mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <p className="text-sm tracking-[0.15em] text-primary font-medium">Available for new roles</p>
            </div>
            <h1 className="font-display text-[clamp(2.5rem,7vw,3.5rem)] leading-[1.05]">
              People First<br />
              <em className="italic text-primary">Support</em>, Delivered<br />
              With Care.
            </h1>
            <p className="mt-8 max-w-xl text-base text-muted-foreground leading-relaxed">
              I’m Oluwafemi Moyinoluwa Morerinayo — A results-driven Customer Service and Relationship Management professional with 3+ years of experience. I turn busy inboxes, frustrated customers, and tangled accounts into calm, resolved conversations, proactively reducing churn and driving revenue.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition shadow-[var(--shadow-soft)]">
                Start A Conversation <ArrowUpRight className="w-4 h-4" />
              </a>
              <a href="#experience" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-sm font-medium hover:bg-secondary transition">
                View Experience
              </a>
            </div>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <div className="relative max-w-[90%] mx-auto md:max-w-none md:mr-0 md:ml-auto">
              <div className="absolute -inset-4 bg-accent/30 rounded-[2rem] rotate-3"></div>
              <video src={galleryVideo} autoPlay loop muted playsInline className="relative rounded-[2rem] w-full object-cover aspect-[4/5]" />
              <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-2xl px-5 py-4 shadow-[var(--shadow-soft)]">
                <p className="font-display text-2xl">3+ Yrs</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">In Customer Ops</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="border-y border-border bg-secondary/40 py-6 overflow-hidden">
        <div className="flex gap-12 animate-[scroll_30s_linear_infinite] whitespace-nowrap font-display text-2xl italic text-muted-foreground">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="flex items-center gap-12">
              Customer Service <span className="text-primary">✦</span> Executive Assistant <span className="text-primary">✦</span> Virtual Assistant <span className="text-primary">✦</span> Relationship Manager <span className="text-primary">✦</span>
            </span>
          ))}
        </div>
      </section>

      <section id="services" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-14 flex-wrap gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-primary mb-3">What I do</p>
              <h2 className="font-display text-4xl md:text-5xl max-w-xl">Four ways I help teams move faster.</h2>
            </div>
            <p className="text-muted-foreground max-w-sm">Whether it's a queue of tickets, a postpaid escalation, or a founder's inbox — I bring structure and warmth to every interaction.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-px bg-border rounded-3xl overflow-hidden border border-border">
            {services.map((s) => (
              <div key={s.title} className="bg-background p-8 md:p-10 hover:bg-secondary/50 transition">
                <s.icon className="w-7 h-7 text-primary mb-6" strokeWidth={1.5} />
                <h3 className="font-display text-2xl mb-3">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="py-24 px-6 bg-secondary/30 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm uppercase tracking-[0.25em] text-primary mb-3">Experience</p>
          <h2 className="font-display text-4xl md:text-5xl mb-14">A track record of showing up.</h2>
          <div className="space-y-px bg-border rounded-2xl overflow-hidden border border-border">
            {experience.map((e) => (
              <article key={e.role} className="bg-background p-8 md:p-10 grid md:grid-cols-12 gap-6">
                <div className="md:col-span-4">
                  <p className="font-display text-xl text-primary">{e.co}</p>
                  <p className="text-sm text-muted-foreground mt-1">{e.loc}</p>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mt-3">{e.time}</p>
                </div>
                <div className="md:col-span-8">
                  <h3 className="font-display text-2xl mb-4">{e.role}</h3>
                  <ul className="space-y-2.5">
                    {e.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-muted-foreground leading-relaxed">
                        <span className="text-primary mt-2 flex-shrink-0">—</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <a href={resumePdf} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:gap-2.5 transition-all">
              View Resume <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-primary mb-3">Toolkit</p>
            <h2 className="font-display text-4xl mb-8">Skills I bring on day one.</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span key={s} className="px-4 py-2 rounded-full border border-border bg-card text-sm hover:border-primary hover:text-primary transition">{s}</span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-primary mb-3">Education</p>
            <h2 className="font-display text-4xl mb-8">Foundations.</h2>
            <div className="space-y-6">
              <div className="border-l-2 border-primary pl-5">
                <p className="font-display text-xl">National Diploma, Science Laboratory Technology</p>
                <p className="text-muted-foreground text-sm mt-1">Federal Polytechnic Ado-Ekiti · 2024</p>
              </div>
              <div className="border-l-2 border-border pl-5">
                <p className="font-display text-xl">Senior School Certificate</p>
                <p className="text-muted-foreground text-sm mt-1">St. Mary Girls Grammar School, Ikole · 2016</p>
              </div>
              <div className="border-l-2 border-border pl-5">
                <p className="font-display text-xl">Primary School Leaving Certificate</p>
                <p className="text-muted-foreground text-sm mt-1">Goodnews Primary School, Ikole · 2009</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-secondary/30 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm uppercase tracking-[0.25em] text-primary mb-3">Tools</p>
          <h2 className="font-display text-4xl md:text-5xl mb-14">Platforms I work with.</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {tools.map((t) => (
              <div key={t.name} className="bg-background border border-border rounded-2xl p-6 flex flex-col items-center text-center gap-4 hover:border-primary transition">
                <div className="w-12 h-12 rounded-full bg-secondary/50 flex items-center justify-center">
                  <t.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                </div>
                <p className="text-sm font-medium">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="py-24 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 mb-14">
          <p className="text-sm uppercase tracking-[0.25em] text-primary mb-3">Gallery</p>
          <h2 className="font-display text-4xl md:text-5xl max-w-2xl">A few moments, on and off the clock.</h2>
        </div>
        <div className="relative">
          <div className="flex gap-6 animate-[gallery_40s_linear_infinite] w-max">
            {[...galleryMedia, ...galleryMedia].map((media, i) => (
              <div key={`${media.src}-${i}`} className="relative w-[260px] sm:w-[320px] md:w-[380px] aspect-[3/4] rounded-3xl overflow-hidden shadow-[var(--shadow-soft)] flex-shrink-0 group bg-background">
                {media.type === "video" ? (
                  <video src={media.src} autoPlay loop muted playsInline className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 bg-black" />
                ) : (
                  <img src={media.src} alt={media.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-secondary/30 border-y border-border">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-primary mb-3">Channels handled</p>
            <h2 className="font-display text-4xl mb-8">Where I show up for customers.</h2>
            <ul className="space-y-3">
              {[
                { label: "Phone — making and receiving calls", icon: Phone },
                { label: "Email — sending and managing mails", icon: Mail },
                { label: "Live Chat (Zendesk)", icon: MessageSquare },
                { label: "Social Media", icon: Globe },
                { label: "WhatsApp", icon: MessageCircle },
                { label: "In-person", icon: Users },
              ].map((c) => (
                <li key={c.label} className="flex items-start gap-3">
                  <c.icon className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" strokeWidth={2} />
                  <span>{c.label}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 p-6 rounded-2xl border border-border bg-background">
              <p className="text-xs uppercase tracking-[0.2em] text-primary mb-2">SOPs, scripts & knowledge bases</p>
              <p className="font-display text-2xl">Yes — completely comfortable.</p>
              <p className="text-muted-foreground text-sm mt-2">I follow process, stay on brand, and keep documentation tight.</p>
            </div>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-primary mb-3">Onsite availability</p>
            <h2 className="font-display text-4xl mb-8">Lagos locations I can work from.</h2>
            <div className="grid grid-cols-2 gap-3">
              {["Ikeja", "Ikorodu", "Ojota", "Ketu", "Mile 12", "Maryland"].map((loc) => (
                <div key={loc} className="flex items-center gap-3 p-4 rounded-xl border border-border bg-background hover:border-primary transition">
                  <MapPin className="w-4 h-4 text-primary" strokeWidth={1.5} />
                  <span className="font-medium">{loc}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-6">Also available fully remote for virtual assistant and customer support roles.</p>
          </div>
        </div>
      </section>



      <section id="contact" className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-primary text-primary-foreground rounded-[2.5rem] p-10 md:p-16 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-accent/30 blur-3xl"></div>
          <div className="relative">
            <p className="text-sm uppercase tracking-[0.25em] opacity-70 mb-4">Let's work together</p>
            <h2 className="font-display text-5xl md:text-6xl leading-[1] max-w-2xl">
              Got a customer<br />problem? <em className="italic opacity-80">Let's solve it.</em>
            </h2>
            <div className="mt-12 grid sm:grid-cols-3 gap-6">
              <a href="mailto:moyinoluwaoluwafemi2@gmail.com" className="flex items-start gap-3 hover:opacity-80 transition">
                <Mail className="w-5 h-5 mt-1 flex-shrink-0" strokeWidth={1.5} />
                <div>
                  <p className="text-xs uppercase tracking-wider opacity-60">Email</p>
                  <p className="text-sm break-all">moyinoluwaoluwafemi2@gmail.com</p>
                </div>
              </a>
              <a href="tel:+2348107944929" className="flex items-start gap-3 hover:opacity-80 transition">
                <Phone className="w-5 h-5 mt-1 flex-shrink-0" strokeWidth={1.5} />
                <div>
                  <p className="text-xs uppercase tracking-wider opacity-60">Phone</p>
                  <p className="text-sm">+234 810 794 4929</p>
                </div>
              </a>
              <a href="https://linkedin.com/in/morerinayo" target="_blank" rel="noreferrer" className="flex items-start gap-3 hover:opacity-80 transition">
                <Linkedin className="w-5 h-5 mt-1 flex-shrink-0" strokeWidth={1.5} />
                <div>
                  <p className="text-xs uppercase tracking-wider opacity-60">LinkedIn</p>
                  <p className="text-sm">/in/morerinayo</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-6 pb-10 pt-4 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Oluwafemi Moyinoluwa Morerinayo. Crafted with care in Lagos.</p>
        <p className="mt-2">Designed by <a href="https://heritageisaa.xyz" target="_blank" rel="noreferrer" className="text-primary hover:underline">Heritage Isaac</a></p>
      </footer>

      <style>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes gallery {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
