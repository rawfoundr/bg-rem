import { useEffect, useState } from "react";
import { Menu, X, History } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "API", href: "#api" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

interface NavbarProps {
  onOpenHistory: () => void;
}

export function Navbar({ onOpenHistory }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={`glass-strong w-full max-w-6xl rounded-full transition-all duration-300 ${
          scrolled ? "py-2 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)]" : "py-2.5"
        }`}
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between pl-4 pr-2">
          <a href="#top" className="shrink-0">
            <Logo />
          </a>
          <ul className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group relative rounded-full px-4 py-2 text-sm text-muted-foreground transition hover:text-foreground"
                >
                  {l.label}
                  <span className="pointer-events-none absolute inset-x-4 -bottom-0.5 h-px scale-x-0 bg-white/50 transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={onOpenHistory}
              className="group inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition hover:bg-white/10"
            >
              <History className="h-4 w-4" />
              History
            </button>
            <a
              href="#login"
              className="rounded-full px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition"
            >
              Login
            </a>
            <a
              href="#cta"
              className="group inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(255,255,255,0.25)]"
            >
              Get Started
            </a>
          </div>
          <button
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full glass"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden mt-2 mx-2 rounded-2xl glass p-3">
            <ul className="flex flex-col">
              <li>
                <button
                  onClick={() => {
                    onOpenHistory();
                    setOpen(false);
                  }}
                  className="w-full text-left block rounded-xl px-4 py-3 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 flex items-center gap-2"
                >
                  <History className="h-4 w-4" />
                  History
                </button>
              </li>
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 flex gap-2 px-2">
                <a
                  href="#login"
                  className="flex-1 rounded-full glass px-4 py-2.5 text-center text-sm"
                >
                  Login
                </a>
                <a
                  href="#cta"
                  className="flex-1 rounded-full bg-white px-4 py-2.5 text-center text-sm font-medium text-black"
                >
                  Get Started
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
