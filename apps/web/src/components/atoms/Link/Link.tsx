import type { AnchorHTMLAttributes, ReactNode } from 'react'

export type LinkVariant = 'subtle' | 'accent'

export type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: LinkVariant
  trailingIcon?: ReactNode
}

const variantClasses: Record<LinkVariant, string> = {
  subtle: 'text-[15px] text-ink-subtle underline underline-offset-4 hover:text-ink',
  accent:
    'inline-flex items-center gap-2 text-[18px] font-normal text-accent hover:text-accent-hover hover:underline underline-offset-4',
}

export function Link({
  variant = 'subtle',
  trailingIcon,
  className = '',
  children,
  ...props
}: LinkProps) {
  return (
    <a
      className={`rounded-sm transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none ${
        variantClasses[variant]
      } ${className}`.trim()}
      {...props}
    >
      <span>{children}</span>
      {trailingIcon ? <span className="inline-flex shrink-0">{trailingIcon}</span> : null}
    </a>
  )
}
