import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { AuthShell, Field } from "@/components/site/Field";
import { fieldErrors, registerSchema } from "@/lib/validation";
import { signIn } from "@/lib/demo-auth";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Create account — EcoPulse" },
      { name: "description", content: "Join EcoPulse for personal air quality alerts." },
      { property: "og:title", content: "Create account — EcoPulse" },
      { property: "og:description", content: "Join EcoPulse for personal air quality alerts." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Register,
});

function Register() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const r = registerSchema.safeParse(Object.fromEntries(fd));
    if (!r.success) return setErrors(fieldErrors(r.error));
    setErrors({});
    signIn({ name: r.data.name, email: r.data.email });
    toast.success("Account created — welcome to EcoPulse!");
    navigate({ to: "/dashboard" });
  };

  return (
    <AuthShell title="Create your account" text="Get hyperlocal alerts and clean-route suggestions.">
      <form onSubmit={submit} noValidate className="space-y-5">
        <Field id="name" name="name" label="Full name" autoComplete="name" placeholder="Aarav Sharma" error={errors["name"]} />
        <Field id="email" name="email" type="email" label="Email" autoComplete="email" placeholder="you@example.com" error={errors["email"]} />
        <Field id="password" name="password" type="password" label="Password" autoComplete="new-password" placeholder="8+ chars, 1 uppercase, 1 number" error={errors["password"]} />
        <Field id="confirm" name="confirm" type="password" label="Confirm password" autoComplete="new-password" error={errors["confirm"]} />
        <Button type="submit" className="h-11 w-full">Create account</Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already registered? <Link to="/login" className="font-medium text-primary hover:underline">Log in</Link>
      </p>
    </AuthShell>
  );
}
