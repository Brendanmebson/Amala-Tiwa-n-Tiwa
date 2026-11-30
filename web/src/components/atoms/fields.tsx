import type { ComponentProps, FC, ReactNode } from 'react'
import { cn } from '@/lib/cn'

const fieldBase =
  'h-12 w-full rounded-full bg-paper px-5 text-body text-ink shadow-[inset_0_0_0_1.5px_var(--color-line)] transition-shadow duration-150 placeholder:text-muted hover:shadow-[inset_0_0_0_1.5px_var(--color-muted)] focus:shadow-[inset_0_0_0_2px_var(--color-ink)] focus:outline-none aria-[invalid=true]:shadow-[inset_0_0_0_2px_var(--color-ata)]'

type FieldShellProps = { id: string; label: string; hint?: string; error?: string; children: ReactNode }

export const FieldShell: FC<FieldShellProps> = ({ id, label, hint, error, children }) => (
  <div className="grid gap-1.5">
    <label htmlFor={id} className="pl-1 text-small font-bold">{label}</label>
    {children}
    {error ? (
      <p id={`${id}-error`} className="pl-1 text-small font-medium text-ata">{error}</p>
    ) : hint ? (
      <p id={`${id}-hint`} className="pl-1 text-small text-muted">{hint}</p>
    ) : null}
  </div>
)

export const Input: FC<ComponentProps<'input'>> = ({ className, ...props }) => <input className={cn(fieldBase, className)} {...props} />

export const Textarea: FC<ComponentProps<'textarea'>> = ({ className, ...props }) => (
  <textarea className={cn(fieldBase, 'h-auto min-h-24 rounded-panel py-3', className)} {...props} />
)

export const Select: FC<ComponentProps<'select'>> = ({ className, children, ...props }) => (
  <div className="relative">
    <select className={cn(fieldBase, 'appearance-none pr-12', className)} {...props}>{children}</select>
    <svg viewBox="0 0 16 16" aria-hidden className="pointer-events-none absolute right-5 top-1/2 size-4 -translate-y-1/2 text-ink"><path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
  </div>
)

type ChoiceProps = Omit<ComponentProps<'input'>, 'type'> & { kind: 'radio' | 'checkbox'; label: ReactNode; aside?: ReactNode }

/** Radio / checkbox row: the whole row is the 48px+ tap target. */
export const Choice: FC<ChoiceProps> = ({ kind, label, aside, className, disabled, ...props }) => (
  <label className={cn('group flex min-h-13 cursor-pointer items-center gap-3 rounded-full px-4 transition-colors duration-150 hover:bg-peach has-[:checked]:bg-peach has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50', className)}>
    <input type={kind} disabled={disabled} className="peer sr-only" {...props} />
    <span
      aria-hidden
      className={cn(
        'grid size-5.5 shrink-0 place-items-center bg-paper shadow-[inset_0_0_0_2px_var(--color-muted)] transition-[box-shadow,background-color] duration-150 peer-checked:bg-ata peer-checked:shadow-none peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gbegiri',
        kind === 'radio' ? 'rounded-full' : 'rounded-md',
      )}
    >
      {kind === 'radio' ? (
        <span className="size-2 rounded-full bg-paper" />
      ) : (
        <svg viewBox="0 0 16 16" className="size-3.5 text-paper"><path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      )}
    </span>
    <span className="flex-1 font-medium">{label}</span>
    {aside ? <span className="text-small">{aside}</span> : null}
  </label>
)
