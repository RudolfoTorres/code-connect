import type { LabelHTMLAttributes } from 'react'

export type LabelProps = LabelHTMLAttributes<HTMLLabelElement>

export function Label({ className = '', children, ...props }: LabelProps) {
  return (
    <label
      className={`block text-[18px] leading-snug font-normal text-ink ${className}`.trim()}
      {...props}
    >
      {children}
    </label>
  )
}
