import RotatingText from './react-bits/RotatingText'
import FloatingLines from './react-bits/FloatingLines'
import { motion } from 'motion/react'
import { brand, rotatingCategories } from '../data'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate min-h-[100svh] overflow-hidden bg-ink text-paper"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0 bg-ink" aria-hidden />
      <div className="absolute inset-0 z-[1]" aria-hidden>
        <FloatingLines
          className="h-full w-full"
          backgroundColor="#12141a"
          linesGradient={['#e23a1a', '#f3f5f7', '#243b2e']}
          enabledWaves={['top', 'middle', 'bottom']}
          lineCount={18}
          lineDistance={8}
          animationSpeed={0.85}
          amplitude={0.7}
          lineWidth={0.7}
          interactive
          parallax
          edgeFade={0.35}
          mixBlendMode="screen"
          style={{ opacity: 0.85 }}
        />
      </div>
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(180deg, rgba(18,20,26,0.35) 0%, rgba(18,20,26,0.15) 45%, rgba(18,20,26,0.7) 100%)',
        }}
        aria-hidden
      />

      <p
        className="pointer-events-none absolute bottom-[-2%] left-[-4%] z-[1] select-none font-display text-[clamp(4.5rem,16vw,12rem)] font-extrabold leading-none text-paper/[0.045]"
        aria-hidden
      >
        {brand.shortName}
      </p>

      <div className="section-pad relative z-[2] flex min-h-[100svh] flex-col justify-center pb-14 pt-32 md:justify-end md:pb-20 md:pt-36">
        <motion.p
          className="mb-5 max-w-xl font-display text-sm font-medium text-mist/65 md:mb-6"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          تیم مارکتینگ حضوری و دیجیتال
        </motion.p>

        <motion.h1
          id="hero-heading"
          className="w-full max-w-[12ch] font-display text-[clamp(2.8rem,8vw,5.8rem)] font-extrabold leading-[1.15]"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {brand.name}
        </motion.h1>

        <div className="mt-8 flex max-w-3xl flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between md:gap-12">
          <motion.div
            className="max-w-lg space-y-3 text-[1.05rem] leading-[1.95] text-mist/85 md:text-xl"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.55 }}
          >
            <p>{brand.tagline}</p>
            <p>
              برای{' '}
              <span className="inline-flex min-h-[1.35em] align-baseline">
                <RotatingText
                  texts={rotatingCategories}
                  effect="flip"
                  splitBy="words"
                  rotationInterval={2400}
                  staggerDuration={0.04}
                  mainClassName="overflow-hidden text-signal"
                  splitLevelClassName="overflow-hidden pb-[0.08em]"
                />
              </span>{' '}
              و هر کسب‌وکار دیگری که می‌خواهد بهتر دیده شود و بیشتر بفروشد.
            </p>
          </motion.div>

          <motion.a
            href="#practice"
            className="inline-flex whitespace-nowrap items-center gap-3 border border-mist/35 px-5 py-3 text-sm font-semibold text-paper transition-colors hover:border-signal hover:bg-signal"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            whileHover={{ x: -4 }}
          >
            خدمات ما را ببینید
            <span aria-hidden>←</span>
          </motion.a>
        </div>
      </div>
    </section>
  )
}
