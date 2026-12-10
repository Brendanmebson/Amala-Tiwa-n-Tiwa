import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Minus,
  Play,
  Plus,
  Search,
  ShoppingBag,
  UtensilsCrossed,
  MapPin,
  Menu,
  X,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react'
import type { FC, SVGProps } from 'react'

/*
 * One icon set (Lucide), one stroke weight (2px, round). No emoji, no icon-in-circle.
 * Call sites import the brand names below, so swapping a glyph happens here only.
 */
const withDefaults = (Icon: LucideIcon, strokeWidth = 2): FC<LucideProps> => {
  const BrandIcon: FC<LucideProps> = (props) => <Icon aria-hidden strokeWidth={strokeWidth} {...props} />
  BrandIcon.displayName = Icon.displayName
  return BrandIcon
}

export const BagIcon = withDefaults(ShoppingBag)
export const PinIcon = withDefaults(MapPin)
export const MenuIcon = withDefaults(UtensilsCrossed)
export const HamburgerIcon = withDefaults(Menu)
export const SearchIcon = withDefaults(Search)
export const CloseIcon = withDefaults(X)
export const ArrowIcon = withDefaults(ArrowRight)
export const ChevronIcon = withDefaults(ChevronRight)
export const ChevronDownIcon = withDefaults(ChevronDown)
export const PlusIcon = withDefaults(Plus, 2.5)
export const MinusIcon = withDefaults(Minus, 2.5)
export const CheckIcon = withDefaults(Check, 3)
export const PlayIcon = withDefaults(Play)

/** Brand mark: Lucide carries no brand logos, so WhatsApp stays hand-drawn (filled). */
export const WhatsAppIcon: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2.2 21.8l4.9-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.9a8.1 8.1 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8.1 8.1 0 1 1 12 20.1Zm4.5-6c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c0-.2-.2-.2-.4-.3Z" />
  </svg>
)
