import { useState, useEffect } from "react";
import { Download, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#about", label: "ABOUT" },
  { href: "#projects", label: "PROJECTS" },
  { href: "#experience", label: "EXPERIENCE" },
  { href: "#skills", label: "SKILLS" },
  { href: "#contact", label: "CONTACT" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-5xl px-2 z-50">
      <div
        className={`flex items-center justify-between px-5 py-3 rounded-2xl border border-border transition-all ${
          scrolled ? "bg-card/90 backdrop-blur-2xl shadow-elevated" : "bg-card/70 backdrop-blur-xl shadow-soft"
        }`}
      >
        <a href="#home" className="flex items-center gap-2 group">
          <span className="size-2 rounded-full bg-primary shadow-[0_0_12px_hsl(var(--iris))] group-hover:scale-125 transition-transform" />
          <span className="font-display font-bold tracking-tighter text-base sm:text-lg">ANCHAL.DEV</span>
        </a>

        <div className="hidden md:flex items-center gap-7 text-xs font-medium text-muted-foreground tracking-[0.18em]">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-primary transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="iris" size="sm" asChild className="hidden sm:inline-flex">
            <a href="/resume.pdf" download="Anchal_Resume.pdf">
              <Download className="size-3.5" />
              RESUME
            </a>
          </Button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden size-9 grid place-items-center rounded-lg border border-border bg-muted"
            aria-label="Toggle menu"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden mt-2 glass-panel-strong p-4 animate-fade-up">
          <div className="flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-muted-foreground hover:text-primary tracking-[0.18em] py-2"
              >
                {l.label}
              </a>
            ))}
            <a
              href="/resume.pdf"
              download="Anchal_Resume.pdf"
              className="sm:hidden flex items-center justify-center gap-2 mt-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold text-xs tracking-wider"
            >
              <Download className="size-3.5" /> DOWNLOAD RESUME
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
