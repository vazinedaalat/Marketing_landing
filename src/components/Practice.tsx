import AnimatedContent from './react-bits/AnimatedContent'
import TrueFocus from './react-bits/TrueFocus'
import { practices } from '../data'

export default function Practice() {
  return (
    <section id="practice" className="section-pad relative bg-paper py-24 md:py-32" aria-labelledby="practice-heading">
      <div className="mb-14 grid gap-8 md:mb-20 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] md:items-end md:gap-16">
        <AnimatedContent distance={40} duration={0.8} blur={6}>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Practice</p>
          <h2 id="practice-heading" className="font-display text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink">
            One desk. Many categories
            <span className="text-signal">.</span>
          </h2>
        </AnimatedContent>

        <AnimatedContent distance={30} duration={0.8} delay={0.1} blur={4}>
          <p className="max-w-xl text-lg leading-relaxed text-muted md:justify-self-end md:text-right">
            We are not a niche shop pretending every brief is the same. Rivet stays fluent across products because the craft stays the same: clear tension, sharp offer, relentless shipping.
          </p>
        </AnimatedContent>
      </div>

      <AnimatedContent distance={24} duration={0.7} className="mb-16 overflow-x-auto border-y border-line py-8 md:mb-20">
        <TrueFocus
          sentence="Beauty Food SaaS Retail Health Finance Culture Local"
          separator=" "
          focusStyle="underline"
          borderColor="#e23a1a"
          animationDuration={0.45}
          pauseBetweenAnimations={0.85}
          blurAmount={3}
          unfocusedOpacity={0.35}
        />
      </AnimatedContent>

      <div className="grid gap-0 border-t border-line">
        {practices.map((item, index) => (
          <AnimatedContent key={item.index} distance={28} duration={0.7} delay={index * 0.05}>
            <article className="grid gap-4 border-b border-line py-8 md:grid-cols-[5rem_minmax(0,0.9fr)_minmax(0,1.3fr)] md:items-baseline md:gap-10 md:py-10">
              <span className="font-display text-sm font-semibold tracking-[0.16em] text-signal">{item.index}</span>
              <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink md:text-[1.75rem]">
                {item.title}
              </h3>
              <p className="max-w-xl text-base leading-relaxed text-muted md:text-[1.05rem]">{item.copy}</p>
            </article>
          </AnimatedContent>
        ))}
      </div>
    </section>
  )
}
