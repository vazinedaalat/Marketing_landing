import AnimatedContent from './react-bits/AnimatedContent'
import { workItems } from '../data'

export default function Work() {
  return (
    <section id="work" className="section-pad bg-paper py-24 md:py-32" aria-labelledby="work-heading">
      <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
        <AnimatedContent distance={32} duration={0.75}>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Selected briefs</p>
          <h2 id="work-heading" className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-semibold tracking-[-0.04em] text-ink">
            Different products. Same hold.
          </h2>
        </AnimatedContent>
        <AnimatedContent distance={24} duration={0.7} delay={0.08}>
          <p className="max-w-sm text-base leading-relaxed text-muted md:text-right">
            A sample of categories we have already marketed—each with its own buyer logic, none with a template campaign.
          </p>
        </AnimatedContent>
      </div>

      <ul className="m-0 list-none space-y-0 p-0">
        {workItems.map((item, index) => (
          <AnimatedContent key={item.client} distance={26} duration={0.65} delay={index * 0.05}>
            <li className="group grid gap-3 border-t border-line py-8 transition-colors last:border-b hover:bg-mist/35 md:grid-cols-[minmax(0,1.1fr)_8rem_minmax(0,1.5fr)] md:items-baseline md:gap-10 md:px-2 md:py-10">
              <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink md:text-[1.85rem]">
                {item.client}
              </h3>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-signal">{item.category}</span>
              <p className="text-base leading-relaxed text-muted md:text-[1.05rem]">{item.outcome}</p>
            </li>
          </AnimatedContent>
        ))}
      </ul>
    </section>
  )
}
