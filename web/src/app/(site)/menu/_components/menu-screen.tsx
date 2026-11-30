'use client'

import { useCallback, useDeferredValue, useEffect, useMemo, useState, type FC } from 'react'
import { Select } from '@/components/atoms/fields'
import { CloseIcon, SearchIcon, WhatsAppIcon } from '@/components/atoms/icons'
import { OpenBadge } from '@/components/molecules/open-badge'
import { useCatalog } from '@/components/organisms/catalog-provider'
import { activeItems } from '@/domain/catalog'
import type { ItemTag } from '@/domain/types'
import { cn } from '@/lib/cn'
import { openState } from '@/lib/hours'
import { whatsappLink } from '@/lib/whatsapp'
import { useCart } from '@/stores/cart'
import { CategoryTabs } from './category-tabs'
import { FloatingCartBar } from './floating-cart-bar'
import { ItemSheet } from './item-sheet'
import { MenuRow } from './menu-row'
import { useScrollSpy } from './use-scroll-spy'

const FILTERS: readonly { tag: ItemTag; label: string }[] = [
  { tag: 'signature', label: 'Signature' },
  { tag: 'spicy', label: 'Spicy' },
  { tag: 'veg', label: 'Veg' },
]

/** Strip tone marks so "efo" finds "Ẹ̀fọ́ rírò" and "ogunfe" finds "Ògúnfẹ̀". */
const fold = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

const BranchNotice: FC<{ hours: import('@/domain/types').WeeklyHours; online: boolean; name: string }> = ({ hours, online, name }) => {
  const [state, setState] = useState<ReturnType<typeof openState> | null>(null)
  useEffect(() => setState(openState(hours)), [hours])
  if (!online) return <p role="status" className="mx-4 mb-3 rounded-panel bg-ink px-5 py-3 font-bold text-paper md:mx-8">{name} is not taking online orders right now. Browse the menu, then order on WhatsApp.</p>
  if (state && !state.open) return <p role="status" className="mx-4 mb-3 rounded-panel bg-ink px-5 py-3 font-bold text-paper md:mx-8">This branch don close for today. We open again {state.nextOpen ?? 'soon'}. You can still look around.</p>
  return null
}

export const MenuScreen: FC = () => {
  const { catalog } = useCatalog()
  const { categories, groups, branches } = catalog
  const items = useMemo(() => activeItems(catalog), [catalog])
  const branchSlug = useCart((state) => state.branchSlug)
  const setBranch = useCart((state) => state.setBranch)
  const lines = useCart((state) => state.lines)
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState<ItemTag[]>([])
  const [openId, setOpenId] = useState<string | null>(null)
  const deferredQuery = useDeferredValue(query)

  const branch = branches.find((candidate) => candidate.slug === branchSlug) ?? null
  const soldOut = useMemo(() => new Set(branchSlug ? (catalog.soldOut[branchSlug] ?? []) : []), [catalog, branchSlug])

  // Deep link: /menu#soups or /menu#item-ogunfe
  useEffect(() => {
    const openFromHash = () => {
      const hash = window.location.hash.slice(1)
      if (hash.startsWith('item-')) setOpenId(hash.slice(5))
    }
    openFromHash()
    window.addEventListener('hashchange', openFromHash)
    return () => window.removeEventListener('hashchange', openFromHash)
  }, [])

  const groupsById = useMemo(() => new Map(groups.map((group) => [group.id, group])), [groups])
  const qtyByItem = useMemo(() => {
    const map = new Map<string, number>()
    lines.forEach((line) => map.set(line.itemId, (map.get(line.itemId) ?? 0) + line.qty))
    return map
  }, [lines])

  const visible = useMemo(() => {
    const needle = fold(deferredQuery.trim())
    return items.filter((item) => {
      if (filters.length > 0 && !filters.every((tag) => item.tags.includes(tag))) return false
      if (!needle) return true
      return fold(`${item.name} ${item.localName ?? ''} ${item.description}`).includes(needle)
    })
  }, [items, filters, deferredQuery])

  const sections = useMemo(
    () => categories.map((category) => ({ category, items: visible.filter((item) => item.category === category.slug) })).filter((section) => section.items.length > 0),
    [categories, visible],
  )

  const [active, setActive] = useScrollSpy(sections.map((section) => section.category.slug), 160)

  const jumpTo = (slug: string) => {
    setActive(slug)
    document.getElementById(slug)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  const openItem = items.find((item) => item.id === openId) ?? null
  const openGroups = openItem ? openItem.modifierGroupIds.flatMap((id) => groupsById.get(id) ?? []) : []
  const onOpen = useCallback((id: string) => setOpenId(id), [])
  const onClose = useCallback(() => {
    setOpenId(null)
    if (window.location.hash.startsWith('#item-')) history.replaceState(null, '', window.location.pathname + window.location.search)
  }, [])

  const toggleFilter = (tag: ItemTag) => setFilters((current) => (current.includes(tag) ? current.filter((t) => t !== tag) : [...current, tag]))

  return (
    <div className="pb-40 md:pb-24">
      <div className="mx-auto grid max-w-[78rem] gap-3 px-4 py-4 md:gap-4 md:px-8 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-end lg:gap-6">
        <div>
          <label htmlFor="branch" className="flex items-center justify-between gap-3 pl-1 text-small font-bold">
            Ordering from
            {branch ? <OpenBadge hours={branch.hours} confirmed={branch.hoursConfirmed} /> : null}
          </label>
          <Select id="branch" className="mt-1.5 font-bold" value={branchSlug ?? ''} onChange={(event) => setBranch(event.target.value)}>
            <option value="" disabled>Pick your branch</option>
            {branches.map((option) => (
              <option key={option.slug} value={option.slug}>{option.name} · {option.landmark}</option>
            ))}
          </Select>
        </div>
        <div className="grid gap-3 md:grid-cols-[1fr_auto] md:items-center">
          <div className="relative">
            <label htmlFor="menu-search" className="sr-only">Search the menu</label>
            <SearchIcon className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
            <input
              id="menu-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search amala, ogunfe, ofada…"
              className="h-12 w-full rounded-full bg-peach pl-12 pr-12 text-body text-ink placeholder:text-muted focus:bg-paper focus:shadow-[inset_0_0_0_2px_var(--color-ink)] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {query ? (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-1 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full text-ink hover:bg-peach-deep">
                <CloseIcon className="size-4.5" />
              </button>
            ) : null}
          </div>
          <div role="group" aria-label="Filter" className="flex gap-2">
            {FILTERS.map(({ tag, label }) => {
              const on = filters.includes(tag)
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleFilter(tag)}
                  className={cn('inline-flex h-11 items-center rounded-full px-4 text-small font-bold transition-[background-color,color,box-shadow] duration-150 active:scale-[0.97]', on ? 'bg-ink text-paper' : 'bg-paper text-ink shadow-[inset_0_0_0_1.5px_var(--color-line)] hover:bg-peach')}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {branch ? <BranchNotice hours={branch.hours} online={branch.acceptsOnlineOrders} name={branch.name} /> : null}

      {sections.length > 0 ? <CategoryTabs categories={sections.map((section) => section.category)} active={active} onPick={jumpTo} /> : null}

      <div className="bg-vermilion px-3 pb-8 sm:px-5 md:px-8 md:pb-12">
       <div className="mx-auto max-w-[82rem] border-x-[5px] border-[#eee6ad] px-2 pb-3 sm:px-4 md:px-5">
        {sections.length === 0 ? (
          <div className="rounded-panel bg-[#eaf4f2] px-3 py-16 text-center">
            <p className="font-chunky text-title">We no find &ldquo;{query}&rdquo;.</p>
            <p className="mt-2 text-ink">Try another name, or clear the filters.</p>
            <button type="button" onClick={() => { setQuery(''); setFilters([]) }} className="mt-6 inline-flex h-12 items-center rounded-full bg-ata px-6 font-bold text-paper">
              Show the full menu
            </button>
          </div>
        ) : (
          <div className="grid gap-4 pt-3 md:grid-cols-2 md:gap-5">
           {sections.map(({ category, items: sectionItems }) => (
            <section key={category.slug} id={category.slug} aria-labelledby={`${category.slug}-title`} className="scroll-mt-36 rounded-[1.5rem] bg-[#eaf4f2] px-4 pb-4 pt-5 shadow-[0_8px_18px_rgb(30_26_23/0.12)] sm:px-6 sm:pb-5 md:scroll-mt-40 md:rounded-[1.75rem] md:px-7">
              <div className="flex items-baseline justify-between gap-3 border-b border-[#b8ccca] pb-2">
                <h2 id={`${category.slug}-title`} className="font-chunky text-[1.1rem] uppercase leading-tight tracking-wide text-ata sm:text-[1.25rem]">{category.name}</h2>
                <p className="hidden text-right text-xs text-muted sm:block">{category.blurb}</p>
              </div>
              <ul className="mt-1 grid">
                {sectionItems.map((item) => (
                  <MenuRow key={item.id} item={item} soldOut={soldOut.has(item.id)} inCart={qtyByItem.get(item.id) ?? 0} onOpen={onOpen} />
                ))}
              </ul>
            </section>
           ))}
          </div>
        )}

        <aside className="mt-5 flex flex-col items-start gap-4 rounded-panel bg-paper p-6 md:flex-row md:items-center md:justify-between">
          <p className="font-bold">Prefer to order by chat? Send your order on WhatsApp and the branch will confirm.</p>
          <a href={whatsappLink(branch?.whatsapp ?? '2349160444329', 'Hello Àmàlà Tiwa n Tiwa! I want to order:')} className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-ewedu px-5 font-bold text-paper">
            <WhatsAppIcon className="size-5" /> Order on WhatsApp
          </a>
        </aside>
       </div>
      </div>

      <ItemSheet item={openItem} groups={openGroups} soldOut={openItem ? soldOut.has(openItem.id) : false} onClose={onClose} />
      <FloatingCartBar />
    </div>
  )
}
