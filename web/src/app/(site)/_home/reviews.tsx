import type { FC } from 'react'
import { SpeechPill } from '@/components/molecules/speech-pill'
import { ReviewVideo } from '@/components/molecules/review-video'
import { reviews } from '@/content/reviews'
import { stagger } from '@/lib/stagger'

/** "See wetin people talk": creator videos, with their own on-screen words as the quotes. */
export const Reviews: FC = () => (
  <section aria-labelledby="reviews-title" className="overflow-hidden bg-peach py-20 md:py-28">
    <div className="mx-auto grid max-w-[78rem] gap-12 px-5 md:grid-cols-12 md:items-center md:px-8">
      <div className="md:col-span-5">
        <SpeechPill as="p" tone="paper">See wetin people talk</SpeechPill>
        <h2 id="reviews-title" className="mt-8 font-condensed text-display text-ink">Our ogbonge customers don talk.</h2>
        <figure className="mt-10 border-l-4 border-vermilion pl-6">
          <blockquote className="font-condensed text-[clamp(2rem,3.4vw,2.75rem)] leading-[0.95] text-clay">
            &ldquo;I am impressed. I say it&rsquo;s affordable.&rdquo;
          </blockquote>
          <figcaption className="mt-4 text-small text-ink">Food creator, on camera at the Ikorodu branch</figcaption>
        </figure>
        <p className="mt-8 max-w-[38ch] text-ink">Food creators came, ate and filmed it. Nobody paid them to say it. Tap play and hear it from them.</p>
      </div>

      <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 md:col-span-7 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0">
        {reviews.map((review, index) => (
          <li key={review.id} data-reveal style={stagger(index)} className={`w-[74vw] max-w-80 shrink-0 snap-center md:w-auto md:max-w-none ${index === 1 ? 'md:mt-16' : ''}`}>
            <figure>
              <ReviewVideo video={review.video} poster={review.poster} posterAlt={review.posterAlt} title={review.title} durationLabel={review.durationLabel} />
              <figcaption className="mt-4 rounded-[1.25rem] bg-paper px-4 py-3">
                <p className="font-chunky text-[1.0625rem] leading-snug text-ink">&ldquo;{review.title}&rdquo;</p>
                <p className="mt-1.5 text-small text-muted">
                  {review.creator ? (review.url ? <a href={review.url} className="font-bold text-ata underline underline-offset-4">{review.creator}</a> : review.creator) : 'Creator review'} · {review.branch} branch
                </p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  </section>
)
