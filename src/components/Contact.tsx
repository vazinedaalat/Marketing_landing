import { useState, type FormEvent } from 'react'
import AnimatedContent from './react-bits/AnimatedContent'
import Magnet from './react-bits/Magnet'
import { brand } from '../data'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const product = String(data.get('product') || '').trim()
    const note = String(data.get('note') || '').trim()

    const subject = encodeURIComponent(`Rivet brief — ${product || 'new product'}`)
    const body = encodeURIComponent(
      [`Name: ${name}`, `Email: ${email}`, `Product: ${product}`, '', note].join('\n'),
    )
    window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-ink text-paper" aria-labelledby="contact-heading">
      <div
        className="absolute inset-y-0 left-0 w-full md:w-[52%]"
        style={{
          background:
            'linear-gradient(160deg, color-mix(in srgb, var(--color-signal) 55%, #12141a) 0%, #12141a 58%)',
        }}
        aria-hidden
      />
      <div className="section-pad relative grid gap-14 py-24 md:grid-cols-2 md:gap-20 md:py-32">
        <AnimatedContent distance={36} duration={0.75} blur={4}>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-paper/55">Contact</p>
          <h2 id="contact-heading" className="max-w-[12ch] font-display text-[clamp(2.4rem,5.5vw,4.2rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
            Bring the product. We&apos;ll bring the hold.
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-paper/75 md:text-lg">
            Tell us what you sell and where it needs to move. We reply with a first tension map—not a generic capabilities PDF.
          </p>
          <div className="mt-10 space-y-2 text-sm text-paper/65">
            <p>
              <a className="underline decoration-signal/70 underline-offset-4 hover:text-paper" href={`mailto:${brand.email}`}>
                {brand.email}
              </a>
            </p>
            <p>{brand.location}</p>
          </div>
        </AnimatedContent>

        <AnimatedContent distance={40} duration={0.8} delay={0.1}>
          <form
            onSubmit={onSubmit}
            className="grid gap-5 border border-paper/15 bg-ink/40 p-6 backdrop-blur-[2px] md:p-8"
            noValidate
          >
            <label className="grid gap-2 text-sm">
              <span className="font-medium tracking-wide text-paper/75">Name</span>
              <input
                name="name"
                required
                autoComplete="name"
                className="border border-paper/20 bg-transparent px-3 py-3 text-paper outline-none transition focus:border-signal"
              />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="font-medium tracking-wide text-paper/75">Work email</span>
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                className="border border-paper/20 bg-transparent px-3 py-3 text-paper outline-none transition focus:border-signal"
              />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="font-medium tracking-wide text-paper/75">Product / category</span>
              <input
                name="product"
                required
                placeholder="e.g. cold brew RTD, B2B billing SaaS"
                className="border border-paper/20 bg-transparent px-3 py-3 text-paper outline-none transition placeholder:text-paper/35 focus:border-signal"
              />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="font-medium tracking-wide text-paper/75">What needs to move?</span>
              <textarea
                name="note"
                required
                rows={4}
                className="resize-y border border-paper/20 bg-transparent px-3 py-3 text-paper outline-none transition focus:border-signal"
              />
            </label>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Magnet padding={24} magnetStrength={2} maxOffset={12}>
                <button
                  type="submit"
                  className="inline-flex items-center bg-signal px-5 py-3 text-sm font-semibold tracking-wide text-paper transition-colors hover:bg-signal-deep"
                >
                  Send the brief
                </button>
              </Magnet>
              {sent ? (
                <p className="text-sm text-paper/70" role="status">
                  Opening your mail client…
                </p>
              ) : null}
            </div>
          </form>
        </AnimatedContent>
      </div>
    </section>
  )
}
