import AnimatedContent from './react-bits/AnimatedContent'
import TrueFocus from './react-bits/TrueFocus'
import { focusCategories, practices } from '../data'

export default function Practice() {
  return (
    <section id="practice" className="section-pad relative bg-paper py-24 md:py-32" aria-labelledby="practice-heading">
      <div className="mb-14 grid gap-8 md:mb-20 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] md:items-end md:gap-16">
        <AnimatedContent distance={40} duration={0.8} blur={6}>
          <p className="eyebrow mb-3">خدمات ما</p>
          <h2 id="practice-heading" className="font-display text-[clamp(2rem,4.5vw,3.6rem)] font-bold leading-[1.35] text-ink">
            تیم مارکتینگ می‌سازیم؛ نه فقط یک کمپین کوتاه
            <span className="text-signal">.</span>
          </h2>
        </AnimatedContent>

        <AnimatedContent distance={30} duration={0.8} delay={0.1} blur={4}>
          <p className="max-w-xl text-lg leading-[1.95] text-muted md:justify-self-start">
            کار ما این است که برای کسب‌وکارتان افراد درست را کنار هم بگذاریم: کسانی که در محل کار می‌کنند و کسانی که در فضای دیجیتال فعال‌اند. بعد این دو گروه را طوری هماهنگ می‌کنیم که مشتری یک پیام واحد بشنود.
          </p>
        </AnimatedContent>
      </div>

      <AnimatedContent distance={24} duration={0.7} className="mb-16 overflow-x-auto border-y border-line py-8 md:mb-20">
        <TrueFocus
          sentence={focusCategories}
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
            <article className="grid gap-4 border-b border-line py-8 md:grid-cols-[4.5rem_minmax(0,0.9fr)_minmax(0,1.3fr)] md:items-baseline md:gap-10 md:py-10">
              <span className="font-display text-sm font-semibold text-signal">{item.index}</span>
              <h3 className="font-display text-2xl font-bold text-ink md:text-[1.7rem]">{item.title}</h3>
              <p className="max-w-xl text-base leading-[1.95] text-muted md:text-[1.05rem]">{item.copy}</p>
            </article>
          </AnimatedContent>
        ))}
      </div>
    </section>
  )
}
