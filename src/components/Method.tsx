import AnimatedContent from './react-bits/AnimatedContent'
import CountUp from './react-bits/CountUp'
import { methods, proof } from '../data'

export default function Method() {
  return (
    <section id="method" className="relative overflow-hidden bg-moss text-paper" aria-labelledby="method-heading">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'repeating-linear-gradient(-18deg, transparent 0 14px, color-mix(in srgb, white 6%, transparent) 14px 15px)',
        }}
        aria-hidden
      />

      <div className="section-pad relative py-24 md:py-32">
        <AnimatedContent distance={36} duration={0.75} blur={5}>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-paper/55">Method</p>
          <h2 id="method-heading" className="max-w-[16ch] font-display text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
            Built like a product team, not a pitch deck.
          </h2>
        </AnimatedContent>

        <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-[1.15fr_0.85fr] md:gap-16">
          <ol className="m-0 list-none space-y-0 p-0">
            {methods.map((item, index) => (
              <AnimatedContent key={item.step} distance={28} duration={0.7} delay={index * 0.08}>
                <li className="grid gap-3 border-t border-paper/15 py-8 md:grid-cols-[4.5rem_1fr] md:gap-8">
                  <span className="font-display text-sm tracking-[0.18em] text-signal">{item.step}</span>
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-[-0.02em] md:text-2xl">{item.title}</h3>
                    <p className="mt-3 max-w-xl text-base leading-relaxed text-paper/75">{item.body}</p>
                  </div>
                </li>
              </AnimatedContent>
            ))}
          </ol>

          <AnimatedContent distance={40} duration={0.8} delay={0.15} className="self-stretch">
            <div className="flex h-full flex-col justify-between gap-10 border border-paper/15 bg-ink/25 p-7 md:p-9">
              <p className="max-w-[22ch] font-display text-2xl font-medium leading-snug tracking-[-0.03em] md:text-[1.85rem]">
                Proof lives in shipped work, not generic growth claims.
              </p>
              <dl className="grid gap-8">
                {proof.map((item) => (
                  <div key={item.label} className="border-t border-paper/15 pt-5">
                    <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/55">{item.label}</dt>
                    <dd className="mt-2 font-display text-5xl font-semibold tracking-[-0.04em] text-paper md:text-6xl">
                      <CountUp to={item.value} duration={1.6} suffix={item.suffix} className="tabular-nums" />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  )
}
