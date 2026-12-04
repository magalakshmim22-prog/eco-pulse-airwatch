import { Link } from "@tanstack/react-router";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { LogoMark } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2"><LogoMark /><span className="font-display text-xl font-bold">EcoPulse</span></div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            AI-powered air quality intelligence that helps cities breathe better. Built for the National Innovation Hackathon 2026.
          </p>
          <div className="mt-5 flex gap-3">
            {[Github, Linkedin, Twitter, Mail].map((Icon, i) => (
              <a key={i} href="#" aria-label="Social link" className="rounded-full border border-border p-2 text-muted-foreground transition hover:border-primary hover:text-primary"><Icon className="h-4 w-4" /></a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-3 font-semibold">Explore</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-foreground">Home</Link></li>
            <li><Link to="/dashboard" className="hover:text-foreground">Live dashboard</Link></li>
            <li><Link to="/about" className="hover:text-foreground">About & team</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold">Get involved</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/register" className="hover:text-foreground">Create account</Link></li>
            <li><Link to="/login" className="hover:text-foreground">Log in</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">Feedback</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © 2026 Team EcoPulse · Made with care for cleaner air
      </div>
    </footer>
  );
}
