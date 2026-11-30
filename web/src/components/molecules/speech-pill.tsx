import type { ElementType, FC, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type SpeechPillProps = { children: ReactNode; as?: ElementType; id?: string; className?: string; tone?: 'peach' | 'paper' }

/** The social posts' peach speech pill with a tail: section titles and the sold-out flag. */
export const SpeechPill: FC<SpeechPillProps> = ({ children, as: Tag = 'h2', id, className, tone = 'peach' }) => (
  <Tag id={id} className={cn('relative inline-block rounded-full px-5 py-2.5 font-chunky text-[1.0625rem] text-clay md:px-6 md:py-3 md:text-[1.1875rem]', tone === 'peach' ? 'bg-peach' : 'bg-paper', className)}>
    {children}
  </Tag>
)
