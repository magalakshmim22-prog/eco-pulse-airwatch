import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AlertTriangle, ArrowDown, ArrowUp, Battery, Minus, Pause, Play, Radio, Thermometer, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { aqiLevel, cities, pollutants, series, sources, stations, type City, type Pollutant } from "@/data/aqi";
import { useDemoUser } from "@/lib/demo-auth";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Live Dashboard — EcoPulse" },
      { name: "description", content: "Interactive air quality dashboard with live readings, AI forecasts and pollution sources." },
      { property: "og:title", content: "Live Dashboard — EcoPulse" },
      { property: "og:description", content: "Live readings, 24-hour AI forecasts and pollution sources by city." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

const pieColors = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"];

function Dashboard() {
  const user = useDemoUser();
  const [city, setCity] = useState<City>("Bengaluru");
  const [pol, setPol] = useState<Pollutant>("AQI");
  const [live, setLive] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!live || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setTick((t) => t + 1), 3000);
    return () => clearInterval(id);
  }, [live]);

  const data = useMemo(() => series(city, pol), [city, pol]);
  const st = useMemo(
    () => stations(city).map((s, i) => ({ ...s, aqi: s.aqi + Math.round(Math.sin(tick + i) * 3) })),
    [city, tick],
  );
  const current = Math.round(st.reduce((a, s) => a + s.aqi, 0) / st.length);
  const level = aqiLevel(current);
  const peak = data.reduce((m, d) => (d.forecast > m.forecast ? d : m), data[0]!);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-6">
      <div className="grid grid-cols-1 gap-4 sm:flex sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">{user ? `Welcome back, ${user.name}` : "Demo mode · sample data"}</p>
          <h1 className="text-3xl font-bold sm:text-4xl">Air quality dashboard</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Select value={city} onValueChange={(v) => setCity(v as City)}>
            <SelectTrigger className="w-40" aria-label="City"><SelectValue /></SelectTrigger>
            <SelectContent>{cities.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
          </Select>
          <Button variant="secondary" onClick={() => setLive((l) => !l)} aria-pressed={live}>
            {live ? <><Pause className="h-4 w-4" /> Pause live</> : <><Play className="h-4 w-4" /> Resume live</>}
          </Button>
        </div>
      </div>

      {!user && (
        <div className="mt-6 rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
          <Link to="/login" className="font-medium text-primary hover:underline">Log in</Link> to save cities and get personal alerts.
        </div>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat icon={Radio} label="Current AQI" value={String(current)} sub={level.label} tone={level.tone} />
        <Stat icon={AlertTriangle} label="Forecast peak" value={String(peak.forecast)} sub={`at ${peak.hour}`} tone="text-warning" />
        <Stat icon={Thermometer} label="Temperature" value="27°C" sub="Humidity 64%" />
        <Stat icon={Wind} label="Wind" value="11 km/h" sub="from south-west" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-6 lg:col-span-2">
          <div className="grid grid-cols-1 gap-3 sm:flex sm:items-center sm:justify-between">
            <h2 className="text-lg font-semibold">24-hour trend & AI forecast</h2>
            <Tabs value={pol} onValueChange={(v) => setPol(v as Pollutant)}>
              <TabsList>{pollutants.map((p) => <TabsTrigger key={p} value={p}>{p}</TabsTrigger>)}</TabsList>
            </Tabs>
          </div>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.5} /><stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} /></linearGradient>
                  <linearGradient id="gf" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--chart-2)" stopOpacity={0.25} /><stop offset="100%" stopColor="var(--chart-2)" stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid stroke="var(--border)" vertical={false} />
                <XAxis dataKey="hour" stroke="var(--muted-foreground)" fontSize={12} interval={3} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} width={36} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12, color: "var(--foreground)" }} />
                <Area type="monotone" dataKey="forecast" name="AI forecast" stroke="var(--chart-2)" strokeDasharray="5 5" fill="url(#gf)" />
                <Area type="monotone" dataKey="actual" name="Measured" stroke="var(--chart-1)" strokeWidth={2.5} fill="url(#ga)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="text-lg font-semibold">Likely pollution sources</h2>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={sources} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={3}>
                  {sources.map((s, i) => <Cell key={s.name} fill={pieColors[i % pieColors.length]} stroke="none" />)}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12 }} itemStyle={{ color: "var(--foreground)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="space-y-2 text-sm">
            {sources.map((s, i) => (
              <li key={s.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: pieColors[i] }} />{s.name}</span>
                <span className="text-muted-foreground">{s.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-card p-6">
        <h2 className="text-lg font-semibold">Sensor stations · {city}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {st.map((s) => {
            const l = aqiLevel(s.aqi);
            const T = s.trend > 0 ? ArrowUp : s.trend < 0 ? ArrowDown : Minus;
            return (
              <div key={s.id} className="rounded-xl border border-border bg-background p-4 transition hover:border-primary/50">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
                  <p className="truncate font-medium">{s.name}</p>
                  <span className={`text-xs font-semibold ${l.tone}`}>{l.label}</span>
                </div>
                <div className="mt-2 flex items-end justify-between">
                  <p className="font-display text-3xl font-bold transition-all">{s.aqi}</p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><T className="h-3.5 w-3.5" />PM2.5 {s.pm25}</span>
                    <span className="flex items-center gap-1"><Battery className="h-3.5 w-3.5" />{s.battery}%</span>
                  </div>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-gradient-primary transition-all duration-700" style={{ width: `${Math.min(100, (s.aqi / 300) * 100)}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value, sub, tone = "text-muted-foreground" }: { icon: typeof Radio; label: string; value: string; sub: string; tone?: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-0.5">
      <div className="flex items-center justify-between text-sm text-muted-foreground">{label}<Icon className="h-4 w-4" /></div>
      <p className="mt-3 font-display text-3xl font-bold">{value}</p>
      <p className={`mt-1 text-sm ${tone}`}>{sub}</p>
    </div>
  );
}
