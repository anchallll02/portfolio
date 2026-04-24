import { Mail, Github, Linkedin, ArrowUpRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="relative glass-panel-strong p-8 sm:p-12 lg:p-16 overflow-hidden">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 size-96 rounded-full blur-3xl opacity-30 bg-gradient-iris pointer-events-none" />

          <div className="relative text-center space-y-6">
            <div className="font-mono text-[10px] tracking-[0.3em] text-primary">// 04 — CONTACT</div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter">
              Let's <span className="text-iris-gradient">Build</span> Together
            </h2>
            <p className="text-lg text-foreground/70 max-w-xl mx-auto leading-relaxed">
              Open to internships, full-time roles, and freelance projects. Reach out — I'd love to hear from you.
            </p>

            <div className="flex flex-wrap gap-3 justify-center pt-4">
              <Button variant="iris" size="lg" asChild>
                <a href="mailto:anchalmaurya0206@gmail.com">
                  <Mail className="size-4" />
                  EMAIL ME
                </a>
              </Button>
              <Button variant="glass" size="lg" asChild>
                <a href="/resume.pdf" download="Anchal_Resume.pdf">
                  <Download className="size-4" />
                  RESUME
                </a>
              </Button>
            </div>

            <div className="flex items-center justify-center gap-3 pt-6 flex-wrap">
              <a
                href="https://github.com/anchallll02"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-muted border border-border hover:border-primary/40 transition-all"
              >
                <Github className="size-4" />
                <span className="text-sm">GitHub</span>
                <ArrowUpRight className="size-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href="https://www.linkedin.com/in/anchal-maurya"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-muted border border-border hover:border-primary/40 transition-all"
              >
                <Linkedin className="size-4" />
                <span className="text-sm">LinkedIn</span>
                <ArrowUpRight className="size-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href="mailto:anchalmaurya0206@gmail.com"
                className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-muted border border-border hover:border-primary/40 transition-all"
              >
                <Mail className="size-4" />
                <span className="text-sm">anchalmaurya0206@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
