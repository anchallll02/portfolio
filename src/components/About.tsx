import { GraduationCap, Code2, Sparkles } from "lucide-react";

const stats = [
  { icon: GraduationCap, label: "Education", value: "B.Tech", sub: "Pre-Final Year" },
  { icon: Code2, label: "Focus", value: "Full-Stack", sub: "Web + Security" },
  { icon: Sparkles, label: "Open To", value: "Roles", sub: "Intern · FT · Freelance" },
];

const About = () => {
  return (
    <section id="about" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 flex items-end justify-between flex-wrap gap-4">
          <div>
            <div className="font-mono text-[10px] tracking-[0.3em] text-primary mb-3">// 01 — ABOUT</div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter">
              About <span className="text-iris-gradient">Me</span>
            </h2>
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 glass-panel p-8 sm:p-10">
            <p className="text-lg sm:text-xl leading-relaxed text-foreground/80 font-light">
              I'm <span className="text-foreground font-medium">Anchal</span>, a B.Tech pre-final year student
              passionate about building <span className="text-primary">secure, performant web applications</span>.
            </p>
            <p className="mt-5 text-base text-muted-foreground leading-relaxed">
              I work across the full stack — from designing clean React interfaces to engineering robust Node.js backends
              with real-time features. My recent work spans cybersecurity-focused tooling and live video communication
              platforms. I love shipping projects, learning new tech, and collaborating on real-world problems.
            </p>
            <p className="mt-5 text-base text-muted-foreground leading-relaxed">
              Currently looking for <span className="text-foreground">internships</span>,{" "}
              <span className="text-foreground">full-time roles</span>, and{" "}
              <span className="text-foreground">freelance projects</span> where I can contribute and grow.
            </p>
          </div>

          <div className="lg:col-span-2 grid gap-4">
            {stats.map((s) => (
              <div key={s.label} className="glass-panel p-5 flex items-center gap-4 hover:border-primary/30 transition-all">
                <div className="size-12 rounded-xl bg-gradient-iris/20 border border-primary/20 grid place-items-center text-primary">
                  <s.icon className="size-5" />
                </div>
                <div className="flex-1">
                  <div className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">{s.label}</div>
                  <div className="font-display text-xl font-semibold mt-0.5">{s.value}</div>
                  <div className="text-xs text-muted-foreground">{s.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
