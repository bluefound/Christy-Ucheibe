import { navLinks, socialLinks } from "@/data/player";

export default function Footer() {
  return (
    <footer className="bg-surface-card border-t border-white/5 pt-16 pb-12 section-padding">
      <div className="section-container">
        {/* Top Footer */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/5">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="#home" className="flex items-center gap-2 mb-4">
              <span className="font-display font-bold text-2xl tracking-tight text-text-primary">
                CHRISTY
              </span>
              <span className="font-display font-light text-2xl tracking-tight text-text-secondary">
                UCHEIBE
              </span>
            </a>
            <p className="text-text-muted text-sm max-w-sm leading-relaxed mb-6">
              Nigerian International Footballer · Defensive Midfielder & Centre-Back · 2025 WAFCON Champion.
            </p>
            <div className="flex items-center gap-4">
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-text-secondary hover:text-white hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                📸
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-text-primary mb-4">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {navLinks.slice(0, 5).map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs uppercase tracking-wider text-text-muted hover:text-text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Secondary Links */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-text-primary mb-4">
              Explore
            </p>
            <ul className="space-y-2.5">
              {navLinks.slice(5).map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs uppercase tracking-wider text-text-muted hover:text-text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <p>© {new Date().getFullYear()} Christy Ucheibe. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-text-secondary transition-colors cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-text-secondary transition-colors cursor-pointer">
              Terms of Use
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
