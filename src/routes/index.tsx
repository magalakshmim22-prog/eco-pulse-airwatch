import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity, AlertTriangle, ArrowRight, Bell, Brain, Cpu, Factory, Globe2, HeartPulse, Leaf, LineChart,
  Map, Radio, Rocket, Satellite, ShieldCheck, Smartphone, Users, Wind, Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, SectionHeading } from "@/components/site/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EcoPulse — Predict pollution before it hits" },
      { name: "description", content: "Low-cost IoT sensors and AI forecasting that map air pollution street by street and alert citizens in real time." },
      { property: "og:title", content: "EcoPulse — Predict pollution before it hits" },
      { property: "og:description", content: "Street-level air quality maps, 24-hour AI forecasts and instant health alerts." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const problems = [
  { stat: "99%", label: "of people breathe air above WHO limits", icon: Globe2 },
  { stat: "1.6M", label: "premature deaths in India each year linked to air pollution", icon: HeartPulse },
  { stat: "1 per 2M", label: "official monitoring stations per citizen in many cities", icon: Radio },
];

const steps = [
  { icon: Cpu, title: "Sense", text: "₹2,000 solar-powered sensors on streetlights measure PM2.5, PM10, NO₂ and CO every 30 seconds." },
  { icon: Satellite, title: "Fuse", text: "Readings merge with satellite, traffic and weather data in our cloud pipeline." },
  { icon: Brain, title: "Predict", text: "A spatio-temporal AI model forecasts AQI for every 100 m block, 24 hours ahead." },
  { icon: Bell, title: "Act", text: "Citizens get route alerts; city officials get hotspot reports and policy suggestions." },
];

const features = [
  { icon: Map, title: "Hyperlocal heatmaps", text: "Street-level pollution maps refreshed every minute." },
  { icon: LineChart, title: "24h AI forecasts", text: "92% accurate predictions so people can plan ahead." },
  { icon: Bell, title: "Smart health alerts", text: "Personal warnings tuned for asthma, kids and the elderly." },
  { icon: Factory, title: "Source detection", text: "Pinpoints likely sources: traffic, construction or industry." },
  { icon: Smartphone, title: "Clean-route navigation", text: "Suggests walking and cycling routes with cleaner air." },
  { icon: ShieldCheck, title: "Open & secure data", text: "Anonymised open API for researchers and civic apps." },
];

const impact = [
  { value: "38%", label: "less exposure for users on clean routes (pilot)" },
  { value: "12×", label: "more coverage than existing stations" },
  { value: "90%", label: "lower cost per monitoring point" },
  { value: "4 hrs", label: "earlier warning before pollution spikes" },
];

const future = [
  { phase: "Q1 2027", title: "City-wide rollout", text: "500 sensors across Bengaluru with the municipal corporation." },
  { phase: "Q2 2027", title: "Voice alerts in 10 languages", text: "Reach citizens without smartphones via IVR and WhatsApp." },
  { phase: "Q4 2027", title: "Policy simulator", text: "Let officials test traffic or construction rules before applying them." },
  { phase: "2028", title: "National network", text: "Federated model shared across 50 smart cities." },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-1.5 text-xs font-medium text-muted-foreground">
                <Zap className="h-3.5 w-3.5 text-accent" /> National Innovation Hackathon 2026 · Smart Cities track
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-6 text-4xl font-bold leading-[1.05] sm:text-6xl">
                Predict pollution <span className="text-gradient">before it hits.</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground">
                EcoPulse turns low-cost street sensors and AI into a live, block-by-block map of the air you breathe — and warns you hours before it turns toxic.
              </p>
            </Reveal>
            <Reveal delay={300} className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full shadow-glow">
                <Link to="/dashboard">Open live dashboard <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <a href="#how">See how it works</a>
              </Button>
            </Reveal>
            <Reveal delay={400} className="mt-10 flex gap-8 text-sm text-muted-foreground">
              <div><p className="font-display text-2xl font-bold text-foreground">240+</p>sensors in pilot</div>
              <div><p className="font-display text-2xl font-bold text-foreground">92%</p>forecast accuracy</div>
              <div><p className="font-display text-2xl font-bold text-foreground">18k</p>citizens alerted</div>
            </Reveal>
          </div>
          <Reveal delay={200}><HeroCard /></Reveal>
        </div>
      </section>

      {/* Problem */}
      <section className="py-24" id="problem">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="The problem" title="Cities are breathing blind" text="Air pollution is the world's largest environmental health risk, yet most cities measure it at a handful of points. Citizens can't see the danger, and officials react only after it's too late." />
          <div className="grid gap-6 md:grid-cols-3">
            {problems.map((p, i) => (
              <Reveal key={p.label} delay={i * 100}>
                <div className="h-full rounded-2xl border border-border bg-card p-8 transition hover:-translate-y-1 hover:border-destructive/50">
                  <p.icon className="h-8 w-8 text-destructive" />
                  <p className="mt-5 font-display text-4xl font-bold">{p.stat}</p>
                  <p className="mt-2 text-muted-foreground">{p.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Solution / How it works */}
      <section id="how" className="border-y border-border bg-card/30 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Our solution" title="From sensor to safer streets in 4 steps" text="A dense, affordable sensing network plus AI that doesn't just report the air — it forecasts it." />
          <ol className="relative grid gap-6 md:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 120}>
                <li className="group h-full rounded-2xl border border-border bg-background p-6 transition hover:border-primary/60 hover:shadow-glow">
                  <div className="flex items-center justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary text-primary-foreground transition group-hover:scale-110"><s.icon className="h-6 w-6" /></div>
                    <span className="font-display text-5xl font-bold text-muted">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Features */}
      <section className="py-24" id="features">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Key features" title="Everything a city needs to breathe better" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 100}>
                <div className="group h-full rounded-2xl border border-border bg-card p-7 transition duration-300 hover:-translate-y-1 hover:border-primary/50">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/15 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground"><f.icon className="h-6 w-6" /></div>
                  <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="py-24" id="impact">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-3xl border border-border bg-hero bg-card p-8 sm:p-14">
            <div className="grid gap-12 lg:grid-cols-2">
              <Reveal>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Benefits & impact</p>
                <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Measurable change from a 3-month pilot</h2>
                <p className="mt-4 text-muted-foreground">Deployed across 12 wards with 240 sensors, EcoPulse helped citizens avoid peak exposure and gave officials evidence to act.</p>
                <ul className="mt-6 space-y-3 text-sm">
                  {[
                    [Users, "Citizens: personal alerts and cleaner daily routes"],
                    [Activity, "Health: fewer asthma emergencies on high-alert days"],
                    [Leaf, "Environment: data-driven traffic and construction rules"],
                  ].map(([Icon, t]) => {
                    const I = Icon as typeof Users;
                    return <li key={t as string} className="flex items-center gap-3"><I className="h-5 w-5 shrink-0 text-primary" />{t as string}</li>;
                  })}
                </ul>
              </Reveal>
              <div className="grid grid-cols-2 gap-4">
                {impact.map((m, i) => (
                  <Reveal key={m.label} delay={i * 100}>
                    <div className="glass h-full rounded-2xl p-6">
                      <p className="font-display text-4xl font-bold text-gradient">{m.value}</p>
                      <p className="mt-2 text-sm text-muted-foreground">{m.label}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Future */}
      <section className="py-24" id="future">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHeading eyebrow="Future improvements" title="Where EcoPulse goes next" />
          <ol className="relative space-y-8 border-l border-border pl-8">
            {future.map((f, i) => (
              <Reveal key={f.title} delay={i * 100}>
                <li className="relative">
                  <span className="absolute -left-[41px] grid h-5 w-5 place-items-center rounded-full bg-primary"><Rocket className="h-3 w-3 text-primary-foreground" /></span>
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">{f.phase}</p>
                  <h3 className="mt-1 text-xl font-semibold">{f.title}</h3>
                  <p className="mt-1 text-muted-foreground">{f.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <Reveal className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="rounded-3xl bg-gradient-primary p-10 text-center text-primary-foreground sm:p-16">
            <Wind className="mx-auto h-10 w-10" />
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Every breath deserves data.</h2>
            <p className="mx-auto mt-3 max-w-xl opacity-80">Join the pilot, explore the dashboard or tell us what you think.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" variant="secondary" className="rounded-full"><Link to="/register">Create free account</Link></Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><Link to="/contact">Give feedback</Link></Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function HeroCard() {
  const bars = [42, 58, 71, 95, 132, 118, 88, 64, 52, 47, 60, 74];
  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-primary opacity-20 blur-3xl" />
      <div className="glass relative animate-float rounded-3xl p-6 shadow-glow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Live · Koramangala, Bengaluru</p>
            <p className="mt-1 font-display text-5xl font-bold">87 <span className="text-base font-medium text-warning">Moderate</span></p>
          </div>
          <div className="relative grid h-14 w-14 place-items-center">
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-primary/40" />
            <span className="relative grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground"><Radio className="h-5 w-5" /></span>
          </div>
        </div>
        <div className="mt-6 flex h-32 items-end gap-1.5" aria-label="Sample 12-hour AQI forecast">
          {bars.map((b, i) => (
            <div key={i} className="flex-1 rounded-t-md transition-all" style={{ height: `${(b / 140) * 100}%`, background: b > 100 ? "var(--destructive)" : b > 70 ? "var(--warning)" : "var(--primary)" }} />
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">AI forecast · next 12 hours</p>
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
          <span>Spike to <b>132</b> expected at 6 PM. Take the Inner Ring route instead.</span>
        </div>
      </div>
    </div>
  );
}
