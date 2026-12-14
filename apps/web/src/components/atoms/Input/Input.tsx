import type { InputHTMLAttributes } from 'react'

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  hasError?: boolean
}

export function Input({
  hasError = false,
  className = '',
  'aria-invalid': ariaInvalid,
  ...props
}: InputProps) {
  const isInvalid = hasError || ariaInvalid === true || ariaInvalid === 'true'

  return (
    <input
      aria-invalid={isInvalid || undefined}
      className={`h-10 w-full rounded bg-field px-4 text-[15px] text-field-text placeholder:text-field-text/75 focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 ${
        isInvalid
          ? 'ring-2 ring-danger focus-visible:ring-danger'
          : 'focus-visible:ring-accent'
      } ${className}`.trim()}
      {...props}
    />
  )
}
