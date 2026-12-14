import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'ghost'

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  fullWidth?: boolean
  trailingIcon?: ReactNode
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-on-accent font-semibold hover:bg-accent-hover focus-visible:ring-accent',
  ghost:
    'bg-transparent text-ink font-medium hover:bg-white/5 focus-visible:ring-accent',
}

export function Button({
  variant = 'primary',
  fullWidth = false,
  trailingIcon,
  type = 'button',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-5 py-3 text-[18px] leading-none transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 ${
        variantClasses[variant]
      } ${fullWidth ? 'w-full' : ''} ${className}`.trim()}
      {...props}
    >
      <span>{children}</span>
      {trailingIcon ? <span className="inline-flex shrink-0">{trailingIcon}</span> : null}
    </button>
  )
}
