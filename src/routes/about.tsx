import { createFileRoute } from "@tanstack/react-router";
import { Github, Linkedin, Lightbulb, Target, Eye } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/site/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About & Team — EcoPulse" },
      { name: "description", content: "Meet the team behind EcoPulse and our mission for cleaner city air." },
      { property: "og:title", content: "About & Team — EcoPulse" },
      { property: "og:description", content: "Meet the team behind EcoPulse and our mission for cleaner city air." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: About,
});

const team = [
  { name: "Aarav Sharma", role: "Team Lead · ML Engineer", bio: "Built the forecasting model. Loves time-series and chai." },
  { name: "Priya Nair", role: "IoT & Hardware", bio: "Designed the ₹2,000 solar sensor node." },
  { name: "Rohan Verma", role: "Full-stack Developer", bio: "Data pipeline, APIs and this dashboard." },
  { name: "Sneha Iyer", role: "UI/UX Designer", bio: "Makes complex data feel simple and human." },
];

const values = [
  { icon: Target, title: "Mission", text: "Give every citizen real-time, street-level knowledge of the air they breathe." },
  { icon: Eye, title: "Vision", text: "A national open network where no city reacts to pollution — they prevent it." },
  { icon: Lightbulb, title: "Innovation", text: "Cheap dense sensing plus AI forecasting, instead of rare expensive stations." },
];

function About() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-32 pb-24 sm:px-6">
      <SectionHeading eyebrow="About us" title="Students on a mission for cleaner air" text="We're four engineering students who watched friends struggle with asthma every winter. EcoPulse started as a weekend project and grew into a city pilot." />
      <div className="grid gap-6 md:grid-cols-3">
        {values.map((v, i) => (
          <Reveal key={v.title} delay={i * 100}>
            <div className="h-full rounded-2xl border border-border bg-card p-7">
              <v.icon className="h-8 w-8 text-primary" />
              <h2 className="mt-4 text-xl font-semibold">{v.title}</h2>
              <p className="mt-2 text-muted-foreground">{v.text}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-24">
        <SectionHeading eyebrow="The team" title="Meet Team EcoPulse" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 100}>
              <div className="group h-full rounded-2xl border border-border bg-card p-6 text-center transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow">
                <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-primary font-display text-2xl font-bold text-primary-foreground transition group-hover:scale-105">
                  {m.name.split(" ").map((p) => p[0]).join("")}
                </div>
                <h3 className="mt-4 text-lg font-semibold">{m.name}</h3>
                <p className="text-sm text-primary">{m.role}</p>
                <p className="mt-3 text-sm text-muted-foreground">{m.bio}</p>
                <div className="mt-4 flex justify-center gap-2">
                  <a href="#" aria-label={`${m.name} on GitHub`} className="rounded-full border border-border p-2 text-muted-foreground hover:text-primary"><Github className="h-4 w-4" /></a>
                  <a href="#" aria-label={`${m.name} on LinkedIn`} className="rounded-full border border-border p-2 text-muted-foreground hover:text-primary"><Linkedin className="h-4 w-4" /></a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
