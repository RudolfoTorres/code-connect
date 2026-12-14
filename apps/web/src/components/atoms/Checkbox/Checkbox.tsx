import { useId, type InputHTMLAttributes } from 'react'

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label: string
}

export function Checkbox({ id, label, className = '', ...props }: CheckboxProps) {
  const generatedId = useId()
  const checkboxId = id ?? generatedId

  return (
    <label
      htmlFor={checkboxId}
      className={`inline-flex cursor-pointer items-center gap-2.5 select-none ${className}`.trim()}
    >
      <input id={checkboxId} type="checkbox" className="peer sr-only" {...props} />
      <span
        aria-hidden="true"
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded border border-ink-muted bg-surface text-ink transition-colors peer-checked:border-ink-subtle peer-checked:[&>svg]:opacity-100 peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface peer-disabled:cursor-not-allowed peer-disabled:opacity-60"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-3.5 w-3.5 opacity-0 transition-opacity"
        >
          <path d="M5 12.5 9.5 17 19 7.5" />
        </svg>
      </span>
      <span className="text-[15px] text-ink-muted">{label}</span>
    </label>
  )
}
