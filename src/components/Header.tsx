import Magnet from './react-bits/Magnet'
import { brand, navLinks } from '../data'

export default function Header() {
  return (
    <header className="section-pad absolute inset-x-0 top-0 z-40 flex items-center justify-between py-5 md:py-7">
      <a href="#top" className="font-display text-[1.35rem] font-semibold tracking-[-0.04em] text-paper md:text-[1.55rem]">
        {brand.name}
        <span className="ml-1 inline-block h-2 w-2 translate-y-[-0.35em] rounded-[2px] bg-signal" aria-hidden />
      </a>

      <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-sm font-medium tracking-wide text-mist/80 transition-colors hover:text-paper"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="hidden sm:block">
        <Magnet padding={28} magnetStrength={2.4} maxOffset={14}>
          <a
            href="#contact"
            className="inline-flex whitespace-nowrap items-center bg-signal px-4 py-2.5 text-sm font-semibold tracking-wide text-paper transition-colors hover:bg-signal-deep"
          >
            Start a brief
          </a>
        </Magnet>
      </div>
    </header>
  )
}
