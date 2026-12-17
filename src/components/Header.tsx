import { useEffect, useState } from 'react'
import GooeyNav from './react-bits/GooeyNav'
import { brand, navLinks } from '../data'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)

      const sections = navLinks.map((link) => document.querySelector(link.href))
      let current = 0
      sections.forEach((section, index) => {
        if (!(section instanceof HTMLElement)) return
        if (section.getBoundingClientRect().top <= 140) current = index
      })
      setActiveIndex(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 section-pad pt-4 md:pt-5">
      <div
        className={`pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border px-3 py-2.5 transition-all duration-500 md:px-4 ${
          scrolled
            ? 'border-paper/15 bg-ink/90 shadow-[0_18px_50px_-28px_rgba(0,0,0,0.75)] backdrop-blur-xl'
            : 'border-paper/10 bg-ink/35 backdrop-blur-md'
        }`}
      >
        <a
          href="#top"
          className="shrink-0 font-display text-[1.05rem] font-bold leading-none text-paper md:text-[1.2rem]"
        >
          {brand.name}
          <span className="mr-1.5 inline-block h-1.5 w-1.5 translate-y-[-0.15em] rounded-full bg-signal" aria-hidden />
        </a>

        <div className="hidden min-w-0 flex-1 justify-center md:flex">
          <GooeyNav
            items={navLinks.map((link) => ({ label: link.label, href: link.href }))}
            activeIndex={activeIndex}
            onChange={(index) => setActiveIndex(index)}
            theme="dark"
            color="#e23a1a"
            activeTextColor="#f3f5f7"
            size="sm"
            particleCount={16}
            gooeyness={0.9}
            wobble={0.6}
            spread={0.9}
            hoverEffect
            className="font-display"
            style={{ fontFamily: 'Vazirmatn, sans-serif' }}
          />
        </div>

        <a
          href="#contact"
          className="shrink-0 rounded-full bg-signal px-3.5 py-2 text-xs font-semibold text-paper transition hover:bg-signal-deep md:px-4 md:text-sm"
        >
          حرف بزنیم
        </a>
      </div>
    </header>
  )
}
