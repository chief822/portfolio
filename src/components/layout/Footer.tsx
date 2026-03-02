import { Terminal, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border bg-card/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo & Copyright */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Terminal className="w-5 h-5 text-primary" />
              <span className="font-mono font-bold">
                <span className="text-primary">&lt;</span>
                dev
                <span className="text-primary">/&gt;</span>
              </span>
            </div>
            <span className="text-muted-foreground text-sm font-mono">
              © {currentYear}
            </span>
          </div>

          {/* Made with */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono">
            <span>Built with</span>
            <Heart className="w-4 h-4 text-primary fill-primary animate-pulse" />
            <span>and caffeine</span>
          </div>

          {/* Tech Stack */}
          <div className="text-sm text-muted-foreground font-mono">
            <span className="text-primary">// </span>
            React + TypeScript + Tailwind
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;