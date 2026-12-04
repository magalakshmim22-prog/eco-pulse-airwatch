import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, X, LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";
import { Button } from "@/components/ui/button";
import { signOut, useDemoUser } from "@/lib/demo-auth";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/about", label: "About & Team" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const user = useDemoUser();
  const navigate = useNavigate();
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const logout = () => { signOut(); setOpen(false); navigate({ to: "/" }); };

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-300", scrolled ? "glass py-2" : "py-4")}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6" aria-label="Main">
        <Link to="/" className="flex items-center gap-2 font-bold" onClick={() => setOpen(false)}>
          <LogoMark />
          <span className="font-display text-xl">EcoPulse</span>
        </Link>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.to}>
              <Link to={l.to} activeOptions={{ exact: true }} className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-secondary data-[status=active]:text-foreground">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <>
              <span className="text-sm text-muted-foreground">Hi, {user.name.split(" ")[0]}</span>
              <Button variant="ghost" size="sm" onClick={logout}><LogOut className="h-4 w-4" /> Log out</Button>
            </>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm"><Link to="/login">Log in</Link></Button>
              <Button asChild size="sm" className="rounded-full"><Link to="/register">Get started</Link></Button>
            </>
          )}
        </div>
        <button className="rounded-md p-2 md:hidden" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="glass mx-4 mt-2 rounded-2xl p-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.to}>
                <Link to={l.to} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-secondary">{l.label}</Link>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex gap-2">
            {user ? (
              <Button variant="secondary" className="w-full" onClick={logout}>Log out</Button>
            ) : (
              <>
                <Button asChild variant="secondary" className="flex-1"><Link to="/login" onClick={() => setOpen(false)}>Log in</Link></Button>
                <Button asChild className="flex-1"><Link to="/register" onClick={() => setOpen(false)}>Get started</Link></Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
