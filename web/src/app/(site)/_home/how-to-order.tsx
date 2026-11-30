import type { FC } from 'react'
import { stagger } from '@/lib/stagger'
import { cn } from '@/lib/cn'

const STEPS = [
  { n: '1', title: 'Pick', body: 'Choose the branch near you and fill your plate from the menu.' },
  { n: '2', title: 'Pay', body: 'Pay online with card, transfer or USSD. Or pay when the food lands.' },
  { n: '3', title: 'Chop', body: 'We deliver hot, or you pick up at your branch.' },
] as const

/** Three tiles that grow: Pick → Pay → Chop. */
export const HowToOrder: FC = () => (
  <section aria-labelledby="how-title" className="bg-peach py-20 md:py-28">
    <div className="mx-auto max-w-[78rem] px-5 md:px-8">
      <h2 id="how-title" className="font-condensed text-display text-ink">Three steps. Food dey come.</h2>
      <ol className="mt-10 grid items-end gap-4 md:grid-cols-3 lg:grid-cols-12">
        {STEPS.map((step, index) => (
          <li
            key={step.n}
            data-reveal
            style={stagger(index)}
            className={cn(
              'flex flex-col justify-between rounded-panel p-6 md:p-8',
              index === 0 && 'bg-paper text-ink md:min-h-64 lg:col-span-3 lg:min-h-56',
              index === 1 && 'bg-clay text-paper md:min-h-64 lg:col-span-4 lg:min-h-72',
              index === 2 && 'bg-vermilion text-ink-deep md:min-h-64 lg:col-span-5 lg:min-h-88',
            )}
          >
            <span className="font-condensed text-[4.5rem] leading-none md:text-[6rem]" aria-hidden>{step.n}</span>
            <div className="mt-6">
              <h3 className="font-chunky text-title">{step.title}</h3>
              <p className="mt-2 max-w-[30ch] font-medium">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
)
