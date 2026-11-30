import Image from 'next/image'
import Link from 'next/link'
import type { FC } from 'react'

/* Lifted from the printed board in the Ikorodu store (promo video, 0:18). */
const BOARD = [
  { title: 'Continental Dishes', items: ['Fried Rice', 'Jollof Rice', 'Jollof Spaghetti', 'Village Rice', 'White Rice', 'White Rice And Beans', 'Ofada Rice', 'Beans Porridge', 'Yam Porridge', 'Yam And Egg Sauce', 'Ofada Sauce', 'Moi-moi', 'Ewa Aganyin'], anchor: 'rice-mains' },
  { title: 'Protein', items: ['Ogunfe', 'Peppered Goat Meat', 'Peppered Turkey', 'Peppered Chicken', 'Peppered Panla Fish', 'Croaker Fish', 'Tilapia Fish', 'Titus Fish', 'Big Beef', 'Small Beef', 'Assorted', 'Boiled Egg'], anchor: 'proteins' },
  { title: 'Swallows', items: ['Amala', 'Eba', 'Pounded Yam', 'Semovita', 'Fufu'], anchor: 'swallow' },
  { title: 'Soups', items: ['Afang Soup', 'Atama Soup', 'Bitter Leaf Soup', 'Ogbono Soup', 'Oha Soup', 'White Soup', 'Eforiro', 'Egusi', 'Okro', 'Goat Meat Pepper Soup'], anchor: 'soups' },
  { title: 'Drinks', items: ['Parfait', 'Zobo', 'Soda', 'Yoghurt', 'Tigernut', 'Ice Cream'], anchor: 'drinks' },
] as const

/** The in-store menu board, recreated as a responsive landing-page menu. */
export const MenuBoard: FC = () => (
  <section aria-labelledby="board-title" className="bg-vermilion px-3 py-6 sm:px-5 sm:py-10 md:px-8 md:py-14">
    <div className="mx-auto max-w-[82rem] border-[5px] border-[#eee6ad] bg-vermilion p-2.5 shadow-float sm:p-4">
      <header className="relative flex min-h-28 items-center justify-between gap-4 overflow-hidden rounded-t-[1.5rem] bg-ink px-4 py-4 text-paper sm:min-h-36 sm:px-8 md:min-h-44 md:px-12">
        <span aria-hidden className="pointer-events-none absolute -right-10 -top-16 size-40 rounded-full border-[18px] border-vermilion/50 md:size-64" />
        <div className="relative z-10 flex items-center gap-3 sm:gap-5">
          <p className="hidden -rotate-90 text-small font-bold tracking-[0.3em] text-paper/80 sm:block">OUR</p>
          <div>
            <p className="text-[0.65rem] font-extrabold tracking-[0.28em] text-paper sm:hidden">OUR</p>
            <h2 id="board-title" className="font-condensed text-[2.3rem] uppercase leading-[0.88] tracking-tight sm:text-[3.5rem] md:text-[5rem]">
              Food<br className="sm:hidden" /> Menu
            </h2>
          </div>
        </div>
        <Image
          src="/images/brand/logo.png"
          alt="Àmàlà Tiwa n Tiwa"
          width={112}
          height={112}
          className="relative z-10 size-[4.25rem] shrink-0 rounded-full object-contain sm:size-20 md:size-24"
        />
      </header>
      <div className="grid gap-3 rounded-b-[1.5rem] bg-vermilion p-3 sm:gap-4 sm:p-5 md:grid-cols-2 md:gap-5 md:p-7">
        {BOARD.map((panel, index) => (
          <Link
            key={panel.title}
            href={`/menu#${panel.anchor}`}
            className={`group flex flex-col rounded-[1.5rem] bg-[#eaf4f2] p-4 shadow-[0_8px_18px_rgb(30_26_23/0.12)] transition-transform duration-200 ease-out-soft hover:-translate-y-1 sm:p-6 md:rounded-[1.75rem] md:p-7 ${index === 4 ? 'md:col-span-2' : ''}`}
          >
            <div className="flex items-center gap-3 border-b border-[#b8ccca] pb-2">
              <span aria-hidden className="text-ata">•</span>
              <h3 className="font-chunky text-[1.05rem] uppercase leading-tight tracking-wide text-ata sm:text-[1.2rem]">{panel.title}</h3>
            </div>
            <ul className="mt-2 grid">
              {panel.items.map((item) => (
                <li key={item} className="border-b border-[#cbd9d7] py-1.5 text-[0.87rem] font-semibold leading-snug text-ink sm:py-2 sm:text-[0.95rem]">
                  {item}
                </li>
              ))}
            </ul>
          </Link>
        ))}
      </div>
    </div>
  </section>
)
