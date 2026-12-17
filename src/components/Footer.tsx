import { brand, navLinks } from '../data'

export default function Footer() {
  return (
    <footer className="section-pad border-t border-ink/10 bg-paper py-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-bold text-ink">
            {brand.name}
            <span className="mr-1.5 inline-block h-1.5 w-1.5 translate-y-[-0.3em] bg-signal" aria-hidden />
          </p>
          <p className="mt-1 text-sm text-muted">
            © {new Date().getFullYear()} مارکتینگ بند · تیم مارکتینگ حضوری و دیجیتال برای کسب‌وکارها
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink/80" aria-label="پاورقی">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-signal">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
