import { Bike, ChefHat, UtensilsCrossed, Wallet, type LucideIcon } from 'lucide-react'
import type { FC } from 'react'
import { stagger } from '@/lib/stagger'

const STEPS: readonly { title: string; body: string; Icon: LucideIcon }[] = [
  { title: 'Pick', body: 'Choose the branch near you and fill your plate from the menu.', Icon: UtensilsCrossed },
  { title: 'Pay', body: 'Pay online with card, transfer or USSD. Or pay when the food lands.', Icon: Wallet },
  { title: 'Chop', body: 'We deliver hot, or you pick up at your branch.', Icon: Bike },
]

/** Centred intro, then three columns: icon, step name, one line. */
export const HowToOrder: FC = () => (
  <section aria-labelledby="how-title" className="bg-cream py-20 md:py-28">
    <div className="mx-auto max-w-[78rem] px-5 md:px-8">
      <h2 id="how-title" className="text-center text-display text-ink">
        <span className="block font-chunky">Three steps.</span>
        <span className="block font-medium text-clay">Food dey come.</span>
      </h2>
      <ol className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
        {STEPS.map((step, index) => (
          <li key={step.title} data-reveal style={stagger(index)} className="flex flex-col items-center text-center">
            <span aria-hidden className="grid size-28 place-items-center rounded-full bg-paper shadow-float">
              <step.Icon className="size-14 text-ata" strokeWidth={1.75} />
            </span>
            <span className="mt-4 font-condensed text-small text-muted">Step {index + 1}</span>
            <h3 className="mt-1 font-chunky text-title text-ink">{step.title}</h3>
            <p className="mt-3 max-w-[28ch] text-ink/80">{step.body}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
)
