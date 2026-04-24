import { ExternalLink, Github, ArrowUpRight } from "lucide-react";

type Project = {
  title: string;
  description: string;
  tags: string[];
  liveLinks: { label: string; url: string }[];
  repoLinks: { label: string; url: string }[];
  accent: string;
  index: string;
};

const projects: Project[] = [
  {
    index: "01",
    title: "CodeVirus Security",
    description:
      "A cybersecurity-focused web platform showcasing security tools, awareness content and a clean modern interface. Built with a focus on responsive design and accessibility.",
    tags: ["React", "Tailwind CSS", "Vite", "Security"],
    liveLinks: [{ label: "Live Site", url: "https://codevirus-security-main.vercel.app" }],
    repoLinks: [{ label: "GitHub", url: "https://github.com/anchallll02/CodevirusSecurity_main.git" }],
    accent: "from-indigo-400 to-fuchsia-400",
  },
  {
    index: "02",
    title: "Apna Video Call",
    description:
      "A real-time video conferencing application with rooms, signaling and a smooth in-call experience. Full-stack project with separate deployed frontend and backend services.",
    tags: ["React", "Node.js", "WebRTC", "Socket.io"],
    liveLinks: [
      { label: "Frontend", url: "https://apnacollegezoomfrontends.onrender.com" },
      { label: "Backend API", url: "https://apnacollegebackend-8dtp.onrender.com" },
    ],
    repoLinks: [{ label: "GitHub", url: "https://github.com/anchallll02/Apna-Video-Call.git" }],
    accent: "from-cyan-400 to-indigo-400",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <div className="font-mono text-[10px] tracking-[0.3em] text-primary mb-3">// 02 — PROJECTS</div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter">
            Featured <span className="text-iris-gradient">Work</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl">
            Live, deployed projects you can interact with right now. Click any link to see the output in a new tab.
          </p>
        </div>

        <div className="grid gap-6">
          {projects.map((p) => (
            <article
              key={p.title}
              className="group relative glass-panel p-6 sm:p-8 lg:p-10 hover:border-primary/30 transition-all overflow-hidden"
            >
              {/* Accent glow */}
              <div
                className={`absolute -top-24 -right-24 size-64 rounded-full blur-3xl opacity-20 bg-gradient-to-br ${p.accent} pointer-events-none`}
              />

              <div className="relative grid lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-primary tracking-widest">{p.index}</span>
                    <div className="h-px flex-1 max-w-12 bg-border" />
                    <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                      Project
                    </span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight group-hover:text-iris-gradient transition-all">
                    {p.title}
                  </h3>

                  <p className="text-foreground/70 leading-relaxed max-w-2xl">{p.description}</p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 text-[11px] font-mono tracking-wider rounded-full bg-muted border border-border text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-3 lg:border-l lg:border-border lg:pl-8">
                  <div className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase mb-1">
                    Links
                  </div>

                  {p.liveLinks.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group/link flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-primary/10 border border-primary/30 hover:bg-primary/20 hover:border-primary/50 transition-all"
                    >
                      <span className="flex items-center gap-2 text-sm font-medium">
                        <ExternalLink className="size-3.5 text-primary" />
                        {l.label}
                      </span>
                      <ArrowUpRight className="size-4 text-primary group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                    </a>
                  ))}

                  {p.repoLinks.map((r) => (
                    <a
                      key={r.url}
                      href={r.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group/link flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-muted border border-border hover:bg-muted/70 hover:border-foreground/20 transition-all"
                    >
                      <span className="flex items-center gap-2 text-sm font-medium">
                        <Github className="size-3.5" />
                        {r.label}
                      </span>
                      <ArrowUpRight className="size-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
