import { ButtonLink } from '@/components/atoms/button'

const NotFound = () => (
  <section className="mx-auto max-w-[40rem] px-4 py-24 text-center">
    <p className="font-condensed text-display-xl text-vermilion">404</p>
    <h1 className="mt-2 font-chunky text-title">This page no dey.</h1>
    <p className="mt-3">The link may be old. The food is still here.</p>
    <div className="mt-8 flex justify-center gap-3">
      <ButtonLink href="/menu">See menu</ButtonLink>
      <ButtonLink href="/" intent="secondary">Home</ButtonLink>
    </div>
  </section>
)

export default NotFound
