import { Download, ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section id="home" className="relative pt-36 pb-20 px-6 overflow-hidden">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-[-15%] left-[-10%] size-[480px] rounded-full blur-[140px] opacity-60"
          style={{ background: "radial-gradient(circle, hsl(var(--iris) / 0.35), transparent 70%)" }} />
        <div className="absolute bottom-[-20%] right-[-10%] size-[560px] rounded-full blur-[140px] opacity-50"
          style={{ background: "radial-gradient(circle, hsl(292 91% 70% / 0.28), transparent 70%)" }} />
      </div>

      <div className="relative max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Content */}
          <div className="lg:col-span-7 space-y-8 animate-fade-up">
            <div className="inline-flex items-center gap-3 px-3 py-1 bg-card border border-border rounded-full shadow-soft">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full size-1.5 bg-emerald-500" />
              </span>
              <span className="text-[10px] font-bold tracking-[0.22em] text-muted-foreground uppercase">
                Available for Internships & Freelance
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.95]">
                Hi, I'm <br className="sm:hidden" />
                <span className="text-iris-gradient">Anchal</span>
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl font-light text-foreground/70 max-w-[34ch] leading-relaxed">
                Full-stack developer crafting reliable web systems with a focus on security.
              </p>
            </div>

            <p className="text-sm text-muted-foreground max-w-[55ch] leading-relaxed">
              B.Tech Pre-Final Year student passionate about building scalable applications.
              Open to internship, full-time, and freelance opportunities.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button variant="iris" size="lg" asChild>
                <a href="#projects">
                  VIEW PROJECTS
                  <ArrowRight className="size-4" />
                </a>
              </Button>
              <Button variant="glass" size="lg" asChild>
                <a href="/resume.pdf" download="Anchal_Resume.pdf">
                  <Download className="size-4" />
                  DOWNLOAD RESUME
                </a>
              </Button>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <a href="https://github.com/anchallll02" target="_blank" rel="noreferrer"
                className="size-10 grid place-items-center rounded-xl border border-border bg-card hover:border-primary/50 hover:text-primary transition-all">
                <Github className="size-4" />
              </a>
              <a href="https://www.linkedin.com/in/anchal-maurya" target="_blank" rel="noreferrer"
                className="size-10 grid place-items-center rounded-xl border border-border bg-card hover:border-primary/50 hover:text-primary transition-all">
                <Linkedin className="size-4" />
              </a>
              <a href="mailto:anchalmaurya0206@gmail.com"
                className="size-10 grid place-items-center rounded-xl border border-border bg-card hover:border-primary/50 hover:text-primary transition-all">
                <Mail className="size-4" />
              </a>
            </div>
          </div>

          {/* Visual module */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-square rounded-[2rem] p-px"
              style={{ background: "linear-gradient(135deg, hsl(var(--iris) / 0.5), transparent 40%, hsl(292 91% 80% / 0.4))" }}>
              <div className="absolute inset-0 bg-card rounded-[2rem] overflow-hidden">
                {/* Avatar / monogram */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="font-display font-bold text-[12rem] leading-none text-iris-gradient opacity-90 animate-float">
                    A
                  </div>
                </div>

                {/* Grid overlay */}
                <div className="absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundSize: "32px 32px",
                    backgroundImage:
                      "linear-gradient(to right, hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--foreground)) 1px, transparent 1px)",
                  }} />

                {/* OS Overlays */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div className="size-11 rounded-xl bg-card border border-border backdrop-blur-md grid place-items-center font-display font-bold text-sm shadow-soft">
                      AS
                    </div>
                    <div className="px-3 py-1.5 bg-card backdrop-blur-lg border border-border rounded-lg shadow-soft">
                      <div className="text-[8px] font-bold tracking-widest opacity-50 font-mono">STATUS</div>
                      <div className="text-[10px] font-mono tabular-nums text-emerald-600">ONLINE</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="p-4 bg-card/90 backdrop-blur-2xl border border-border rounded-2xl shadow-soft">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="size-1.5 rounded-full bg-primary" />
                          <div className="text-[10px] font-bold tracking-widest">SYSTEM_LOAD</div>
                        </div>
                        <span className="text-[10px] font-mono opacity-60">82%</span>
                      </div>
                      <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                        <div className="h-full w-[82%] bg-gradient-iris rounded-full shadow-iris" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-8 -right-8 size-32 rounded-3xl blur-3xl opacity-30 bg-gradient-iris" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
