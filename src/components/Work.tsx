import AnimatedContent from './react-bits/AnimatedContent'
import { workItems } from '../data'

export default function Work() {
  return (
    <section id="work" className="section-pad bg-paper py-24 md:py-32" aria-labelledby="work-heading">
      <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
        <AnimatedContent distance={32} duration={0.75}>
          <p className="eyebrow mb-3">نمونه‌بریف‌ها</p>
          <h2 id="work-heading" className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-bold leading-[1.3] text-ink">
            محصولات متفاوت. همان قفل.
          </h2>
        </AnimatedContent>
        <AnimatedContent distance={24} duration={0.7} delay={0.08}>
          <p className="max-w-sm text-base leading-[1.9] text-muted md:text-left">
            نمونه‌ای از دسته‌هایی که قبلاً برایشان مارکتینگ کرده‌ایم — هرکدام منطق خریدار خودش را دارد، هیچ‌کدام کمپین قالب‌خورده نیست.
          </p>
        </AnimatedContent>
      </div>

      <ul className="m-0 list-none space-y-0 p-0">
        {workItems.map((item, index) => (
          <AnimatedContent key={item.client} distance={26} duration={0.65} delay={index * 0.05}>
            <li className="group grid gap-3 border-t border-line py-8 transition-colors last:border-b hover:bg-mist/35 md:grid-cols-[minmax(0,1.1fr)_7rem_minmax(0,1.5fr)] md:items-baseline md:gap-10 md:px-2 md:py-10">
              <h3 className="font-display text-2xl font-bold text-ink md:text-[1.75rem]">{item.client}</h3>
              <span className="text-sm font-semibold text-signal">{item.category}</span>
              <p className="text-base leading-[1.9] text-muted md:text-[1.05rem]">{item.outcome}</p>
            </li>
          </AnimatedContent>
        ))}
      </ul>
    </section>
  )
}
