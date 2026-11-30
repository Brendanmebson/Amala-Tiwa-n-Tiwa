import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'
import { twMergeConfig } from './tw-merge-config'

/** One merger for cn() and tv(), aware of the brand theme keys. */
export const brandTwMerge = extendTailwindMerge(twMergeConfig)

export const cn = (...inputs: ClassValue[]) => brandTwMerge(clsx(inputs))
