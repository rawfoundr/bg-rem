import { Github, Twitter, Linkedin } from "lucide-react";
import { Logo } from "./Logo";

const cols = [
  {
    title: "Product",
    links: ["Features", "Pricing", "API", "Changelog", "Roadmap"],
  },
  {
    title: "Resources",
    links: ["Blog", "Guides", "Help center", "Status", "Contact"],
  },
  {
    title: "Company",
    links: ["About", "Customers", "Careers", "Press", "Security"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "DPA", "Cookies", "Trademarks"],
  },
];

export function Footer() {
  return (
    <footer id="contact" className="relative border-t border-white/5 pt-20 pb-10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground leading-relaxed">
              BG Rem is the AI image studio for modern commerce — cut, enhance,
              and ship product photography in seconds.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6 flex items-center gap-2 glass rounded-full p-1 pl-4 max-w-sm"
            >
              <input
                type="email"
                required
                placeholder="you@company.com"
                aria-label="Email address"
                className="flex-1 bg-transparent text-sm placeholder:text-muted-foreground/70 outline-none"
              />
              <button className="rounded-full bg-white text-black text-sm font-medium px-4 py-2 hover:scale-[1.02] transition">
                Subscribe
              </button>
            </form>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {cols.map((c) => (
              <div key={c.title}>
                <h4 className="text-xs uppercase tracking-widest text-muted-foreground">
                  {c.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-sm text-foreground/80 hover:text-foreground transition"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} BG Rem. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            {[Twitter, Github, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="h-9 w-9 rounded-full glass flex items-center justify-center hover:bg-white/10 transition"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
