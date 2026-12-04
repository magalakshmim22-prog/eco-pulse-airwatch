import { useEffect, useState } from "react";

// Demo-only session kept in the browser for the hackathon showcase. Not real authentication.
export type DemoUser = { name: string; email: string };
const KEY = "ecopulse-demo-user";
const EVT = "ecopulse-auth";

export function signIn(user: DemoUser) {
  localStorage.setItem(KEY, JSON.stringify(user));
  window.dispatchEvent(new Event(EVT));
}
export function signOut() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(EVT));
}
export function useDemoUser() {
  const [user, setUser] = useState<DemoUser | null>(null);
  useEffect(() => {
    const read = () => {
      try {
        const raw = localStorage.getItem(KEY);
        setUser(raw ? (JSON.parse(raw) as DemoUser) : null);
      } catch {
        setUser(null);
      }
    };
    read();
    window.addEventListener(EVT, read);
    window.addEventListener("storage", read);
    return () => {
      window.removeEventListener(EVT, read);
      window.removeEventListener("storage", read);
    };
  }, []);
  return user;
}
