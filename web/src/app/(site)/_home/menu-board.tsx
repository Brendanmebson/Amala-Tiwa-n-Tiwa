import Image from 'next/image'
import Link from 'next/link'
import type { FC } from 'react'
import { ButtonLink } from '@/components/atoms/button'
import { ArrowIcon } from '@/components/atoms/icons'
import { stagger } from '@/lib/stagger'

/* Lifted from the printed board in the Ikorodu store (promo video, 0:18). */
const BOARD = [
  { title: 'Continental Dishes', image: '/images/dishes/jollof-plantain-turkey.jpg', items: ['Fried Rice', 'Jollof Rice', 'Jollof Spaghetti', 'Village Rice', 'White Rice', 'White Rice And Beans', 'Ofada Rice', 'Beans Porridge', 'Yam Porridge', 'Yam And Egg Sauce', 'Ofada Sauce', 'Moi-moi', 'Ewa Aganyin'], anchor: 'rice-mains' },
  { title: 'Protein', image: '/images/dishes/real/assorted-in-stew.jpg', items: ['Ogunfe', 'Peppered Goat Meat', 'Peppered Turkey', 'Peppered Chicken', 'Peppered Panla Fish', 'Croaker Fish', 'Tilapia Fish', 'Titus Fish', 'Big Beef', 'Small Beef', 'Assorted', 'Boiled Egg'], anchor: 'proteins' },
  { title: 'Swallows', image: '/images/dishes/real/amala-pepper-stew.jpg', items: ['Amala', 'Eba', 'Pounded Yam', 'Semovita', 'Fufu'], anchor: 'swallow' },
  { title: 'Soups', image: '/images/dishes/real/amala-gbegiri-assorted.jpg', items: ['Afang Soup', 'Atama Soup', 'Bitter Leaf Soup', 'Ogbono Soup', 'Oha Soup', 'White Soup', 'Eforiro', 'Egusi', 'Okro', 'Goat Meat Pepper Soup'], anchor: 'soups' },
  { title: 'Drinks', image: '/images/dishes/real/fried-rice-tray.jpg', items: ['Parfait', 'Zobo', 'Soda', 'Yoghurt', 'Tigernut', 'Ice Cream'], anchor: 'drinks' },
] as const

/** "OUR FOOD MENU": the in-store board, rebuilt as the Home menu teaser. */
export const MenuBoard: FC = () => (
  <section aria-labelledby="board-title" className="relative overflow-hidden bg-vermilion py-20 md:py-28">
    <div className="mx-auto max-w-[78rem] px-5 md:px-8">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div>
          <p className="eyebrow text-ink-deep">Straight from the board in store</p>
          <h2 id="board-title" className="mt-4 font-condensed text-display-xl text-paper">Our food<br />menu</h2>
        </div>
        <ButtonLink href="/menu" intent="onVermilion" size="lg">
          Order from the menu <ArrowIcon className="size-5" />
        </ButtonLink>
      </div>
      <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {BOARD.map((panel, index) => (
          <Link
            key={panel.title}
            href={`/menu#${panel.anchor}`}
            data-reveal
            style={stagger(index)}
            className="group flex flex-col rounded-[1.75rem] bg-paper p-6 transition-transform duration-200 ease-out-soft hover:-translate-y-1 md:p-7"
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-condensed text-[2.25rem] leading-none text-ata">{panel.title}</h3>
              <span className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-peach">
                <Image src={panel.image} alt="" fill sizes="64px" className="object-cover transition-transform duration-500 ease-out-soft group-hover:scale-110" />
              </span>
            </div>
            <ul className="mt-6 grid grid-cols-2 gap-x-5 border-t border-line xl:grid-cols-1">
              {panel.items.map((item) => (
                <li key={item} className="border-b border-line py-2 text-[0.9375rem] font-medium text-ink">
                  {item}
                </li>
              ))}
            </ul>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-small font-bold text-ata">
              See {panel.title.toLowerCase()} <ArrowIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
      <p className="mt-8 text-small font-medium text-ink-deep">Some items change by branch and by day. The menu shows what your branch has today.</p>
    </div>
  </section>
)
