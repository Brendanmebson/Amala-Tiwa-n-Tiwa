'use client'

import Image from 'next/image'
import { useRef, useState, type FC } from 'react'
import { PlayIcon } from '@/components/atoms/icons'

type ReviewVideoProps = { video: string; poster: string; posterAlt: string; title: string; durationLabel: string }

/**
 * Facade: only the poster loads with the page. The video file (3–9 MB) is
 * fetched when someone taps play, so the Home page stays light on 3G.
 */
export const ReviewVideo: FC<ReviewVideoProps> = ({ video, poster, posterAlt, title, durationLabel }) => {
  const [playing, setPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded-panel bg-ink-deep">
      {playing ? (
        <video ref={videoRef} src={video} poster={poster} controls autoPlay playsInline preload="none" className="absolute inset-0 size-full object-cover" aria-label={title} />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 size-full" aria-label={`Play review: ${title} (${durationLabel})`}>
          <Image quality={90} src={poster} alt={posterAlt} fill sizes="(min-width: 768px) 30vw, 80vw" className="object-cover" />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink-deep/70 via-transparent to-transparent" />
          <span aria-hidden className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center text-paper transition-transform duration-200 ease-out-soft group-hover:scale-105 group-active:scale-95">
            <span className="absolute inset-0 rounded-full bg-vermilion shadow-[0_8px_20px_rgb(30_26_23/0.4)]" />
            <PlayIcon className="relative ml-1 size-8" fill="currentColor" strokeWidth={1.5} />
          </span>
          <span className="tabular absolute bottom-3 right-3 rounded-full bg-ink-deep/80 px-2.5 py-1 text-[0.75rem] font-bold text-paper">{durationLabel}</span>
        </button>
      )}
    </div>
  )
}
