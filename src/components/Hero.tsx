import BlurText from './react-bits/BlurText'
import RotatingText from './react-bits/RotatingText'
import Magnet from './react-bits/Magnet'
import Noise from './react-bits/Noise'
import { brand, rotatingCategories } from '../data'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate min-h-[100svh] overflow-hidden bg-ink text-paper"
      aria-labelledby="hero-heading"
    >
      {/* Atmospheric plane — full-bleed visual, not an inset card */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 55% 50% at 82% 28%, color-mix(in srgb, var(--color-signal) 38%, transparent), transparent 70%),
            radial-gradient(ellipse 45% 55% at 8% 88%, color-mix(in srgb, var(--color-moss) 65%, transparent), transparent 72%),
            linear-gradient(118deg, #0e1016 0%, #151821 42%, #1a1514 100%)
          `,
        }}
        aria-hidden
      />
      <div
        className="absolute inset-y-0 right-0 w-[58%] max-md:w-full max-md:opacity-50"
        style={{
          background:
            'linear-gradient(105deg, transparent 0%, color-mix(in srgb, #2a1814 55%, transparent) 45%, color-mix(in srgb, var(--color-signal) 22%, #12141a) 100%)',
          clipPath: 'polygon(22% 0, 100% 0, 100% 100%, 0 100%)',
        }}
        aria-hidden
      />
      <div className="absolute inset-0 hero-grid opacity-40 max-md:opacity-25" aria-hidden />
      <Noise opacity={0.14} size={200} blendMode="overlay" className="z-[1]" />

      {/* Large brand watermark for presence */}
      <p
        className="pointer-events-none absolute bottom-[-4%] right-[-2%] z-[1] select-none font-display text-[clamp(8rem,28vw,22rem)] font-semibold leading-none tracking-[-0.06em] text-paper/[0.045]"
        aria-hidden
      >
        RIVET
      </p>

      <div className="section-pad relative z-[2] flex min-h-[100svh] flex-col justify-center pb-14 pt-28 md:justify-end md:pb-20 md:pt-32">
        <p className="mb-5 max-w-xl font-display text-xs font-medium uppercase tracking-[0.24em] text-mist/65 md:mb-6 md:text-sm">
          Multi-vertical marketing collective
        </p>

        <h1
          id="hero-heading"
          className="w-full max-w-none font-display text-[clamp(5.2rem,18vw,11rem)] font-semibold leading-[0.86] tracking-[-0.055em]"
        >
          <BlurText
            text={brand.name}
            animateBy="letters"
            direction="bottom"
            effect="focus"
            delay={45}
            stepDuration={0.32}
            trigger="load"
            className="block"
          />
        </h1>

        <div className="mt-8 flex max-w-3xl flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between md:gap-12">
          <p className="max-w-md text-[1.05rem] leading-relaxed text-mist/85 md:text-xl">
            {brand.tagline} We build campaigns for teams shipping{' '}
            <span className="inline-flex min-h-[1.35em] align-baseline">
              <RotatingText
                texts={rotatingCategories}
                effect="flip"
                rotationInterval={2200}
                staggerDuration={0.02}
                mainClassName="overflow-hidden text-signal"
                splitLevelClassName="overflow-hidden pb-[0.08em]"
              />
            </span>
            .
          </p>

          <Magnet padding={36} magnetStrength={2.2} maxOffset={18}>
            <a
              href="#practice"
              className="inline-flex whitespace-nowrap items-center gap-3 border border-mist/35 px-5 py-3 text-sm font-semibold tracking-wide text-paper transition-colors hover:border-signal hover:bg-signal"
            >
              See how we work
              <span aria-hidden>→</span>
            </a>
          </Magnet>
        </div>
      </div>
    </section>
  )
}
