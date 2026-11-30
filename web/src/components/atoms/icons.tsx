import type { FC, SVGProps } from 'react'

/* One icon set, one stroke weight (2px, round). No emoji, no icon-in-circle. */
type IconProps = SVGProps<SVGSVGElement>
const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const

export const BagIcon: FC<IconProps> = (props) => (
  <svg {...base} {...props}><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
)
export const PinIcon: FC<IconProps> = (props) => (
  <svg {...base} {...props}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
)
export const MenuIcon: FC<IconProps> = (props) => (
  <svg {...base} {...props}><path d="M4 7h16M4 12h16M4 17h10" /></svg>
)
export const SearchIcon: FC<IconProps> = (props) => (
  <svg {...base} {...props}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>
)
export const CloseIcon: FC<IconProps> = (props) => (
  <svg {...base} {...props}><path d="M6 6l12 12M18 6 6 18" /></svg>
)
export const ArrowIcon: FC<IconProps> = (props) => (
  <svg {...base} {...props}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)
export const ChevronIcon: FC<IconProps> = (props) => (
  <svg {...base} {...props}><path d="m9 6 6 6-6 6" /></svg>
)
export const PlusIcon: FC<IconProps> = (props) => (
  <svg {...base} strokeWidth={2.5} {...props}><path d="M12 5v14M5 12h14" /></svg>
)
export const WhatsAppIcon: FC<IconProps> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2.2 21.8l4.9-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.9a8.1 8.1 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8.1 8.1 0 1 1 12 20.1Zm4.5-6c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c0-.2-.2-.2-.4-.3Z" />
  </svg>
)
