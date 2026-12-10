import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Badge } from '@/components/atoms/badge'
import { SmileArc } from '@/components/atoms/bubble'
import { Button } from '@/components/atoms/button'
import { Choice, FieldShell, Input, Select } from '@/components/atoms/fields'
import { Price } from '@/components/atoms/price'
import { Skeleton } from '@/components/atoms/skeleton'
import { Tag } from '@/components/atoms/tag'
import { Yo } from '@/components/atoms/yo'
import { DishPhoto } from '@/components/molecules/dish-photo'
import { SpeechPill } from '@/components/molecules/speech-pill'
import { StepperDemo } from './stepper-demo'

export const metadata: Metadata = { title: 'Styleguide', robots: { index: false, follow: false } }

const COLOURS = [
  ['vermilion', '#FC3E02', 'Logo field · display ≥24px only'],
  ['ata', '#C93100', 'CTA · buttons & links'],
  ['ata-deep', '#B82D00', 'CTA pressed'],
  ['ink', '#363435', 'Running text'],
  ['ink-deep', '#1E1A17', 'Small text on vermilion'],
  ['paper', '#FFFFFF', 'Page ground'],
  ['peach', '#FEE0D6', 'Second ground'],
  ['clay', '#833F22', 'Local names, dark field'],
  ['halo', '#C8502E', 'Plate halo (decorative)'],
  ['gbegiri', '#E3A72F', 'Price pill, focus ring'],
  ['ewedu', '#3F6B2A', 'Veg, open now, success'],
  ['muted', '#6B625C', 'Notes only'],
] as const

const Block = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="border-t border-line py-10">
    <h2 className="text-small font-bold uppercase tracking-[0.08em] text-muted">{title}</h2>
    <div className="mt-6">{children}</div>
  </section>
)

const StyleguidePage = () => (
  <div className="mx-auto max-w-[78rem] px-4 py-10 md:px-8">
    <h1 className="font-condensed text-display">Styleguide</h1>
    <p className="mt-2 text-muted">Hidden route. Tokens and components in every state, for design review.</p>

    <Block title="Colour roles">
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
        {COLOURS.map(([name, hex, use]) => (
          <li key={name}>
            <span className="block h-20 rounded-panel shadow-[inset_0_0_0_1px_var(--color-line)]" style={{ background: hex }} />
            <p className="mt-2 font-bold">{name}</p>
            <p className="tabular text-small text-muted">{hex}</p>
            <p className="text-small">{use}</p>
          </li>
        ))}
      </ul>
    </Block>

    <Block title="Type · Montserrat (Black display, ExtraBold heads, Medium body, italic Yoruba)">
      <p className="font-condensed text-display-xl">Korrect Ògúnfẹ̀</p>
      <p className="font-condensed text-display">Display · Ẹ̀fọ́ rírò, Gbègìrì, Ṣọ̀kọ̀</p>
      <p className="font-chunky text-title">Title · Àmàlà + Abula · ₦2,500</p>
      <p className="mt-3 max-w-prose">Body · Soft amala, rich gbegiri, fresh ewedu and our goat meat pepper stew. ẹ ọ ṣ Ẹ Ọ Ṣ à è ì ò ù · ₦1,234,567</p>
      <p className="text-small">Small · Prices are coming soon.</p>
      <p className="mt-3 text-title"><Yo>à jẹ pọ́nu lá · tiwa n tiwa</Yo></p>
    </Block>

    <Block title="Buttons">
      <div className="flex flex-wrap items-center gap-3">
        <Button>Order now</Button>
        <Button intent="secondary">Find a branch</Button>
        <Button intent="ghost">Ghost</Button>
        <Button intent="whatsapp">WhatsApp</Button>
        <Button disabled>Disabled</Button>
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
      </div>
      <div className="mt-4 rounded-panel bg-vermilion p-6"><Button intent="onVermilion">On vermilion</Button></div>
    </Block>

    <Block title="Tags, badges, prices">
      <div className="flex flex-wrap items-center gap-3">
        <Tag tag="signature" /><Tag tag="spicy" /><Tag tag="veg" /><Tag tag="new" />
        <Badge tone="open" dot>Open now · till 9pm</Badge>
        <Badge tone="closed">Closed · opens tomorrow 9am</Badge>
        <Badge tone="warning">Hours to confirm</Badge>
        <Badge tone="soldOut">Finished for today</Badge>
        <Price kobo={250000} pill />
        <Price kobo={30000} unit="per wrap" />
        <Price kobo={0} />
      </div>
    </Block>

    <Block title="Fields">
      <div className="grid max-w-md gap-5">
        <FieldShell id="sg-name" label="Your name"><Input id="sg-name" placeholder="Tolu" /></FieldShell>
        <FieldShell id="sg-phone" label="Phone" error="Use a Nigerian number, like 0803 123 4567."><Input id="sg-phone" aria-invalid defaultValue="12345" /></FieldShell>
        <FieldShell id="sg-zone" label="Delivery zone" hint="Fee shows once you pick."><Select id="sg-zone" defaultValue=""><option value="" disabled>Pick a zone</option><option>Akesan</option></Select></FieldShell>
        <div className="grid gap-1">
          <Choice kind="radio" name="sg-r" label="Àmàlà (2 wraps)" aside="Included" defaultChecked />
          <Choice kind="radio" name="sg-r" label="Eba" aside="Included" />
          <Choice kind="checkbox" label="Assorted" aside="+₦300" defaultChecked />
          <Choice kind="checkbox" label="Panla" aside="Price soon" disabled />
        </div>
        <StepperDemo />
      </div>
    </Block>

    <Block title="Motifs">
      <div className="flex flex-wrap items-end gap-10">
        <SpeechPill as="p">Wetin you go chop today?</SpeechPill>
        <DishPhoto item={{ name: 'Jollof', image: { src: '/images/dishes/jollof-plantain-turkey.jpg', alt: 'Jollof rice with plantain and turkey' } }} sizes="160px" className="w-40" />
        <DishPhoto item={{ name: 'Gbègìrì' }} sizes="160px" className="w-40" />
        <SmileArc className="h-10 w-64 text-vermilion" />
      </div>
    </Block>

    <Block title="Loading">
      <div className="grid max-w-md grid-cols-[5.5rem_1fr] gap-4">
        <Skeleton className="size-22" />
        <div className="grid content-start gap-2"><Skeleton className="h-5 w-2/3" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-1/3" /></div>
      </div>
    </Block>
  </div>
)

export default StyleguidePage
