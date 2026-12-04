import { socialLinks } from '../links';

const navLinks = [
  { name: 'Interests', href: '#interests' },
  { name: 'Papers', href: '#publications' },
  { name: 'History', href: '#history' },
];

const Header = () => (
  <header className="sticky top-0 z-50 border-b border-black/15 bg-[var(--color-bg)]/90 backdrop-blur">
    <div className="shell flex h-16 items-center justify-between gap-4">
      <a href="#top" className="flex items-center gap-3">
        <span className="h-3 w-3 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
        <span className="whitespace-nowrap font-display text-lg font-semibold tracking-tight sm:text-xl">Jonathan H Chan</span>
      </a>

      <div className="flex items-center gap-5 sm:gap-8">
        <nav className="hidden gap-6 font-mono text-sm uppercase tracking-wider sm:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="ulink">
              {link.name}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 border-l border-black/20 pl-5 md:flex">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-black transition-colors hover:text-[var(--color-accent)]"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>
      </div>
    </div>
  </header>
);

export default Header;
