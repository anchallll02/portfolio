const skills = [
  { group: "Frontend", items: ["React", "TypeScript", "Tailwind CSS", "Vite", "HTML5", "CSS3"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "WebRTC", "Socket.io"] },
  { group: "Database", items: ["MongoDB", "MySQL", "Firebase"] },
  { group: "Tools & Other", items: ["Git", "GitHub", "Vercel", "Render", "Postman", "VS Code"] },
];

const Skills = () => {
  return (
    <section id="skills" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <div className="font-mono text-[10px] tracking-[0.3em] text-primary mb-3">// 03 — STACK</div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter">
            Skills & <span className="text-iris-gradient">Tools</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skills.map((s, i) => (
            <div key={s.group} className="glass-panel p-6 hover:border-primary/30 transition-all">
              <div className="flex items-center gap-3 mb-5">
                <span className="font-mono text-xs text-primary">0{i + 1}</span>
                <h3 className="font-display font-semibold tracking-tight">{s.group}</h3>
              </div>
              <ul className="space-y-2">
                {s.items.map((item) => (
                  <li key={item} className="text-sm text-foreground/70 flex items-center gap-2">
                    <span className="size-1 rounded-full bg-primary/60" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
