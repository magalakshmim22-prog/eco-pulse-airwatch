import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Mail, MapPin, Phone, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/site/Field";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { contactSchema, fieldErrors } from "@/lib/validation";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Feedback — EcoPulse" },
      { name: "description", content: "Send the EcoPulse team feedback, questions or partnership ideas." },
      { property: "og:title", content: "Contact & Feedback — EcoPulse" },
      { property: "og:description", content: "Send the EcoPulse team feedback, questions or partnership ideas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Contact,
});

const types = [
  { v: "feedback", l: "Feedback" },
  { v: "question", l: "Question" },
  { v: "partnership", l: "Partnership" },
] as const;

function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [type, setType] = useState<(typeof types)[number]["v"]>("feedback");
  const [rating, setRating] = useState(0);
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const r = contactSchema.safeParse({ name: fd.get("name"), email: fd.get("email"), message: fd.get("message"), type, rating });
    if (!r.success) return setErrors(fieldErrors(r.error));
    setErrors({});
    setSent(true);
    toast.success("Thanks! Your message was sent.");
    e.currentTarget.reset();
    setRating(0);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pt-32 pb-24 sm:px-6">
      <SectionHeading eyebrow="Contact & feedback" title="We'd love to hear from you" text="Judges, citizens, city officials — tell us what you think or how we can work together." />
      <div className="grid gap-8 lg:grid-cols-5">
        <Reveal className="space-y-4 lg:col-span-2">
          {[
            [Mail, "Email", "team@ecopulse.example"],
            [Phone, "Phone", "+91 98765 43210"],
            [MapPin, "Location", "IISc Innovation Hub, Bengaluru"],
          ].map(([I, t, v]) => {
            const Icon = I as typeof Mail;
            return (
              <div key={t as string} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary"><Icon className="h-5 w-5" /></div>
                <div className="min-w-0"><p className="text-sm text-muted-foreground">{t as string}</p><p className="truncate font-medium">{v as string}</p></div>
              </div>
            );
          })}
        </Reveal>
        <Reveal delay={100} className="lg:col-span-3">
          <form onSubmit={submit} noValidate className="space-y-5 rounded-3xl border border-border bg-card p-6 sm:p-8">
            {sent && <p role="status" className="rounded-lg bg-primary/15 p-3 text-sm text-primary">Message received — we'll reply within 24 hours.</p>}
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" name="name" label="Name" autoComplete="name" error={errors["name"]} />
              <Field id="email" name="email" type="email" label="Email" autoComplete="email" error={errors["email"]} />
            </div>
            <fieldset>
              <legend className="mb-2 text-sm font-medium">Topic</legend>
              <div className="flex flex-wrap gap-2">
                {types.map((t) => (
                  <button key={t.v} type="button" aria-pressed={type === t.v} onClick={() => setType(t.v)} className={cn("rounded-full border px-4 py-1.5 text-sm transition", type === t.v ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary/50")}>{t.l}</button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-2 text-sm font-medium">Rate the project</legend>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" aria-label={`${n} star${n > 1 ? "s" : ""}`} aria-pressed={rating === n} onClick={() => setRating(n)} className="rounded p-1 transition hover:scale-110">
                    <Star className={cn("h-7 w-7", n <= rating ? "fill-accent text-accent" : "text-muted-foreground")} />
                  </button>
                ))}
              </div>
              {errors["rating"] && <p className="mt-1 text-xs text-destructive">{errors["rating"]}</p>}
            </fieldset>
            <div className="space-y-1.5">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" rows={5} aria-invalid={!!errors["message"]} placeholder="Share your thoughts…" />
              {errors["message"] && <p className="text-xs text-destructive">{errors["message"]}</p>}
            </div>
            <Button type="submit" size="lg" className="w-full sm:w-auto">Send message</Button>
          </form>
        </Reveal>
      </div>
    </div>
  );
}
