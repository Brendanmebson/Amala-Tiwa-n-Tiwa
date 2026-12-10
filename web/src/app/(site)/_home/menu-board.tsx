import Image from 'next/image'
import { Droplet } from '@/components/atoms/droplet'
import { WaveEdge } from '@/components/molecules/wave-edge'
import Link from 'next/link'
import type { FC } from 'react'

/* Lifted from the printed board in the Ikorodu store (promo video, 0:18). */
const BOARD = [
  { title: 'Continental Dishes', items: ['Fried Rice', 'Jollof Rice', 'Jollof Spaghetti', 'Village Rice', 'White Rice', 'White Rice And Beans', 'Ofada Rice', 'Beans Porridge', 'Yam Porridge', 'Yam And Egg Sauce', 'Ofada Sauce', 'Moi-moi', 'Ewa Aganyin'], anchor: 'rice-mains', column: 'left' },
  { title: 'Protein', items: ['Ogunfe', 'Peppered Goat Meat', 'Peppered Turkey', 'Peppered Chicken', 'Peppered Panla Fish', 'Croaker Fish', 'Tilapia Fish', 'Titus Fish', 'Big Beef', 'Small Beef', 'Assorted', 'Boiled Egg'], anchor: 'proteins', column: 'right' },
  { title: 'Swallows', items: ['Amala', 'Eba', 'Pounded Yam', 'Semovita', 'Fufu'], anchor: 'swallow', column: 'left' },
  { title: 'Soups', items: ['Afang Soup', 'Atama Soup', 'Bitter Leaf Soup', 'Ogbono Soup', 'Oha Soup', 'White Soup', 'Eforiro', 'Egusi', 'Okro', 'Goat Meat Pepper Soup'], anchor: 'soups', column: 'right' },
  { title: 'Drinks', items: ['Parfait', 'Zobo', 'Soda', 'Yoghurt', 'Tigernut', 'Ice Cream'], anchor: 'drinks', column: 'left' },
] as const

const LEFT_PANELS = BOARD.filter((panel) => panel.column === 'left')
const RIGHT_PANELS = BOARD.filter((panel) => panel.column === 'right')

const PANEL_CLASS =
  'group flex flex-col rounded-[1.5rem] bg-[#f3ede4] p-4 shadow-[0_8px_18px_rgb(30_26_23/0.14)] transition-transform duration-200 ease-out-soft hover:-translate-y-1 sm:p-6 md:rounded-[1.75rem] md:p-6'

const MenuPanel: FC<{ panel: (typeof BOARD)[number] }> = ({ panel }) => (
  <Link href={`/menu#${panel.anchor}`} className={PANEL_CLASS}>
    <h3 className="flex items-center gap-2 font-chunky text-[1.05rem] uppercase leading-tight tracking-wide text-board-pink sm:text-[1.2rem]">
      <span aria-hidden className="size-2 rounded-full bg-board-pink" />
      {panel.title}
    </h3>
    <ul className="mt-3 grid gap-y-1 pl-4">
      {panel.items.map((item) => (
        <li key={item} className="text-[0.9rem] font-semibold leading-snug text-[#1f3d3a] sm:text-[0.98rem]">
          {item}
        </li>
      ))}
    </ul>
  </Link>
)

/** The in-store menu board, recreated as a responsive landing-page menu. */
export const MenuBoard: FC = () => (
  <section aria-labelledby="board-title" className="bg-vermilion">
    <div className="relative w-full overflow-hidden border-[6px] border-[#eee6ad] bg-vermilion">
      <header className="relative flex min-h-36 items-center justify-between gap-4 px-5 pb-16 pt-8 text-paper sm:min-h-48 sm:px-10 sm:pt-10 md:min-h-60 md:px-14">
        <WaveEdge className="h-full text-ink-deep" />
        <div className="relative z-10 flex items-center gap-3 sm:gap-4">
          <p className="hidden -rotate-90 font-condensed text-[1.6rem] font-light uppercase tracking-[0.12em] text-paper sm:block md:text-[2.2rem]">Our</p>
          <div className="relative">
            <p className="font-condensed text-[0.7rem] font-light uppercase tracking-[0.2em] text-paper sm:hidden">Our</p>
            <h2 id="board-title" className="font-condensed text-[2.6rem] uppercase leading-[0.86] tracking-tight text-paper sm:text-[3.8rem] md:text-[5.6rem]">
              Food
              <br />
              Menu
            </h2>
            <Droplet className="-right-7 -top-2 h-8 w-6 rotate-12 text-paper sm:-right-10 sm:h-10 sm:w-8" />
            <Droplet className="-right-2 top-1/2 h-4 w-3 text-paper sm:right-[-1.1rem] sm:h-5 sm:w-4" />
          </div>
        </div>
        <Image quality={90}
          src="/images/brand/logo.png"
          alt="Àmàlà Tiwa n Tiwa"
          width={112}
          height={112}
          className="relative z-10 size-28 shrink-0 rounded-full bg-paper object-contain p-1.5 sm:size-36 md:size-44 lg:size-52"
        />
      </header>
      <div className="relative -mt-10 grid gap-4 px-3 pb-5 sm:gap-5 sm:px-6 sm:pb-8 md:grid-cols-2 md:gap-6 md:px-8 md:pb-10">
        <span aria-hidden className="absolute left-[1.2%] top-[14%] size-4 rounded-full bg-paper md:size-6" />
        <span aria-hidden className="absolute right-[1.4%] top-[42%] size-5 rounded-full bg-paper md:size-7" />
        <span aria-hidden className="absolute left-[49%] top-[64%] size-3 rounded-full bg-paper md:size-4" />
        <span aria-hidden className="absolute left-[2%] bottom-[8%] size-6 rounded-full bg-paper md:size-9" />
        <div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
          {LEFT_PANELS.map((panel) => (
            <MenuPanel key={panel.title} panel={panel} />
          ))}
        </div>
        <div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
          {RIGHT_PANELS.map((panel) => (
            <MenuPanel key={panel.title} panel={panel} />
          ))}
        </div>
      </div>
    </div>
  </section>
)
