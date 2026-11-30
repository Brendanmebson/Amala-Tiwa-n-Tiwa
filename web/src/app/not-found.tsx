import Link from 'next/link'

const RootNotFound = () => (
  <main className="grid min-h-dvh place-items-center px-5 py-16">
    <div className="relative mx-auto max-w-[34rem] text-center">
      <p className="mx-auto grid size-36 place-items-center rounded-[2rem] bg-vermilion font-condensed text-[3.5rem] leading-none text-paper md:size-44 md:text-[4.25rem]">404</p>
      <h1 className="mt-8 font-condensed text-display text-ink">This page no dey.</h1>
      <p className="mt-4 text-ink">The link may be old, or the page has moved. Your amala is still waiting on the menu.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/menu" className="inline-flex h-12 items-center rounded-full bg-ata px-6 font-bold text-paper hover:bg-ata-deep">See the menu</Link>
        <Link href="/" className="inline-flex h-12 items-center rounded-full px-6 font-bold text-ink shadow-[inset_0_0_0_2px_var(--color-ink)] hover:bg-peach">Go home</Link>
      </div>
    </div>
  </main>
)

export default RootNotFound
