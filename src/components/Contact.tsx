import { useState, type FormEvent } from 'react'
import AnimatedContent from './react-bits/AnimatedContent'
import { motion } from 'motion/react'
import { brand } from '../data'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const business = String(data.get('business') || '').trim()
    const note = String(data.get('note') || '').trim()

    const subject = encodeURIComponent(`گفتگو با مارکتینگ بند — ${business || 'کسب‌وکار'}`)
    const body = encodeURIComponent(
      [`نام: ${name}`, `ایمیل: ${email}`, `کسب‌وکار: ${business}`, '', note].join('\n'),
    )
    window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-ink text-paper" aria-labelledby="contact-heading">
      <div
        className="absolute inset-y-0 right-0 w-full md:w-[52%]"
        style={{
          background:
            'linear-gradient(200deg, color-mix(in srgb, var(--color-signal) 55%, #12141a) 0%, #12141a 58%)',
        }}
        aria-hidden
      />
      <div className="section-pad relative grid gap-14 py-24 md:grid-cols-2 md:gap-20 md:py-32">
        <AnimatedContent distance={36} duration={0.75} blur={4}>
          <p className="mb-3 text-sm font-semibold text-paper/55">حرف بزنیم</p>
          <h2
            id="contact-heading"
            className="max-w-[16ch] font-display text-[clamp(2.2rem,5vw,3.6rem)] font-bold leading-[1.35]"
          >
            بگویید کسب‌وکارتان چیست تا بگوییم تیمش چطور باید باشد.
          </h2>
          <p className="mt-6 max-w-md text-base leading-[1.95] text-paper/75 md:text-lg">
            یک پیام کوتاه کافی است؛ لازم نیست فایل طولانی بفرستید. بعد با هم می‌نشینیم و می‌بینیم به تیم حضوری نیاز دارید، تیم دیجیتال، یا هر دو.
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
              <span className="font-medium text-paper/75">نام شما</span>
              <input
                name="name"
                required
                autoComplete="name"
                className="border border-paper/20 bg-transparent px-3 py-3 text-paper outline-none transition focus:border-signal"
              />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-paper/75">ایمیل</span>
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                dir="ltr"
                className="border border-paper/20 bg-transparent px-3 py-3 text-left text-paper outline-none transition focus:border-signal"
              />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-paper/75">کسب‌وکارتان چیست؟</span>
              <input
                name="business"
                required
                placeholder="مثلاً کافه، کلینیک، کارخانه، فروشگاه آنلاین"
                className="border border-paper/20 bg-transparent px-3 py-3 text-paper outline-none transition placeholder:text-paper/35 focus:border-signal"
              />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="font-medium text-paper/75">الان بیشتر کجا گیر کرده‌اید؟</span>
              <textarea
                name="note"
                required
                rows={4}
                placeholder="فروش حضوری، تبلیغات آنلاین، نداشتن تیم ثابت، یا هر چیزی که ذهنتان را مشغول کرده"
                className="resize-y border border-paper/20 bg-transparent px-3 py-3 text-paper outline-none transition placeholder:text-paper/35 focus:border-signal"
              />
            </label>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <motion.button
                type="submit"
                className="inline-flex items-center bg-signal px-5 py-3 text-sm font-semibold text-paper"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                ارسال پیام
              </motion.button>
              {sent ? (
                <p className="text-sm text-paper/70" role="status">
                  ایمیل در حال باز شدن است…
                </p>
              ) : null}
            </div>
          </form>
        </AnimatedContent>
      </div>
    </section>
  )
}
