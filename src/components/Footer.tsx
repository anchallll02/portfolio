const Footer = () => {
  return (
    <footer className="relative border-t border-white/5 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="font-mono text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
          © {new Date().getFullYear()} Anchal · Built with React + Tailwind
        </div>
        <div className="font-mono text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
          Crafted with <span className="text-primary">♥</span> in India
        </div>
      </div>
    </footer>
  );
};

export default Footer;
