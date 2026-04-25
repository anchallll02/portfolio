import { Briefcase, Award, ExternalLink, FileText, Calendar, MapPin } from "lucide-react";
import certificateImg from "@/assets/certificate-codevirus.png";

const Experience = () => {
  return (
    <section id="experience" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <div className="font-mono text-[10px] tracking-[0.3em] text-primary mb-3">// 03 — EXPERIENCE</div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter">
            Internship & <span className="text-iris-gradient">Certifications</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl">
            Real industry experience and verified credentials from my professional journey.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Internship details */}
          <div className="lg:col-span-3 glass-panel p-8 sm:p-10 space-y-6">
            <div className="flex items-start gap-4">
              <div className="size-12 rounded-xl bg-primary/10 border border-primary/30 grid place-items-center text-primary shrink-0">
                <Briefcase className="size-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase mb-1">
                  Internship
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                  Web Development Intern
                </h3>
                <div className="mt-1 text-primary font-medium">Codevirus Security Pvt. Ltd.</div>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground font-mono">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="size-3" /> 3 Months
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-3" /> Lucknow, UP
                  </span>
                </div>
              </div>
            </div>

            <p className="text-foreground/80 leading-relaxed">
              Successfully completed a 3-month internship in <span className="text-foreground font-medium">Website Development</span>{" "}
              at Codevirus Security. Worked on real production projects, demonstrated strong technical skills,
              dedication and professionalism throughout the engagement.
            </p>

            <ul className="space-y-2.5">
              {[
                "Built responsive web interfaces with React, Tailwind CSS and Vite.",
                "Collaborated on cybersecurity-focused web tooling and product UI.",
                "Practiced clean Git workflow, code reviews and deployment to production.",
                "Received a Letter of Recommendation from the Founder for consistent performance.",
              ].map((line) => (
                <li key={line} className="flex items-start gap-3 text-sm text-foreground/75">
                  <span className="mt-1.5 size-1.5 rounded-full bg-primary shrink-0" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="/anchal-lor.pdf"
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary/10 border border-primary/30 hover:bg-primary/20 hover:border-primary/50 transition-all text-sm font-medium"
              >
                <FileText className="size-4 text-primary" />
                View Recommendation Letter
                <ExternalLink className="size-3.5 text-primary opacity-70 group-hover:opacity-100" />
              </a>
              <a
                href="/anchal-certificate.png"
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-muted border border-border hover:border-primary/40 transition-all text-sm font-medium"
              >
                <Award className="size-4" />
                View Certificate
                <ExternalLink className="size-3.5 opacity-70 group-hover:opacity-100" />
              </a>
            </div>
          </div>

          {/* Certificate preview */}
          <div className="lg:col-span-2">
            <a
              href="/anchal-certificate.png"
              target="_blank"
              rel="noreferrer noopener"
              className="group block glass-panel p-4 hover:border-primary/40 transition-all"
            >
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-white">
                <img
                  src={certificateImg}
                  alt="Certificate of Completion — Web Development Internship at Codevirus Security awarded to Anchal Maurya"
                  className="absolute inset-0 w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                    Certificate
                  </div>
                  <div className="font-display font-semibold text-sm mt-0.5">
                    Web Development — Codevirus
                  </div>
                </div>
                <div className="size-9 rounded-lg bg-primary/10 border border-primary/30 grid place-items-center text-primary">
                  <Award className="size-4" />
                </div>
              </div>
              <div className="mt-2 font-mono text-[10px] text-muted-foreground">
                ID: CVS-WD-2026-008 · 25 March 2026
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
