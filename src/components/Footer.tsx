import { socialLinks } from '../links';

const Footer = () => (
  <footer className="mt-6 border-t border-black/15">
    <div className="shell flex flex-col gap-3 py-8 font-mono text-sm text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between">
      <span>© {new Date().getFullYear()} Jonathan H Chan</span>
      <div className="flex flex-wrap gap-x-5 gap-y-2 uppercase tracking-wider">
        <a href="mailto:jonathan.chan0@protonmail.com" className="ulink text-black">Email</a>
        {socialLinks.map(({ href, label }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="ulink text-black">
            {label}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
