import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { brand, navLinks } from '../data'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState(-1)
  const [indicator, setIndicator] = useState({ left: 0, width: 0, opacity: 0 })
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function moveIndicator(index: number) {
    const link = linkRefs.current[index]
    const nav = navRef.current
    if (!link || !nav) return
    const navBox = nav.getBoundingClientRect()
    const linkBox = link.getBoundingClientRect()
    setIndicator({
      left: linkBox.left - navBox.left,
      width: linkBox.width,
      opacity: 1,
    })
    setActive(index)
  }

  function clearIndicator() {
    setActive(-1)
    setIndicator((prev) => ({ ...prev, opacity: 0 }))
  }

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`section-pad fixed inset-x-0 top-0 z-50 flex items-center justify-between py-4 transition-[background,backdrop-filter,border-color] duration-400 md:py-5 ${
        scrolled
          ? 'border-b border-paper/10 bg-ink/80 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <a href="#top" className="relative font-display text-[1.35rem] font-bold text-paper md:text-[1.55rem]">
        <motion.span
          className="inline-block"
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
        >
          {brand.name}
        </motion.span>
        <motion.span
          className="mr-1.5 inline-block h-2 w-2 translate-y-[-0.35em] rounded-[2px] bg-signal"
          aria-hidden
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.35, type: 'spring', stiffness: 380, damping: 16 }}
        />
      </a>

      <nav
        ref={navRef}
        className="relative hidden items-center gap-1 md:flex"
        aria-label="منوی اصلی"
        onMouseLeave={clearIndicator}
      >
        <motion.span
          aria-hidden
          className="pointer-events-none absolute top-1/2 h-9 -translate-y-1/2 rounded-md bg-paper/12"
          animate={{
            x: indicator.left,
            width: indicator.width,
            opacity: indicator.opacity,
          }}
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          style={{ left: 0 }}
        />
        {navLinks.map((link, index) => (
          <a
            key={link.href}
            ref={(el) => {
              linkRefs.current[index] = el
            }}
            href={link.href}
            onMouseEnter={() => moveIndicator(index)}
            onFocus={() => moveIndicator(index)}
            className={`relative z-[1] px-3.5 py-2 text-sm font-medium transition-colors ${
              active === index ? 'text-paper' : 'text-mist/75 hover:text-paper'
            }`}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <motion.a
        href="#contact"
        className="hidden overflow-hidden sm:inline-flex"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.45 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
      >
        <span className="relative inline-flex items-center bg-signal px-4 py-2.5 text-sm font-semibold text-paper">
          <motion.span
            className="pointer-events-none absolute inset-0 bg-gradient-to-l from-white/25 to-transparent"
            initial={{ x: '100%' }}
            whileHover={{ x: '-100%' }}
            transition={{ duration: 0.55, ease: 'easeInOut' }}
            aria-hidden
          />
          <span className="relative">بیایید حرف بزنیم</span>
        </span>
      </motion.a>
    </motion.header>
  )
}
