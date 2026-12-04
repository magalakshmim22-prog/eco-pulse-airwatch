// Sample data for the hackathon demo. Deterministic so server and browser render the same.
export const cities = ["Bengaluru", "Delhi", "Mumbai", "Pune"] as const;
export type City = (typeof cities)[number];
export const pollutants = ["AQI", "PM2.5", "PM10", "NO2"] as const;
export type Pollutant = (typeof pollutants)[number];

const base: Record<City, number> = { Bengaluru: 78, Delhi: 186, Mumbai: 112, Pune: 92 };
const factor: Record<Pollutant, number> = { AQI: 1, "PM2.5": 0.45, PM10: 0.8, NO2: 0.3 };

export function series(city: City, p: Pollutant) {
  const b = base[city] * factor[p];
  return Array.from({ length: 24 }, (_, h) => {
    const wave = Math.sin((h - 6) / 3.8) * 0.28 + Math.sin(h * 1.7) * 0.06;
    const actual = Math.round(b * (1 + wave));
    const forecast = Math.round(b * (1 + Math.sin((h - 5.6) / 3.8) * 0.3));
    return { hour: `${String(h).padStart(2, "0")}:00`, actual: h <= 16 ? actual : null, forecast };
  });
}

export function stations(city: City) {
  const names = ["Central Market", "Tech Park", "Railway Station", "University", "Industrial Zone", "Lake View"];
  return names.map((n, i) => {
    const aqi = Math.round(base[city] * (0.7 + ((i * 37) % 60) / 100));
    return { id: `${city}-${i}`, name: n, aqi, pm25: Math.round(aqi * 0.45), trend: (i % 3) - 1, battery: 60 + ((i * 13) % 40) };
  });
}

export const sources = [
  { name: "Traffic", value: 42 },
  { name: "Construction", value: 23 },
  { name: "Industry", value: 19 },
  { name: "Waste burning", value: 10 },
  { name: "Other", value: 6 },
];

export function aqiLevel(v: number) {
  if (v <= 50) return { label: "Good", tone: "text-primary" };
  if (v <= 100) return { label: "Moderate", tone: "text-warning" };
  if (v <= 200) return { label: "Poor", tone: "text-destructive" };
  return { label: "Severe", tone: "text-destructive" };
}
