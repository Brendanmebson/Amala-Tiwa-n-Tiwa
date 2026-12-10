'use client'

import * as Dialog from '@radix-ui/react-dialog'
import type { ComponentProps, FC } from 'react'
import { CloseIcon } from '@/components/atoms/icons'
import { cn } from '@/lib/cn'

/*
 * Sheet: bottom sheet on phones, centred modal from md up.
 * Built the shadcn way (Radix Dialog primitive, styled here with brand tokens) so
 * we get focus trap, Esc, focus return, scroll lock and portal for free.
 * Enter/exit animations are plain CSS keyframes keyed off Radix's data-state;
 * Radix keeps the node mounted until the exit animation ends.
 */

export const Sheet = Dialog.Root
export const SheetTrigger = Dialog.Trigger
export const SheetClose = Dialog.Close
export const SheetTitle = Dialog.Title
export const SheetDescription = Dialog.Description

type SheetContentProps = ComponentProps<typeof Dialog.Content> & {
  /** Show the brand close button in the top-right corner. */
  closeButton?: boolean
}

export const SheetContent: FC<SheetContentProps> = ({ className, children, closeButton = true, ...props }) => (
  <Dialog.Portal>
    <Dialog.Overlay className="fixed inset-0 z-50 bg-ink-deep/50 data-[state=closed]:animate-[fade-out_180ms_ease-in] data-[state=open]:animate-[fade-in_200ms_ease-out]" />
    <Dialog.Content
      // No separate description on most sheets: the title and body speak for themselves.
      aria-describedby={undefined}
      className={cn(
        'fixed inset-x-0 bottom-0 z-50 flex max-h-[92dvh] flex-col overflow-hidden rounded-t-[1.75rem] bg-paper text-ink shadow-float outline-none',
        'data-[state=closed]:animate-[sheet-down_200ms_var(--ease-in-out-soft)] data-[state=open]:animate-[sheet-up_280ms_var(--ease-out-soft)]',
        // md+: fixed + inset-0 + m-auto + h-fit centres without fighting the animation's transform.
        'md:inset-0 md:m-auto md:h-fit md:max-h-[min(88dvh,52rem)] md:w-[calc(100%-3rem)] md:max-w-[34rem] md:rounded-[1.75rem]',
        'md:data-[state=closed]:animate-[pop-out_160ms_ease-in] md:data-[state=open]:animate-[pop-in_220ms_var(--ease-out-soft)]',
        className,
      )}
      {...props}
    >
      {children}
      {closeButton ? (
        <Dialog.Close
          aria-label="Close"
          className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full bg-paper text-ink shadow-[0_2px_10px_rgb(30_26_23/0.12)] transition-[background-color,transform] duration-150 hover:bg-peach active:scale-[0.94] lg:right-4 lg:top-4"
        >
          <CloseIcon className="size-5" />
        </Dialog.Close>
      ) : null}
    </Dialog.Content>
  </Dialog.Portal>
)
