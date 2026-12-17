import ScrollVelocity from './react-bits/ScrollVelocity'
import { marqueeLines } from '../data'

export default function MarqueeBand() {
  return (
    <div className="relative overflow-hidden bg-signal py-5 text-paper slant-band md:py-7">
      <ScrollVelocity
        texts={marqueeLines}
        velocity={-72}
        numCopies={4}
        className="font-display"
        scrollerClassName="scroller flex whitespace-nowrap font-display text-[clamp(1.25rem,3vw,2.25rem)] font-bold"
        gap={28}
        color="#f3f5f7"
        skewWithVelocity={0.012}
        fadeEdges
      />
    </div>
  )
}
