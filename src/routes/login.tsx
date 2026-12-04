import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { AuthShell, Field } from "@/components/site/Field";
import { fieldErrors, loginSchema } from "@/lib/validation";
import { signIn } from "@/lib/demo-auth";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log in — EcoPulse" },
      { name: "description", content: "Log in to your EcoPulse account." },
      { property: "og:title", content: "Log in — EcoPulse" },
      { property: "og:description", content: "Log in to your EcoPulse account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Login,
});

function Login() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const r = loginSchema.safeParse({ email: fd.get("email"), password: fd.get("password") });
    if (!r.success) return setErrors(fieldErrors(r.error));
    setErrors({});
    setBusy(true);
    setTimeout(() => {
      const name = r.data.email.split("@")[0] ?? "Explorer";
      signIn({ name: name.charAt(0).toUpperCase() + name.slice(1), email: r.data.email });
      toast.success("Welcome back!");
      navigate({ to: "/dashboard" });
    }, 600);
  };

  return (
    <AuthShell title="Welcome back" text="Log in to see your saved cities and alerts.">
      <form onSubmit={submit} noValidate className="space-y-5">
        <Field id="email" name="email" type="email" label="Email" autoComplete="email" placeholder="you@example.com" error={errors["email"]} />
        <Field id="password" name="password" type="password" label="Password" autoComplete="current-password" placeholder="••••••••" error={errors["password"]} />
        <Button type="submit" className="h-11 w-full" disabled={busy}>{busy ? "Logging in…" : "Log in"}</Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        New here? <Link to="/register" className="font-medium text-primary hover:underline">Create an account</Link>
      </p>
    </AuthShell>
  );
}
