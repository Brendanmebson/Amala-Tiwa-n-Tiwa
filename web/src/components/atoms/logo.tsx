import Image from 'next/image'
import Link from 'next/link'
import type { FC } from 'react'
import { cn } from '@/lib/cn'

/** The client's raster logo, unaltered (no vector supplied yet: TODO_CLIENT). */
export const Logo: FC<{ className?: string; size?: number }> = ({ className, size = 52 }) => (
  <Link href="/" aria-label="Àmàlà Tiwa n Tiwa, home" className={cn('inline-block shrink-0 overflow-hidden rounded-[22%]', className)} style={{ width: size, height: size }}>
    <Image quality={90} src="/images/brand/logo.png" alt="" width={size} height={size} sizes={`${size}px`} priority className="size-full" />
  </Link>
)
